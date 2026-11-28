#!/usr/bin/env bash
# Publica en el VPS la versión que está en master (hacer commit y push antes).
# Uso: bash deploy/publicar.sh
# Necesita LICENCIA_SSH (usuario@host) y LICENCIA_SSH_KEY (ruta de la llave). Si no están
# definidas, las toma de deploy/publicar.local.sh, que no se sube al repo.
set -euo pipefail

cd "$(dirname "$0")/.."
if [ -z "${LICENCIA_SSH:-}" ] && [ -f deploy/publicar.local.sh ]; then
  # shellcheck disable=SC1091
  . deploy/publicar.local.sh
fi
: "${LICENCIA_SSH:?Falta LICENCIA_SSH (usuario@host). Ver CLAUDE.local.md}"
KEY_OPT=()
[ -n "${LICENCIA_SSH_KEY:-}" ] && KEY_OPT=(-i "$LICENCIA_SSH_KEY")

if [ -n "$(git status --porcelain)" ]; then
  echo "Hay cambios sin commit. Haz commit y push antes de publicar." >&2
  exit 1
fi
git fetch -q origin master
if [ "$(git rev-parse HEAD)" != "$(git rev-parse origin/master)" ]; then
  echo "La rama local no coincide con origin/master. Haz push antes de publicar." >&2
  exit 1
fi

ssh "${KEY_OPT[@]}" -o BatchMode=yes "$LICENCIA_SSH" 'set -e
  cd ~/licencia-a2
  git pull --ff-only
  sudo docker compose up -d --build
  for i in $(seq 1 20); do
    if curl -fsS -m 3 http://127.0.0.1:4030/api/salud >/dev/null; then
      echo "Publicado: $(git log -1 --format="%h %s")"; exit 0
    fi
    sleep 2
  done
  echo "El contenedor no respondió en /api/salud" >&2
  sudo docker compose logs --tail=50
  exit 1'
