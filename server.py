#!/usr/bin/env python3
"""Servidor de Referencias: sirve la web y guarda todo en ./data

    python3 server.py [puerto]      (por defecto 8765)

data/store.json   referencias + metadatos
data/uploads/     imágenes y vídeos subidos
"""
import json, mimetypes, os, re, sys, threading, uuid
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import unquote, urlparse

ROOT = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(ROOT, "data")
UPLOADS = os.path.join(DATA, "uploads")
STORE = os.path.join(DATA, "store.json")
PUBLIC = {"/", "/index.html", "/app.js", "/i18n.js", "/similar.js", "/similar.en.js", "/styles.css"}
MAX_UPLOAD = 1024 * 1024 * 1024  # 1 GB
UPLOAD_URL = re.compile(r"/uploads/[\w.-]+")
lock = threading.Lock()


def load():
    try:
        with open(STORE, encoding="utf-8") as fh:
            return json.load(fh)
    except FileNotFoundError:
        return {"nextId": 1, "refs": [], "seeded": []}


def save(state):
    os.makedirs(DATA, exist_ok=True)
    tmp = STORE + ".tmp"
    with open(tmp, "w", encoding="utf-8") as fh:
        json.dump(state, fh, ensure_ascii=False, indent=1)
    os.replace(tmp, STORE)


def collect_garbage(state):
    """Borra los archivos subidos que ya no usa ninguna referencia."""
    used = {
        os.path.basename(img["url"])
        for r in state["refs"] for img in r.get("images", [])
        if UPLOAD_URL.fullmatch(img.get("url", ""))
    }
    for name in os.listdir(UPLOADS) if os.path.isdir(UPLOADS) else []:
        if name not in used:
            os.remove(os.path.join(UPLOADS, name))


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def send_json(self, obj, status=200):
        body = json.dumps(obj, ensure_ascii=False).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def read_json(self):
        n = int(self.headers.get("Content-Length", 0))
        return json.loads(self.rfile.read(n) or b"{}")

    # ---- GET: API, subidas y archivos de la web ----
    def do_GET(self):
        path = urlparse(self.path).path
        if path == "/api/state":
            with lock:
                return self.send_json(load())
        if path in PUBLIC or UPLOAD_URL.fullmatch(path):
            if path.startswith("/uploads/"):
                return self.send_upload(path)
            self.path = "/index.html" if path == "/" else path
            return super().do_GET()
        self.send_error(HTTPStatus.NOT_FOUND)

    def send_upload(self, path):
        file = os.path.join(UPLOADS, os.path.basename(unquote(path)))
        if not os.path.isfile(file):
            return self.send_error(HTTPStatus.NOT_FOUND)
        size = os.path.getsize(file)
        start, end = 0, size - 1
        m = re.match(r"bytes=(\d*)-(\d*)", self.headers.get("Range", ""))
        if m and (m.group(1) or m.group(2)):  # los <video> piden rangos
            if m.group(1):
                start = int(m.group(1))
                end = int(m.group(2)) if m.group(2) else end
            else:
                start = max(size - int(m.group(2)), 0)
            end = min(end, size - 1)
            if start > end:
                return self.send_error(HTTPStatus.REQUESTED_RANGE_NOT_SATISFIABLE)
        partial = m is not None and (start, end) != (0, size - 1)
        self.send_response(206 if partial else 200)
        self.send_header("Content-Type", mimetypes.guess_type(file)[0] or "application/octet-stream")
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Content-Length", str(end - start + 1))
        if partial:
            self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
        self.end_headers()
        with open(file, "rb") as fh:
            fh.seek(start)
            left = end - start + 1
            while left > 0:
                chunk = fh.read(min(1 << 20, left))
                if not chunk:
                    break
                self.wfile.write(chunk)
                left -= len(chunk)

    # ---- POST: crear referencia, subir archivo, guardar metadatos ----
    def do_POST(self):
        path = urlparse(self.path).path
        if path == "/api/upload":
            return self.upload()
        if path == "/api/refs":
            ref = self.read_json()
            with lock:
                state = load()
                ref["id"] = state["nextId"]
                state["nextId"] += 1
                state["refs"].append(ref)
                save(state)
            return self.send_json(ref, 201)
        if path == "/api/seeded":
            with lock:
                state = load()
                state["seeded"] = sorted(set(state["seeded"]) | set(self.read_json()))
                save(state)
            return self.send_json(state["seeded"])
        self.send_error(HTTPStatus.NOT_FOUND)

    def upload(self):
        n = int(self.headers.get("Content-Length", 0))
        ctype = self.headers.get("Content-Type", "")
        if n <= 0 or n > MAX_UPLOAD or not re.match(r"(image|video)/", ctype):
            return self.send_error(HTTPStatus.BAD_REQUEST)
        ext = mimetypes.guess_extension(ctype.split(";")[0]) or ""
        ext = {".jpe": ".jpg", ".jpeg": ".jpg"}.get(ext, ext)
        name = uuid.uuid4().hex + ext
        os.makedirs(UPLOADS, exist_ok=True)
        with open(os.path.join(UPLOADS, name), "wb") as fh:
            left = n
            while left > 0:
                chunk = self.rfile.read(min(1 << 20, left))
                if not chunk:
                    break
                fh.write(chunk)
                left -= len(chunk)
        self.send_json({"url": "/uploads/" + name}, 201)

    # ---- PUT / DELETE de una referencia ----
    def ref_id(self):
        m = re.fullmatch(r"/api/refs/(\d+)", urlparse(self.path).path)
        return int(m.group(1)) if m else None

    def do_PUT(self):
        rid = self.ref_id()
        if rid is None:
            return self.send_error(HTTPStatus.NOT_FOUND)
        ref = self.read_json()
        ref["id"] = rid
        with lock:
            state = load()
            state["refs"] = [ref if r["id"] == rid else r for r in state["refs"]]
            if not any(r["id"] == rid for r in state["refs"]):
                state["refs"].append(ref)
            save(state)
            collect_garbage(state)
        self.send_json(ref)

    def do_DELETE(self):
        rid = self.ref_id()
        if rid is None:
            return self.send_error(HTTPStatus.NOT_FOUND)
        with lock:
            state = load()
            state["refs"] = [r for r in state["refs"] if r["id"] != rid]
            save(state)
            collect_garbage(state)
        self.send_json({"ok": True})


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
    os.chdir(ROOT)
    os.makedirs(UPLOADS, exist_ok=True)
    print(f"Referencias en http://localhost:{port}  (datos en {DATA})")
    ThreadingHTTPServer(("", port), Handler).serve_forever()
