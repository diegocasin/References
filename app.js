// Secciones: añade el id aquí y su nombre en i18n.js (clave "section.<id>").
const SECTIONS = ["ilustracion", "arquitectura", "moda", "mobiliario", "arte-plastico", "fotografia", "video", "ia"].map((id) => ({ id }));

const commons = (file) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file.replace(/ /g, "_"))}?width=900`;
const commonsPage = (file) =>
  `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, "_"))}`;

// Década de cada ejemplo (0 = antes de 1900).
const SEED_DECADES = {
  "La gran ola de Kanagawa": 0, "Job": 0, "The Peacock Skirt": 0, "Alicia en el país de las maravillas": 0,
  "Sagrada Familia": 0, "Fallingwater": 1930, "Villa Savoye": 1920, "Pabellón de Barcelona": 1920,
  "Costumes Parisiens (1914)": 1910, "L'embarras du choix": 1910, "Hindoustan, robe-manteau": 1920, "Costumes Parisiens (1913)": 1910,
  "Silla Wassily": 1920, "Silla Nº 14": 0, "Silla Roja y Azul": 1910, "LCW Lounge Chair Wood": 1940,
  "La noche estrellada": 0, "El beso": 1900, "Composición VIII": 1920, "La joven de la perla": 0,
  "Blackpool, 1994": 1990, "Positano, 2013": 2010, "Málaga, desayuno buffet, 2022": 2020, "Chew Stoke, cream tea, 1992": 1990,
  "A Bigger Splash": 1960, "Portrait of an Artist (Pool with Two Figures)": 1970, "Mr. and Mrs. Clark and Percy": 1970,
  "El jardín de las delicias": 0, "La danza": 1910,
};
const FIRST_DECADE = 1900;
const LAST_DECADE = Math.floor(new Date().getFullYear() / 10) * 10;
const DECADES = [0, ...Array.from({ length: (LAST_DECADE - FIRST_DECADE) / 10 + 1 }, (_, i) => FIRST_DECADE + i * 10)];
const decadeLabel = (d) => (d === 0 ? t("decade.before") : `${d}s`);

// Referencias de ejemplo (imágenes de Wikimedia Commons).
const SEED = [
  ["ilustracion", "La gran ola de Kanagawa", "Katsushika Hokusai", ["grabado", "ukiyo-e"], "Tsunami by hokusai 19th century.jpg"],
  ["ilustracion", "Job", "Alphonse Mucha", ["art nouveau", "cartel"], "Mucha-job.jpg"],
  ["ilustracion", "The Peacock Skirt", "Aubrey Beardsley", ["blanco y negro", "línea"], "The Peacock Skirt - Aubrey Beardsley.jpg"],
  ["ilustracion", "Alicia en el país de las maravillas", "John Tenniel", ["grabado", "libro"], "Alice par John Tenniel 25.png"],

  ["arquitectura", "Sagrada Familia", "Antoni Gaudí", ["modernismo", "orgánico"], "Sagrada Familia March 2015-14a.jpg"],
  ["arquitectura", "Fallingwater", "Frank Lloyd Wright", ["orgánico", "paisaje"], "Wrightfallingwater.jpg"],
  ["arquitectura", "Villa Savoye", "Le Corbusier", ["moderno", "blanco"], "Villa Savoye (8237925975).jpg"],
  ["arquitectura", "Pabellón de Barcelona", "Ludwig Mies van der Rohe", ["minimal", "materiales"], "Jfader barca pavillion.jpg"],

  ["moda", "Costumes Parisiens (1914)", "George Barbier", ["art déco", "figurín"], "Costumes Parisiens (1914) fashion illustration in high resolution by George Barbier. Original from The Rijksmuseum. Digitally enhanced by rawpixel. - 50805012053.jpg"],
  ["moda", "L'embarras du choix", "Georges Lepape", ["art déco", "color"], "Georges Lepape - Gazette du bon ton - L'embarras du choix.jpg"],
  ["moda", "Hindoustan, robe-manteau", "Paul Poiret", ["figurín", "oriental"], "Gazette du Bon Ton, 1920 - No. 8, Pl. 59 Hindoustan Robe-manteau, de Paul Poiret (titel op object), RP-P-2009-1949-4.jpg"],
  ["moda", "Costumes Parisiens (1913)", "George Barbier", ["figurín", "color"], "Costumes Parisiens (1913) fashion illustration in high resolution by George Barbier. Original from The Rijksmuseum. Digitally enhanced by rawpixel. - 50805758931.jpg"],

  ["mobiliario", "Silla Wassily", "Marcel Breuer", ["bauhaus", "metal"], "Bauhaus Chair Breuer.png"],
  ["mobiliario", "Silla Nº 14", "Michael Thonet", ["madera curvada", "clásico"], "Thonet Chair No. 14.JPG"],
  ["mobiliario", "Silla Roja y Azul", "Gerrit Rietveld", ["de stijl", "color"], "Rietveld chair 1.JPG"],
  ["mobiliario", "LCW Lounge Chair Wood", "Charles y Ray Eames", ["madera", "mid-century"], "LCW (Lounge Chair Wood) Chair by Charles and Ray Eames, Honolulu Museum of Art 4410.1.JPG"],

  ["arte-plastico", "La noche estrellada", "Vincent van Gogh", ["pintura", "color"], "Van Gogh - Starry Night - Google Art Project.jpg"],
  ["arte-plastico", "El beso", "Gustav Klimt", ["pintura", "dorado"], "The Kiss - Gustav Klimt - Google Cultural Institute.jpg"],
  ["arte-plastico", "Composición VIII", "Vasili Kandinsky", ["abstracto", "geometría"], "Vassily Kandinsky, 1923 - Composition 8, huile sur toile, 140 cm x 201 cm, Musée Guggenheim, New York.jpg"],
  ["arte-plastico", "La joven de la perla", "Johannes Vermeer", ["pintura", "retrato"], "1665 Girl with a Pearl Earring.jpg"],

  ["fotografia", "Blackpool, 1994", "Martin Parr", ["color", "costumbrismo"], "https://martinparr.com/wp-content/uploads/2023/09/LON138504-768x630.jpg", { link: "https://martinparr.com/" }],
  ["fotografia", "Positano, 2013", "Martin Parr", ["playa", "color"], "https://martinparr.com/wp-content/uploads/2023/09/LON154547-768x512.jpg", { link: "https://martinparr.com/" }],
  ["fotografia", "Málaga, desayuno buffet, 2022", "Martin Parr", ["comida", "costumbrismo"], "https://martinparr.com/wp-content/uploads/2023/09/MG1151888-768x512.jpg", { link: "https://martinparr.com/" }],
  ["fotografia", "Chew Stoke, cream tea, 1992", "Martin Parr", ["comida", "flash"], "https://martinparr.com/wp-content/uploads/2022/11/LON29652.jpg", { link: "https://martinparr.com/" }],

  // Añadidos después (since: 2): se insertan también en navegadores que ya tenían datos.
  ["arte-plastico", "A Bigger Splash", "David Hockney", ["pintura", "piscina", "color"], "https://www.hockney.com/img/gallery/paintings/60s/67A34.jpg", { link: "https://www.hockney.com/works/paintings/60s", since: 2 }],
  ["arte-plastico", "Portrait of an Artist (Pool with Two Figures)", "David Hockney", ["pintura", "piscina", "retrato"], "https://www.hockney.com/img/gallery/paintings/70s/72A33.jpg", { link: "https://www.hockney.com/works/paintings/70s", since: 2 }],
  ["arte-plastico", "Mr. and Mrs. Clark and Percy", "David Hockney", ["pintura", "retrato"], "https://www.hockney.com/img/gallery/paintings/70s/70A34.jpg", { link: "https://www.hockney.com/works/paintings/70s", since: 2 }],
  ["arte-plastico", "El jardín de las delicias", "El Bosco", ["pintura", "tríptico", "fantástico"], "El jardín de las Delicias, de El Bosco.jpg", { since: 2 }],
  ["arte-plastico", "La danza", "Henri Matisse", ["pintura", "color", "figura"], "Matissedance.jpg", { since: 2 }],
].map(([section, title, author, tags, src, opts = {}], i) => {
  const external = src.startsWith("http");
  return {
    section, title, author, tags, createdAt: i,
    images: [{ url: external ? src : commons(src) }],
    link: opts.link ?? (external ? src : commonsPage(src)),
    since: opts.since ?? 1,
    decade: SEED_DECADES[title],
  };
});

// ---------- Almacenamiento: servidor local (server.py) → carpeta data/ ----------
const jsonReq = (method, body) => ({ method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
async function api(path, opts) {
  const res = await fetch(path, opts);
  if (!res.ok) throw new Error(`${path}: ${res.status}`);
  return res.json();
}

// Sin servidor (GitHub Pages) la web funciona en solo lectura con data/store.json.
let readOnly = false;
let serverSeeded = [];
async function getAll() {
  let state;
  try {
    state = await api("/api/state");
  } catch {
    state = await api("data/store.json");
    readOnly = true;
    document.body.classList.add("readonly");
    for (const r of state.refs) for (const img of r.images ?? []) if (img.url?.startsWith("/uploads/")) img.url = `data${img.url}`;
  }
  serverSeeded = state.seeded;
  return state.refs;
}
const writeBlocked = () => { if (readOnly) throw new Error("solo lectura"); };
const put = (ref) => (writeBlocked(), ref.id != null ? api(`/api/refs/${ref.id}`, jsonReq("PUT", ref)) : api("/api/refs", jsonReq("POST", ref)));
const remove = (id) => (writeBlocked(), api(`/api/refs/${id}`, { method: "DELETE" }));
const uploadBlob = async (blob) =>
  (await api("/api/upload", { method: "POST", headers: { "Content-Type": blob.type || "image/jpeg" }, body: blob })).url;

// Cada ejemplo se inserta una sola vez (registrado por clave en el servidor), así los que se añadan
// más tarde aparecen sin duplicar ni resucitar los que hayas borrado.
const SEEDED_KEY = "referencias-seeded-keys";
const MIGRATED_KEY = "referencias-migrated-to-server";
const LEGACY_SECTIONS = ["ilustracion", "arquitectura", "moda", "mobiliario", "arte-plastico"];
const seedKey = (r) => `${r.section}/${r.title}`;

function legacySeededKeys() {
  const sections = localStorage.getItem("referencias-seeded-sections");
  const seededSections = sections ? JSON.parse(sections) : localStorage.getItem("referencias-seeded") ? LEGACY_SECTIONS : [];
  return SEED.filter((r) => r.since === 1 && seededSections.includes(r.section)).map(seedKey);
}

function readOldBrowserDB() {
  return new Promise((resolve) => {
    const req = indexedDB.open("referencias", 1);
    req.onupgradeneeded = () => req.result.createObjectStore("refs", { keyPath: "id", autoIncrement: true });
    req.onerror = () => resolve([]);
    req.onsuccess = () => {
      const q = req.result.transaction("refs").objectStore("refs").getAll();
      q.onsuccess = () => { req.result.close(); resolve(q.result); };
      q.onerror = () => resolve([]);
    };
  });
}

// Una sola vez por navegador: pasa al servidor lo que hubiera guardado en IndexedDB.
async function migrateFromBrowser() {
  if (localStorage.getItem(MIGRATED_KEY)) return;
  const old = await readOldBrowserDB();
  const sig = (r) => [r.section, r.title, r.author].join("|");
  const known = new Map((await getAll()).map((r) => [sig(r), r]));
  for (const ref of old) {
    migrate(ref);
    const match = known.get(sig(ref));
    if (match) {
      if (ref.favorite && !match.favorite) await put({ ...match, favorite: true });
      continue;
    }
    const images = [];
    for (const img of ref.images) images.push(img.blob ? { url: await uploadBlob(img.blob) } : img);
    const { id, ...rest } = ref;
    known.set(sig(ref), await put({ ...rest, images }));
  }
  const stored = localStorage.getItem(SEEDED_KEY);
  await api("/api/seeded", jsonReq("POST", stored ? JSON.parse(stored) : legacySeededKeys()));
  localStorage.setItem(MIGRATED_KEY, "1");
}

async function seedIfNeeded() {
  await getAll();
  const seeded = new Set(serverSeeded);
  const isUpdate = seeded.size > 0;
  const pending = SEED.filter((r) => !seeded.has(seedKey(r)));
  for (const [i, { since, ...ref }] of pending.entries()) {
    // En una base ya existente, los ejemplos nuevos aparecen arriba.
    await put(isUpdate ? { ...ref, createdAt: Date.now() + i } : ref);
  }
  if (pending.length) await api("/api/seeded", jsonReq("POST", pending.map(seedKey)));
}

// ---------- Estado y render ----------
const $ = (sel) => document.querySelector(sel);
let refs = [];
let activeTag = null;
let decadeLo = 0, decadeHi = DECADES.length - 1; // índices en DECADES
let onlyFavs = false;
let objectUrls = [];

const currentSection = () => location.hash.slice(1) || "todas";
const sectionName = (id) => (SECTIONS.some((s) => s.id === id) ? t(`section.${id}`) : t("all"));

// Cada imagen es { url } (link) o { blob } (archivo subido).
function imageSrc(img) {
  if (img?.blob) {
    const u = URL.createObjectURL(img.blob);
    objectUrls.push(u);
    return u;
  }
  return img?.url ?? "";
}

const cover = (ref) => ref.images[0];

// Medios: imagen, vídeo (archivo o link directo) o vídeo embebido (YouTube / Vimeo).
const VIDEO_EXT = /\.(mp4|webm|mov|m4v|ogv)(\?|#|$)/i;
function embedInfo(url = "") {
  let m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/);
  if (m) return { src: `https://www.youtube.com/embed/${m[1]}?autoplay=1&rel=0`, thumb: `https://img.youtube.com/vi/${m[1]}/hqdefault.jpg` };
  m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (m) return { src: `https://player.vimeo.com/video/${m[1]}?autoplay=1`, thumb: `https://vumbnail.com/${m[1]}.jpg` };
  return null;
}
function mediaKind(item) {
  if (item?.blob) return item.blob.type?.startsWith("video/") ? "video" : "image";
  if (embedInfo(item?.url)) return "embed";
  return VIDEO_EXT.test(item?.url ?? "") ? "video" : "image";
}
const isVideo = (item) => mediaKind(item) !== "image";

