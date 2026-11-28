#!/usr/bin/env node
// Servidor de Pista A2: sirve app/dist/ y la API de cuentas y progreso.
// Node 24, sin dependencias de npm: node:http, node:sqlite, node:crypto, node:fs.
// Arranque: node app/server/server.mjs
// Variables de entorno: PORT (3000), DATA_DIR (/data), INVITE_CODE (sin ella no se puede registrar).

import http from 'node:http';
import { DatabaseSync } from 'node:sqlite';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SERVER_DIR = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(SERVER_DIR, '..', 'dist');

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = process.env.DATA_DIR || '/data';
const INVITE_CODE = process.env.INVITE_CODE || null;

const SESION_DIAS = 90;
const SESION_MS = SESION_DIAS * 24 * 60 * 60 * 1000;
const MAX_PROGRESO_BYTES = 2 * 1024 * 1024;
const MAX_BODY_BYTES = MAX_PROGRESO_BYTES + 1024;
const LOGIN_LIMITE = 10;
const LOGIN_VENTANA_MS = 60 * 1000;

// ---------- base de datos ----------

fs.mkdirSync(DATA_DIR, { recursive: true });
const db = new DatabaseSync(path.join(DATA_DIR, 'licencia.db'));
db.exec(`
  CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    usuario TEXT UNIQUE NOT NULL,
    sal TEXT NOT NULL,
    hash TEXT NOT NULL,
    creado TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS sesiones (
    token_hash TEXT PRIMARY KEY,
    usuario_id INTEGER NOT NULL,
    expira TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS progreso (
    usuario_id INTEGER PRIMARY KEY,
    json TEXT NOT NULL,
    actualizado TEXT NOT NULL
  );
`);

const stmt = {
  crearUsuario: db.prepare('INSERT INTO usuarios (usuario, sal, hash, creado) VALUES (?, ?, ?, ?)'),
  buscarUsuario: db.prepare('SELECT * FROM usuarios WHERE usuario = ?'),
  crearSesion: db.prepare('INSERT INTO sesiones (token_hash, usuario_id, expira) VALUES (?, ?, ?)'),
  borrarSesion: db.prepare('DELETE FROM sesiones WHERE token_hash = ?'),
  buscarSesion: db.prepare(
    'SELECT sesiones.usuario_id AS usuario_id, sesiones.expira AS expira, usuarios.usuario AS usuario ' +
    'FROM sesiones JOIN usuarios ON usuarios.id = sesiones.usuario_id WHERE sesiones.token_hash = ?'
  ),
  borrarSesionesVencidas: db.prepare('DELETE FROM sesiones WHERE expira < ?'),
  getProgreso: db.prepare('SELECT json, actualizado FROM progreso WHERE usuario_id = ?'),
  setProgreso: db.prepare(
    'INSERT INTO progreso (usuario_id, json, actualizado) VALUES (?, ?, ?) ' +
    'ON CONFLICT(usuario_id) DO UPDATE SET json = excluded.json, actualizado = excluded.actualizado'
  ),
};

// ---------- utilidades ----------

function hashClave(clave, sal) {
  return crypto.scryptSync(clave, sal, 64).toString('hex');
}
function claveValida(clave, sal, hashGuardado) {
  const calculado = Buffer.from(hashClave(clave, sal), 'hex');
  const guardado = Buffer.from(hashGuardado, 'hex');
  if (calculado.length !== guardado.length) return false;
  return crypto.timingSafeEqual(calculado, guardado);
}
function tokenAleatorio() {
  return crypto.randomBytes(32).toString('hex');
}
function hashToken(token) {
  return crypto.createHash('sha256').update(token).digest('hex');
}
function usuarioValido(u) {
  return typeof u === 'string' && /^[a-z0-9._-]{3,30}$/.test(u);
}
function parseCookies(header) {
  const out = {};
  if (!header) return out;
  header.split(';').forEach((parte) => {
    const i = parte.indexOf('=');
    if (i === -1) return;
    const k = parte.slice(0, i).trim();
    const v = parte.slice(i + 1).trim();
    if (!k) return;
    try { out[k] = decodeURIComponent(v); } catch (e) { /* valor de cookie inválido, se ignora */ }
  });
  return out;
}
function ipDeSolicitud(req) {
  // X-Real-IP lo pone nginx con $remote_addr (deploy/nginx-licencia.conf); el contenedor
  // solo escucha en 127.0.0.1, así que solo nginx llega aquí. Nunca X-Forwarded-For: lo controla el cliente.
  const real = req.headers['x-real-ip'];
  if (real) return String(real).trim();
  return req.socket.remoteAddress || 'desconocida';
}

