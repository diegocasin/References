#!/bin/bash
# Publica la web (solo lectura) en GitHub Pages: https://diegocasin.github.io/References/
# Edita en local con `python3 server.py` y cuando quieras publicar los cambios ejecuta ./publish.sh
set -e
cd "$(dirname "$0")"

git add -A
# GitHub rechaza archivos de más de 100 MB: se dejan fuera de la versión pública.
find data/uploads -type f -size +95M 2>/dev/null | while read -r f; do
  echo "⚠ No se publica (más de 95 MB): $f"
  git reset -q -- "$f"
done

if git diff --cached --quiet; then
  echo "No hay cambios que publicar."
else
  git commit -q -m "Actualizar referencias"
fi

git pull -q --no-rebase --no-edit -X ours origin main || true
git push origin main
echo "Publicado. GitHub Pages tarda ~1 minuto en actualizarse: https://diegocasin.github.io/References/"