// Miniatura estática (tarjetas, collage, tiras). `srcOf` permite usar otra lista de object URLs.
function mediaThumb(item, alt = "", srcOf = imageSrc) {
  const kind = mediaKind(item);
  if (kind === "embed") return el("img", { className: "media", src: embedInfo(item.url).thumb, alt, loading: "lazy" });
  if (kind === "video") {
    const v = el("video", { className: "media", src: srcOf(item) + "#t=0.1", muted: true, loop: true, playsInline: true, preload: "metadata" });
    v.addEventListener("mouseenter", () => v.play().catch(() => {}));
    v.addEventListener("mouseleave", () => v.pause());
    return v;
  }
  return el("img", { className: "media", src: srcOf(item), alt, loading: "lazy" });
}

// Medio a tamaño completo para el detalle.
function mediaFull(item, alt = "") {
  const kind = mediaKind(item);
  if (kind === "embed") return el("iframe", { src: embedInfo(item.url).src, allow: "autoplay; fullscreen; picture-in-picture", allowFullscreen: true, title: alt });
  if (kind === "video") return el("video", { src: imageSrc(item), controls: true, autoplay: true, playsInline: true });
  return el("img", { src: imageSrc(item), alt });
}

// Convierte entradas antiguas de una sola imagen (type/url/blob) al formato `images`.
function migrate(ref) {
  if (Array.isArray(ref.images)) return false;
  ref.images = ref.type === "file" && ref.blob ? [{ blob: ref.blob }] : ref.url ? [{ url: ref.url }] : [];
  delete ref.type; delete ref.url; delete ref.blob;
  return true;
}