const intentosPorIp = new Map(); // `${bolsa}:${ip}` -> { cuenta, desde }
function limiteSuperado(bolsa, ip, limite) {
  const ahora = Date.now();
  const clave = `${bolsa}:${ip}`;
  const r = intentosPorIp.get(clave);
  if (!r || ahora - r.desde > LOGIN_VENTANA_MS) {
    intentosPorIp.set(clave, { cuenta: 1, desde: ahora });
    return false;
  }
  r.cuenta++;
  return r.cuenta > limite;
}

function sesionDesdeRequest(req) {
  const token = parseCookies(req.headers.cookie).lic_sesion;
  if (!token) return null;
  const fila = stmt.buscarSesion.get(hashToken(token));
  if (!fila) return null;
  if (new Date(fila.expira).getTime() < Date.now()) return null;
  return { usuarioId: fila.usuario_id, usuario: fila.usuario };
}

function ponerCookieSesion(res, token) {
  const expira = new Date(Date.now() + SESION_MS).toUTCString();
  res.setHeader('Set-Cookie',
    `lic_sesion=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Expires=${expira}`);
}
function borrarCookieSesion(res) {
  res.setHeader('Set-Cookie', 'lic_sesion=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0');
}

function enviarJson(res, status, obj) {
  const cuerpo = JSON.stringify(obj);
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Content-Length': Buffer.byteLength(cuerpo) });
  res.end(cuerpo);
}
function error(res, status, mensaje) {
  enviarJson(res, status, { error: mensaje });
}

function leerCuerpoJson(req) {
  return new Promise((resolve, reject) => {
    var total = 0;
    var partes = [];
    var longitudDeclarada = Number(req.headers['content-length'] || 0);
    if (longitudDeclarada > MAX_BODY_BYTES) {
      reject(Object.assign(new Error('cuerpo_grande'), { status: 413 }));
      req.destroy();
      return;
    }
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > MAX_BODY_BYTES) {
        reject(Object.assign(new Error('cuerpo_grande'), { status: 413 }));
        req.destroy();
        return;
      }
      partes.push(chunk);
    });
    req.on('end', () => {
      if (partes.length === 0) { resolve({}); return; }
      try {
        resolve(JSON.parse(Buffer.concat(partes).toString('utf8')));
      } catch (e) {
        reject(Object.assign(new Error('json_invalido'), { status: 400 }));
      }
    });
    req.on('error', reject);
  });
}

// ---------- rutas de la API ----------

