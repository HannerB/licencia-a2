# Despliegue en el VPS: licencia.hanner.dev

Decidido con Hanner el 28/11/2026. **En línea desde el 28/11/2026.** El simulador deja de ser un Artifact de claude.ai, porque ahí no guardaba el progreso, y pasa a ser una **app web propia** en su VPS. Tiene login y guarda el progreso en una base de datos, así que se ve igual en el celular y en el computador.

## Decisiones

| Tema | Decisión |
| --- | --- |
| Repositorio | Se reutiliza `HannerB/PLATAFORMA-VIVU-LARAVEL`, que es **público**, renombrado a `licencia-a2`. Una sola rama, `master`, con historia lineal: los commits de VIVU siguen en el historial (tag `vivu-laravel-final`) y el simulador va encima, así se conserva la actividad. El sitio vivu.hanner.dev no depende de este repo. |
| Qué no se publica | `CLAUDE.local.md` (datos del PC y de la clave de API), `.env`, la base de datos y `app/dist/`. Ver `.gitignore`. |
| Dirección | https://licencia.hanner.dev. DNS en Cloudflare: registro **A** `licencia` → `158.247.123.201`, **solo DNS** (nube gris), como vane y toxicgrip. |
| Acceso | **Usuario y contraseña**: cada persona tiene su cuenta y su progreso. Para registrarse hace falta un **código de invitación**, que lo da Hanner y vive en el `.env` del VPS, nunca en el repo. |
| Computador | La página se adapta también a pantallas grandes, no solo al celular. |

## VPS

- Oracle A1 ARM, Ubuntu 20.04. Los datos de acceso están en `CLAUDE.local.md`, que no se publica.
- Ya tiene nginx, certbot, Docker y otros proyectos de Hanner en `*.hanner.dev`. **No tocar** sus sitios ni sus contenedores.
- La app va en `/home/ubuntu/licencia-a2` (un clon del repo), en un contenedor Docker publicado solo en `127.0.0.1:4030`, detrás de nginx con HTTPS.

## Quién hace qué

| Parte | Responsable | Archivos |
| --- | --- | --- |
| La página (login, sincronización, diseño para computador) y el servidor Node | Simulador (`licencia-ac`) | `app/` (incluido `app/server/`) |
| Repo, Docker, nginx, HTTPS, DNS y publicación | Coordinación (`licencia-a0`) | `Dockerfile`, `docker-compose.yml`, `.dockerignore`, `.gitignore`, `deploy/`, `README.md` |

## Contrato del servidor (`app/server/server.mjs`)

- **Node 24, sin dependencias de npm**: `node:http`, `node:sqlite`, `node:crypto` y `node:fs`. Así el contenedor es simple y no compila nada en ARM.
- **Arranque:** `node app/server/server.mjs`. Lee `PORT` (por defecto 3000), `DATA_DIR` (por defecto `/data`) e `INVITE_CODE` (si falta, no se permite registrarse).
- **Archivos estáticos:** sirve `app/dist/` (lo que genera `node app/build.mjs`) en `/`, con los tipos MIME correctos y caché razonable para `img/`.
- **Base de datos:** SQLite en `DATA_DIR/licencia.db`. Tablas:
  - `usuarios(id, usuario UNIQUE, sal, hash, creado)`
  - `sesiones(token_hash, usuario_id, expira)`
  - `progreso(usuario_id PRIMARY KEY, json, actualizado)`
- **Contraseñas:** `crypto.scrypt` con sal por usuario; se comparan con `timingSafeEqual`.
- **Sesión:** cookie `lic_sesion` con un token aleatorio, guardado como hash, `HttpOnly`, `Secure`, `SameSite=Lax` y 90 días.

| Ruta | Qué hace |
| --- | --- |
| `GET /api/salud` | `{ ok: true }` (para comprobar el despliegue) |
| `POST /api/registro` | `{ usuario, clave, codigo }`. El usuario lleva 3–30 caracteres `[a-z0-9._-]` (se pasa a minúsculas) y la clave 8 o más. El código debe ser igual a `INVITE_CODE`. Crea la cuenta y abre la sesión. Errores: 400, 403 (código malo) y 409 (usuario ya existe). |
| `POST /api/entrar` | `{ usuario, clave }`. Abre la sesión o devuelve 401. Límite de intentos por IP (por ejemplo, 10 por minuto, en memoria). |
| `POST /api/salir` | Cierra la sesión. |
| `GET /api/yo` | `{ usuario }` o 401. |
| `GET /api/progreso` | `{ progreso, actualizado }`, con `progreso: null` si todavía no hay. |
| `PUT /api/progreso` | `{ progreso }`. Guarda el JSON del usuario (máximo 2 MB) y devuelve `{ actualizado }`. |

- **Detrás de nginx:** para el límite de intentos, la IP real viene en `X-Forwarded-For`.
- **Errores:** JSON `{ error: "mensaje en español" }`.

## La página (`app/index.html`)

- **Pantalla de entrada:** iniciar sesión, o registrarse con el código de invitación. Sin sesión no se usa el simulador.
- **Sincronización:**
  - Al entrar, trae el progreso del servidor y lo **combina** con el que haya en `localStorage`: por pregunta, gana el registro más reciente. Así no se pierde nada si se respondió sin conexión.
  - Cada cambio guarda en `localStorage` al instante y en el servidor un par de segundos después.
  - El simulacro en curso va dentro del mismo progreso.
- Se quita la dependencia de `window.claude` (db, user, hot).
- **Computador:** el diseño actual es para celular. Desde unos 900 px de ancho:
  - Contenido más ancho (unos 1.100 px como máximo).
  - Fichas con el índice al lado.
  - Pregunta y fundamento cómodos de leer.
  - Atajos de teclado: A, B o C (o 1, 2, 3) para responder y Enter para seguir.
- **Mensajes:** Hanner dice que en el Artifact "no salían los mensajes". Verifica en un navegador normal que, después de responder, siempre se vea si acertó y el fundamento completo.
- **Salir:** un botón para cerrar sesión, en "Progreso".

## Contenedor (lo arma coordinación)

- `Dockerfile` en la raíz, basado en `node:24-alpine`, que existe para ARM64.
- Copia `app/`, `banco/`, `revision/`, `temario/` y `recursos/`, corre `node app/build.mjs` y arranca con `node app/server/server.mjs`.
- `docker-compose.yml`: servicio `licencia`, puerto `127.0.0.1:4030:3000`, volumen `./data:/data`, `env_file: .env` y `restart: unless-stopped`.

## Publicar una versión nueva

```bash
# en el PC, después de hacer commit y push a master
bash deploy/publicar.sh
```

El script entra al VPS por SSH, hace `git pull` y `sudo docker compose up -d --build` (el usuario del VPS no está en el grupo docker). El host y la llave los toma de las variables `LICENCIA_SSH` y `LICENCIA_SSH_KEY`, que están en `CLAUDE.local.md`. Cada vez que cambian preguntas, fichas o imágenes: commit, push y publicar.