function el(tag, props = {}, children = []) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

function renderNav() {
  const cur = currentSection();
  const items = [{ id: "todas" }, ...SECTIONS].map((s) => {
    const n = refs.filter((r) => s.id === "todas" || r.section === s.id).length;
    return el("li", {}, [el("a", { href: `#${s.id}`, className: s.id === cur ? "active" : "" }, [
      el("span", { textContent: sectionName(s.id) }),
      el("span", { className: "n", textContent: String(n).padStart(2, "0") }),
    ])]);
  });
  $("#sections").replaceChildren(...items);
}

function setOnlyFavs(v) { onlyFavs = v; render(); }

const decadeNarrowed = () => decadeLo > 0 || decadeHi < DECADES.length - 1;

function renderDecadeSlider() {
  const max = DECADES.length - 1;
  const lo = $("#decade-min"), hi = $("#decade-max");
  lo.max = hi.max = max;
  lo.value = decadeLo; hi.value = decadeHi;
  $("#decade-fill").style.cssText = `left:${(decadeLo / max) * 100}%;right:${100 - (decadeHi / max) * 100}%`;
  $("#decade-range").textContent = !decadeNarrowed() ? "" : decadeLo === decadeHi ? decadeLabel(DECADES[decadeLo]) : `${decadeLabel(DECADES[decadeLo])} – ${decadeLabel(DECADES[decadeHi])}`;
  $("#decade-reset").hidden = !decadeNarrowed();
}