async function manejarApi(req, res, url) {
  if (req.method === 'GET' && url.pathname === '/api/salud') {
    return enviarJson(res, 200, { ok: true });
  }

  if (req.method === 'POST' && url.pathname === '/api/registro') {
    if (!INVITE_CODE) return error(res, 403, 'El registro está deshabilitado.');
    const ipRegistro = ipDeSolicitud(req);
    if (limiteSuperado('registro', ipRegistro, LOGIN_LIMITE)) return error(res, 429, 'Demasiados intentos. Espera un minuto.');
    let cuerpo;
    try { cuerpo = await leerCuerpoJson(req); } catch (e) { return error(res, e.status || 400, 'Datos inválidos.'); }
    const usuario = typeof cuerpo.usuario === 'string' ? cuerpo.usuario.trim().toLowerCase() : '';
    const clave = typeof cuerpo.clave === 'string' ? cuerpo.clave : '';
    const codigo = typeof cuerpo.codigo === 'string' ? cuerpo.codigo : '';
    if (!usuarioValido(usuario)) return error(res, 400, 'El usuario debe tener de 3 a 30 letras, números, puntos, guiones o guiones bajos.');
    if (clave.length < 8) return error(res, 400, 'La contraseña debe tener al menos 8 caracteres.');
    if (codigo !== INVITE_CODE) return error(res, 403, 'El código de invitación no es correcto.');
    if (stmt.buscarUsuario.get(usuario)) return error(res, 409, 'Ese usuario ya existe.');
    const sal = crypto.randomBytes(16).toString('hex');
    const hash = hashClave(clave, sal);
    const info = stmt.crearUsuario.run(usuario, sal, hash, new Date().toISOString());
    const token = tokenAleatorio();
    stmt.crearSesion.run(hashToken(token), Number(info.lastInsertRowid), new Date(Date.now() + SESION_MS).toISOString());
    ponerCookieSesion(res, token);
    return enviarJson(res, 200, { usuario });
  }

  if (req.method === 'POST' && url.pathname === '/api/entrar') {
    const ip = ipDeSolicitud(req);
    if (limiteSuperado('entrar', ip, LOGIN_LIMITE)) return error(res, 429, 'Demasiados intentos. Espera un minuto.');
    let cuerpo;
    try { cuerpo = await leerCuerpoJson(req); } catch (e) { return error(res, e.status || 400, 'Datos inválidos.'); }
    const usuario = typeof cuerpo.usuario === 'string' ? cuerpo.usuario.trim().toLowerCase() : '';
    const clave = typeof cuerpo.clave === 'string' ? cuerpo.clave : '';
    const fila = stmt.buscarUsuario.get(usuario);
    if (!fila || !claveValida(clave, fila.sal, fila.hash)) {
      return error(res, 401, 'Usuario o contraseña incorrectos.');
    }
    const token = tokenAleatorio();
    stmt.crearSesion.run(hashToken(token), fila.id, new Date(Date.now() + SESION_MS).toISOString());
    ponerCookieSesion(res, token);
    return enviarJson(res, 200, { usuario });
  }

  if (req.method === 'POST' && url.pathname === '/api/salir') {
    const token = parseCookies(req.headers.cookie).lic_sesion;
    if (token) stmt.borrarSesion.run(hashToken(token));
    borrarCookieSesion(res);
    return enviarJson(res, 200, { ok: true });
  }

  // El resto exige sesión.
  const sesion = sesionDesdeRequest(req);
  if (!sesion) return error(res, 401, 'Tienes que iniciar sesión.');

  if (req.method === 'GET' && url.pathname === '/api/yo') {
    return enviarJson(res, 200, { usuario: sesion.usuario });
  }

  if (req.method === 'GET' && url.pathname === '/api/progreso') {
    const fila = stmt.getProgreso.get(sesion.usuarioId);
    if (!fila) return enviarJson(res, 200, { progreso: null, actualizado: null });
    return enviarJson(res, 200, { progreso: JSON.parse(fila.json), actualizado: fila.actualizado });
  }

  if (req.method === 'PUT' && url.pathname === '/api/progreso') {
    let cuerpo;
    try { cuerpo = await leerCuerpoJson(req); } catch (e) { return error(res, e.status || 400, 'Datos inválidos.'); }
    if (!cuerpo || typeof cuerpo.progreso !== 'object' || cuerpo.progreso === null) {
      return error(res, 400, 'Falta el progreso.');
    }
    const texto = JSON.stringify(cuerpo.progreso);
    if (Buffer.byteLength(texto) > MAX_PROGRESO_BYTES) return error(res, 413, 'El progreso es demasiado grande.');
    const actualizado = new Date().toISOString();
    stmt.setProgreso.run(sesion.usuarioId, texto, actualizado);
    return enviarJson(res, 200, { actualizado });
  }

  return error(res, 404, 'Ruta no encontrada.');
}

// ---------- archivos estáticos ----------

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

function servirEstatico(req, res, pathname) {
  var relativo = pathname === '/' ? '/index.html' : pathname;
  try {
    relativo = decodeURIComponent(relativo);
  } catch (e) {
    return error(res, 400, 'Ruta inválida.');
  }
  const resuelto = path.normalize(path.join(DIST_DIR, relativo));
  if (resuelto !== DIST_DIR && !resuelto.startsWith(DIST_DIR + path.sep)) {
    return error(res, 400, 'Ruta inválida.');
  }
  fs.stat(resuelto, (err, info) => {
    if (err || !info.isFile()) return error(res, 404, 'No encontrado.');
    const ext = path.extname(resuelto).toLowerCase();
    const headers = { 'Content-Type': MIME[ext] || 'application/octet-stream', 'Content-Length': info.size };
    headers['Cache-Control'] = relativo.startsWith('/img/')
      ? 'public, max-age=604800, immutable'
      : 'no-cache';
    res.writeHead(200, headers);
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(resuelto).pipe(res);
  });
}

// ---------- servidor ----------

const servidor = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname.startsWith('/api/')) {
    manejarApi(req, res, url).catch((e) => {
      console.error(e);
      error(res, 500, 'Error del servidor.');
    });
    return;
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') return error(res, 405, 'Método no permitido.');
  servirEstatico(req, res, url.pathname);
});

setInterval(() => {
  try { stmt.borrarSesionesVencidas.run(new Date().toISOString()); } catch (e) { /* ignorar */ }
  const ahora = Date.now();
  for (const [clave, r] of intentosPorIp) {
    if (ahora - r.desde > LOGIN_VENTANA_MS) intentosPorIp.delete(clave);
  }
}, 60 * 60 * 1000).unref();

servidor.listen(PORT, () => {
  console.log(`Pista A2 escuchando en el puerto ${PORT} (DATA_DIR=${DATA_DIR}, registro=${INVITE_CODE ? 'habilitado' : 'deshabilitado'})`);
});