["#decade-min", "#decade-max"].forEach((sel) => $(sel).addEventListener("input", () => {
  const lo = Number($("#decade-min").value), hi = Number($("#decade-max").value);
  [decadeLo, decadeHi] = lo <= hi ? [lo, hi] : [hi, lo];
  render();
}));
$("#decade-reset").onclick = () => { decadeLo = 0; decadeHi = DECADES.length - 1; render(); };

function render() {
  objectUrls.forEach(URL.revokeObjectURL);
  objectUrls = [];
  renderNav();

  const sec = currentSection();
  const q = $("#search").value.trim().toLowerCase();
  const inSection = refs.filter((r) => sec === "todas" || r.section === sec);

  const allTags = [...new Set(inSection.flatMap((r) => r.tags))].sort();
  if (activeTag && !allTags.includes(activeTag)) activeTag = null;
  const favCount = inSection.filter((r) => r.favorite).length;
  if (!favCount) onlyFavs = false;
  document.querySelectorAll(".dock-glass button").forEach((b) => {
    const isFav = b.dataset.view === "favs";
    b.classList.toggle("active", isFav === onlyFavs);
    if (isFav) { b.textContent = `${t("view.favs")}${favCount ? ` ${favCount}` : ""}`; b.disabled = !favCount; }
  });
  renderDecadeSlider();
  $("#tag-filter").replaceChildren(...allTags.map((t) => {
    const chip = el("button", { type: "button", className: `tag${t === activeTag ? " active" : ""}`, textContent: t });
    chip.onclick = () => { activeTag = activeTag === t ? null : t; render(); };
    return chip;
  }));

  const visible = inSection
    .filter((r) => !onlyFavs || r.favorite)
    .filter((r) => !activeTag || r.tags.includes(activeTag))
    .filter((r) => !decadeNarrowed() || (r.decade != null && DECADES.indexOf(r.decade) >= decadeLo && DECADES.indexOf(r.decade) <= decadeHi))
    .filter((r) => !q || [r.title, r.author, ...r.tags, r.decade != null ? decadeLabel(r.decade) : ""].some((v) => v.toLowerCase().includes(q)))
    .sort((a, b) => b.createdAt - a.createdAt);

  $("#section-title").textContent = sectionName(sec);
  $("#count").textContent = plural(visible.length, "count");
  $("#empty").hidden = visible.length > 0;
  $("#empty").textContent = t(onlyFavs ? "empty.favs" : "empty.all");

  $("#grid").replaceChildren(...groupByAuthor(visible).map((group) =>
    group.length === 1 ? refCard(group[0], sec === "todas") : groupCard(group, sec === "todas")
  ));
}

const authorKey = (author) => author.trim().toLowerCase();

// Mantiene el orden de `list`: cada grupo aparece donde está su referencia más reciente.
function groupByAuthor(list) {
  const groups = new Map();
  for (const r of list) {
    const key = authorKey(r.author);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(r);
  }
  return [...groups.values()];
}

const tagList = (tags) => el("div", { className: "tags" }, tags.map((t) => el("span", { className: "tag", textContent: t })));
const sectionLabel = (ids) => el("div", { className: "section-label", textContent: [...new Set(ids)].map(sectionName).join(" · ") });

async function toggleFavorite(r) {
  r.favorite = !r.favorite;
  await put(r);
  render();
}

// Botón estrella; no abre la tarjeta al pulsarlo.
function favButton(r) {
  const btn = el("button", { type: "button", className: "fav" });
  const paint = () => {
    btn.classList.toggle("on", !!r.favorite);
    btn.textContent = r.favorite ? "★" : "☆";
    btn.title = btn.ariaLabel = t(r.favorite ? "fav.remove" : "fav.add");
  };
  paint();
  btn.onclick = async (e) => {
    e.stopPropagation();
    await toggleFavorite(r);
    paint();
  };
  return btn;
}

function refCard(r, showSection) {
  const card = el("article", { className: "card" }, [
    favButton(r),
    isVideo(cover(r)) ? el("span", { className: "play-badge", textContent: "▶" }) : "",
    r.images.length > 1 ? el("span", { className: "count-badge", textContent: `▦ ${r.images.length}`, title: t("files", { n: r.images.length }) }) : "",
    mediaThumb(cover(r), r.title),
    el("div", { className: "meta" }, [
      showSection ? sectionLabel([r.section]) : "",
      el("h3", { textContent: r.title }),
      el("p", { className: "author", textContent: r.author }),
      tagList(r.tags),
    ]),
  ]);
  card.onclick = () => openDetail(r);
  return card;
}

function groupCard(group, showSection) {
  const shown = group.slice(0, 4);
  const tags = [...new Set(group.flatMap((r) => r.tags))];
  const favs = group.filter((r) => r.favorite).length;
  const card = el("article", { className: "card group" }, [
    favs ? el("span", { className: "fav-badge", textContent: `★ ${favs}`, title: plural(favs, "fav.badge") }) : "",
    el("div", { className: `collage n${shown.length}` },
      shown.map((r) => mediaThumb(cover(r), r.title))),
    el("div", { className: "meta" }, [
      showSection ? sectionLabel(group.map((r) => r.section)) : "",
      el("h3", { textContent: group[0].author }),
      el("p", { className: "author", textContent: plural(group.length, "count") }),
      tagList(tags),
    ]),
  ]);
  card.onclick = () => openGroup(group);
  return card;
}

// ---------- Vista de autor ----------
let groupAuthor = null;

function openGroup(group) {
  groupAuthor = group[0].author;
  $("#group-title").textContent = groupAuthor;
  $("#group-count").textContent = plural(group.length, "count");
  $("#group-grid").replaceChildren(...group.map((r) => {
    const card = refCard(r, currentSection() === "todas");
    card.onclick = () => { $("#group-dialog").close(); openDetail(r); };
    return card;
  }));
  $("#group-dialog").showModal();
}

$("#group-close").onclick = () => $("#group-dialog").close();
$("#group-dialog").addEventListener("click", (e) => { if (e.target === e.currentTarget) e.currentTarget.close(); });
$("#group-add").onclick = () => {
  $("#group-dialog").close();
  openForm(null, { author: groupAuthor });
};

async function reload() {
  refs = await getAll();
  for (const r of readOnly ? [] : refs) {
    if (r.decade !== undefined) continue;
    const seed = SEED.find((x) => x.section === r.section && x.title === r.title);
    r.decade = seed?.decade ?? null;
    await put(r);
  }
  if (!readOnly) for (const r of refs) if (migrate(r)) await put(r);
  render();
}

// ---------- Detalle ----------
let detailRef = null;
let detailIndex = 0;

function showDetailImage(i) {
  const imgs = detailRef.images;
  detailIndex = (i + imgs.length) % imgs.length;
  const media = mediaFull(imgs[detailIndex], `${detailRef.title} (${detailIndex + 1}/${imgs.length})`);
  if (media.tagName === "IMG") media.onclick = () => imgs.length > 1 && showDetailImage(detailIndex + 1);
  $("#detail-stage").replaceChildren(media);
  [...$("#detail-thumbs").children].forEach((t, j) => t.classList.toggle("active", j === detailIndex));
}

function openDetail(ref) {
  detailRef = ref;
  const imgs = ref.images;
  $("#detail-thumbs").hidden = imgs.length < 2;
  $("#detail-thumbs").replaceChildren(...(imgs.length < 2 ? [] : imgs.map((img, j) => {
    const t = el("div", { className: `dthumb${isVideo(img) ? " is-video" : ""}` }, [mediaThumb(img)]);
    t.onclick = () => showDetailImage(j);
    return t;
  })));
  showDetailImage(0);
  $("#detail-section").textContent = sectionName(ref.section);
  $("#detail-title").textContent = ref.title;
  $("#detail-author").textContent = ref.author;
  $("#detail-tags").replaceChildren(...(ref.decade != null ? [ref.decade] : []).map((d) => el("span", { className: "tag decade", textContent: decadeLabel(d) })), ...ref.tags.map((t) => el("span", { className: "tag", textContent: t })));
  $("#detail-fav").replaceWith(Object.assign(favButton(ref), { id: "detail-fav" }));
  const link = ref.link || imgs.find((img) => img.url)?.url || "";
  $("#detail-link").hidden = !link;
  $("#detail-link").href = link;
  renderSimilar(ref);
  $("#detail-dialog").showModal();
}

const searchLinks = (q) => [
  ["Google", `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(q)}`],
  ["Pinterest", `https://www.pinterest.com/search/pins/?q=${encodeURIComponent(q)}`],
];

function renderSimilar(ref) {
  const items = similarFor(ref);
  $(".similar").hidden = !items.length;
  const initials = (n) => n.split(/\s+/).filter((w) => /^[A-ZÀ-Ý]/.test(w)).slice(0, 2).map((w) => w[0]).join("");
  $("#detail-similar").replaceChildren(...items.map(({ name, note, thumb }) =>
    el("li", {}, [
      el("a", { className: "similar-thumb", href: searchLinks(name)[0][1], target: "_blank", rel: "noopener", title: t("detail.search", { name }) }, [
        thumb ? el("img", { src: thumb, alt: name, loading: "lazy", referrerPolicy: "no-referrer" }) : el("span", { textContent: initials(name) }),
      ]),
      el("span", { className: "similar-name", textContent: name }),
      el("span", { className: "similar-note", textContent: note }),
      el("span", { className: "similar-links" }, searchLinks(name).map(([label, href]) =>
        el("a", { href, target: "_blank", rel: "noopener", textContent: `${label} ↗` }))),
    ])
  ));
}

$("#detail-dialog").addEventListener("close", () => $("#detail-stage").replaceChildren());
$("#detail-dialog").addEventListener("keydown", (e) => {
  if (detailRef?.images.length < 2) return;
  if (e.key === "ArrowRight") showDetailImage(detailIndex + 1);
  if (e.key === "ArrowLeft") showDetailImage(detailIndex - 1);
});

$("#detail-close").onclick = () => $("#detail-dialog").close();
$("#detail-dialog").addEventListener("click", (e) => { if (e.target === e.currentTarget) e.currentTarget.close(); });

$("#delete-btn").onclick = async () => {
  if (!confirm(t("delete.confirm", { title: detailRef.title }))) return;
  await remove(detailRef.id);
  $("#detail-dialog").close();
  reload();
};

$("#edit-btn").onclick = () => {
  $("#detail-dialog").close();
  openForm(detailRef);
};

// ---------- Formulario ----------
const form = $("#ref-form");
const f = form.elements;
let editing = null;
let formImages = [];
let formUrls = [];

function fillFormSelects() {
  const sec = f.section.value, dec = f.decade.value;
  f.decade.replaceChildren(
    el("option", { value: "", textContent: t("decade.none") }),
    ...[...DECADES].reverse().map((d) => el("option", { value: d, textContent: decadeLabel(d) })),
  );
  f.section.replaceChildren(...SECTIONS.map((s) => el("option", { value: s.id, textContent: sectionName(s.id) })));
  if (sec) f.section.value = sec;
  f.decade.value = dec;
}

function renderFormImages() {
  formUrls.forEach(URL.revokeObjectURL);
  formUrls = [];
  $("#image-list").replaceChildren(...formImages.map((img, i) => {
    const srcOf = (item) => {
      if (!item.blob) return item.url;
      const u = URL.createObjectURL(item.blob);
      formUrls.push(u);
      return u;
    };
    const remove = el("button", { type: "button", className: "thumb-remove", textContent: "×", title: t("thumb.remove") });
    remove.onclick = () => { formImages.splice(i, 1); renderFormImages(); };
    const thumb = el("div", { className: `thumb${i === 0 ? " is-cover" : ""}${isVideo(img) ? " is-video" : ""}`, title: t(i === 0 ? "thumb.cover" : "thumb.makeCover") }, [
      mediaThumb(img, "", srcOf),
      i === 0 ? el("span", { className: "cover-label", textContent: t("thumb.cover") }) : "",
      remove,
    ]);
    thumb.onclick = (e) => {
      if (e.target === remove || i === 0) return;
      formImages.unshift(...formImages.splice(i, 1));
      renderFormImages();
    };
    return thumb;
  }));
  $("#image-empty").hidden = formImages.length > 0;
}

function addUrl() {
  const url = f.url.value.trim();
  if (!url) return;
  if (!f.url.checkValidity()) return f.url.reportValidity();
  formImages.push({ url });
  f.url.value = "";
  renderFormImages();
}

function addFiles(files) {
  const images = [...files].filter((file) => /^(image|video)\//.test(file.type));
  formImages.push(...images.map((blob) => ({ blob })));
  renderFormImages();
}

$("#add-url").onclick = addUrl;
f.url.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); addUrl(); } });
f.file.addEventListener("change", () => { addFiles(f.file.files); f.file.value = ""; });

// Arrastrar archivos o pegar imágenes del portapapeles en el formulario.
const dropZone = $("#image-drop");
dropZone.addEventListener("dragover", (e) => { e.preventDefault(); dropZone.classList.add("dragging"); });
dropZone.addEventListener("dragleave", () => dropZone.classList.remove("dragging"));
dropZone.addEventListener("drop", (e) => {
  e.preventDefault();
  dropZone.classList.remove("dragging");
  addFiles(e.dataTransfer.files);
});
form.addEventListener("paste", (e) => {
  const files = [...e.clipboardData.files];
  if (files.length) { e.preventDefault(); addFiles(files); }
});

// ---------- Autocompletado de tags ----------
const normTag = (t) => t.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const tagStem = (t) => t.replace(/(es|s)$/, "");
function editDistance(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
function tagCounts() {
  const counts = new Map();
  refs.forEach((r) => r.tags.forEach((t) => counts.set(t, (counts.get(t) || 0) + 1)));
  return counts;
}
// Si el tag escrito ya existe (ignorando mayúsculas/acentos) devuelve el existente.
function canonicalTag(t, counts = tagCounts()) {
  const n = normTag(t);
  return [...counts.keys()].find((k) => normTag(k) === n) ?? t.trim().toLowerCase();
}

const tagInput = f.tags;
const tagSuggest = $("#tag-suggest");
let tagOptions = [], tagActive = 0;

function currentToken() {
  const v = tagInput.value, pos = tagInput.selectionStart ?? v.length;
  const start = v.lastIndexOf(",", pos - 1) + 1;
  const endComma = v.indexOf(",", pos);
  return { start, end: endComma === -1 ? v.length : endComma, text: v.slice(start, endComma === -1 ? v.length : endComma) };
}

function updateTagSuggest() {
  const q = normTag(currentToken().text);
  const used = new Set(tagInput.value.split(",").map(normTag));
  used.delete(q);
  const counts = tagCounts();
  tagOptions = [...counts.entries()]
    .filter(([t]) => !used.has(normTag(t)))
    .map(([t, n]) => {
      const k = normTag(t);
      let score;
      if (!q) score = 3;
      else if (k.startsWith(q)) score = 0;
      else if (k.includes(q)) score = 1;
      else if (q.length >= 3 && (tagStem(k) === tagStem(q) || editDistance(k.slice(0, q.length + 1), q) <= (q.length >= 6 ? 2 : 1))) score = 2;
      return { t, n, score };
    })
    .filter((o) => o.score !== undefined && (q || document.activeElement === tagInput))
    .sort((a, b) => a.score - b.score || b.n - a.n || a.t.localeCompare(b.t))
    .slice(0, 8);
  tagActive = 0;
  renderTagSuggest(q);
}

function renderTagSuggest(q) {
  const open = tagOptions.length > 0;
  tagSuggest.hidden = !open;
  tagInput.setAttribute("aria-expanded", open);
  tagSuggest.replaceChildren(...tagOptions.map((o, i) =>
    el("li", {
      role: "option", className: (i === tagActive ? "active" : "") + (o.score === 2 ? " near" : ""),
      onmousedown: (e) => { e.preventDefault(); pickTag(o.t); },
      onmouseenter: () => { tagActive = i; tagSuggest.querySelectorAll("li").forEach((li, j) => li.classList.toggle("active", j === i)); },
    }, [
      el("span", { textContent: o.t }),
      el("span", { className: "n", textContent: o.score === 2 ? `${t("tag.maybe")} · ${o.n}` : String(o.n) }),
    ])));
}

function pickTag(tag) {
  const { start, end } = currentToken();
  const v = tagInput.value;
  const before = v.slice(0, start).replace(/\s*$/, start ? " " : "");
  const after = v.slice(end).replace(/^,?\s*/, "");
  tagInput.value = before + tag + ", " + after;
  const caret = (before + tag + ", ").length;
  tagInput.setSelectionRange(caret, caret);
  updateTagSuggest();
}

tagInput.addEventListener("input", updateTagSuggest);
tagInput.addEventListener("focus", updateTagSuggest);
tagInput.addEventListener("click", updateTagSuggest);
tagInput.addEventListener("blur", () => { tagSuggest.hidden = true; tagInput.setAttribute("aria-expanded", "false"); });
tagInput.addEventListener("keydown", (e) => {
  if (tagSuggest.hidden || !tagOptions.length) return;
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    tagActive = (tagActive + (e.key === "ArrowDown" ? 1 : -1) + tagOptions.length) % tagOptions.length;
    renderTagSuggest();
  } else if ((e.key === "Enter" || e.key === "Tab") && currentToken().text.trim()) {
    e.preventDefault();
    pickTag(tagOptions[tagActive].t);
  } else if (e.key === "Escape") {
    e.preventDefault(); e.stopPropagation();
    tagSuggest.hidden = true;
  }
});

function openForm(ref = null, defaults = {}) {
  editing = ref;
  form.reset();
  $("#form-title").textContent = t(ref ? "form.edit" : "form.new");
  const sec = currentSection();
  f.section.value = ref?.section ?? (SECTIONS.some((s) => s.id === sec) ? sec : SECTIONS[0].id);
  formImages = ref ? ref.images.map((img) => ({ ...img })) : [];
  if (ref) {
    f.title.value = ref.title;
    f.author.value = ref.author;
    f.tags.value = ref.tags.join(", ");
    f.decade.value = ref.decade ?? "";
    f.link.value = ref.link || "";
  } else if (defaults.author) {
    f.author.value = defaults.author;
  }
  renderFormImages();
  tagSuggest.hidden = true;
  $("#form-dialog").showModal();
}

$("#dock-add").onclick = () => openForm();
document.querySelectorAll(".dock-glass button").forEach((b) => (b.onclick = () => setOnlyFavs(b.dataset.view === "favs")));
$("#cancel-btn").onclick = () => $("#form-dialog").close();

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (f.url.value.trim()) addUrl();
  if (!formImages.length) return alert(t("err.needMedia"));

  const submit = form.querySelector("[type=submit]");
  submit.disabled = true;
  let images;
  try {
    images = [];
    for (const img of formImages) images.push(img.blob ? { url: await uploadBlob(img.blob) } : img);
  } catch (err) {
    submit.disabled = false;
    return alert(t("err.upload"));
  }
  await put({
    ...(editing ?? { createdAt: Date.now() }),
    title: f.title.value.trim(),
    author: f.author.value.trim(),
    section: f.section.value,
    decade: f.decade.value === "" ? null : Number(f.decade.value),
    tags: [...new Set(f.tags.value.split(",").filter((t) => t.trim()).map((t) => canonicalTag(t)))],
    link: f.link.value.trim(),
    images,
  });
  submit.disabled = false;
  $("#form-dialog").close();
  reload();
});

// ---------- Tema ----------
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("referencias-theme", theme);
  $("#theme-toggle").setAttribute("aria-pressed", theme === "dark");
}
$("#theme-toggle").onclick = () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
$("#theme-toggle").setAttribute("aria-pressed", document.documentElement.dataset.theme === "dark");

// ---------- Idioma ----------
function setLang(next) {
  lang = next;
  localStorage.setItem("referencias-lang", next);
  applyStaticI18n();
  fillFormSelects();
  render();
}
document.querySelectorAll(".lang-toggle button").forEach((b) => (b.onclick = () => setLang(b.dataset.lang)));
applyStaticI18n();
fillFormSelects();

// ---------- Inicio ----------
$("#search").addEventListener("input", render);
window.addEventListener("hashchange", () => { activeTag = null; onlyFavs = false; render(); });

getAll().then(() => (readOnly ? null : migrateFromBrowser().then(seedIfNeeded))).then(reload).catch((err) => {
  console.error(err);
  document.body.append(el("p", { style: "padding:24px", textContent: t("err.server") }));
});
