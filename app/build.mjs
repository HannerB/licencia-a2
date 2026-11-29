#!/usr/bin/env node
// Arma app/dist/data/datos.json y app/dist/img/ a partir de banco/, revision/,
// temario/ y recursos/ (o sus equivalentes de ejemplo en app/ejemplo/ si los
// reales todavía no existen). Node v24. Uso: node app/build.mjs

import { readFile, readdir, mkdir, writeFile, copyFile, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const APP_DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(APP_DIR, '..');
const EJEMPLO = path.join(APP_DIR, 'ejemplo');
const DIST = path.join(APP_DIR, 'dist');

const NUCLEOS = ['movilidad', 'normas', 'senalizacion', 'vehiculo', 'actitudes'];

async function dirHasJson(dir) {
  if (!existsSync(dir)) return false;
  const entries = await readdir(dir);
  return entries.some((f) => f.endsWith('.json'));
}

async function readJsonIfExists(file) {
  if (!existsSync(file)) return null;
  return JSON.parse(await readFile(file, 'utf8'));
}

// --- Preguntas + veredictos ---------------------------------------------

async function cargarPreguntas() {
  const bancoRealDir = path.join(ROOT, 'banco');
  const usarReal = await dirHasJson(bancoRealDir);
  const bancoDir = usarReal ? bancoRealDir : path.join(EJEMPLO, 'banco');
  const revisionDir = usarReal ? path.join(ROOT, 'revision') : path.join(EJEMPLO, 'revision');

  const preguntas = [];
  for (const nucleo of NUCLEOS) {
    const archivo = path.join(bancoDir, `${nucleo}.json`);
    const lista = (await readJsonIfExists(archivo)) ?? [];
    const veredictos = (await readJsonIfExists(path.join(revisionDir, `banco-${nucleo}.json`))) ?? [];
    for (const p of lista) {
      // Para un mismo id+version puede haber varias entradas (la revisora añade
      // una nueva en vez de reemplazar); manda la última del archivo.
      const veredicto = veredictos.findLast((v) => v.id === p.id && v.version === p.version);
      preguntas.push({ ...p, aprobada: veredicto?.veredicto === 'aprobada', ejemplo: !usarReal });
    }
  }
  return { preguntas, ejemplo: !usarReal };
}

// --- Ejercicios de ordenar (banco/orden.json) ------------------------------
// Misma regla de aprobación que las preguntas. Si banco/orden.json todavía no
// existe se usan los de app/ejemplo/, pero junto a un banco real nunca cuentan
// como aprobados: solo se ven en modo borrador, con la etiqueta "ejemplo".

async function cargarOrden(bancoEsEjemplo) {
  const realFile = path.join(ROOT, 'banco', 'orden.json');
  const usarReal = existsSync(realFile);
  const archivo = usarReal ? realFile : path.join(EJEMPLO, 'banco', 'orden.json');
  const revision = usarReal
    ? path.join(ROOT, 'revision', 'banco-orden.json')
    : path.join(EJEMPLO, 'revision', 'banco-orden.json');
  const lista = (await readJsonIfExists(archivo)) ?? [];
  const veredictos = (await readJsonIfExists(revision)) ?? [];
  const orden = [];
  for (const e of lista) {
    const elementos = Array.isArray(e.elementos) ? e.elementos : [];
    if (e.tipo !== 'orden' || elementos.length < 2 || new Set(elementos).size !== elementos.length) {
      console.warn(`Aviso: el ejercicio de ordenar "${e.id}" no tiene el formato esperado y no se incluye.`);
      continue;
    }
    const veredicto = veredictos.findLast((v) => v.id === e.id && v.version === e.version);
    const aprobadoEnSuArchivo = veredicto?.veredicto === 'aprobada';
    orden.push({
      ...e,
      aprobada: usarReal ? aprobadoEnSuArchivo : bancoEsEjemplo && aprobadoEnSuArchivo,
      ejemplo: !usarReal,
    });
  }
  return { orden, ejemplo: !usarReal && orden.length > 0 };
}

// --- Markdown mínimo (nuestro propio formato controlado) -----------------
// Soporta: ## y ### encabezados, párrafos con **negrita**, listas con
// guion o numeradas (con un nivel de anidación por indentación), tablas
// con cabecera "| --- |" e imágenes ![alt](img:id).

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function inline(text) {
  return escapeHtml(text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

function indentOf(line) {
  return line.match(/^(\s*)/)[1].length;
}

function esItemLista(trimmed) {
  return /^-\s+/.test(trimmed) || /^\d+\.\s+/.test(trimmed);
}

function esSeparadorTabla(linea) {
  const t = linea.trim();
  return t.includes('-') && /^[\s|:-]+$/.test(t);
}

function renderTabla(tableLines) {
  const filas = tableLines.map((l) =>
    l.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim())
  );
  const [cabecera, , ...cuerpo] = filas;
  const th = cabecera.map((c) => `<th>${inline(c)}</th>`).join('');
  const filasHtml = cuerpo
    .map((fila) => `<tr>${fila.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`)
    .join('');
  return `<div class="tabla-ancha"><table><thead><tr>${th}</tr></thead><tbody>${filasHtml}</tbody></table></div>`;
}

function dedent(lineas) {
  const noVacias = lineas.filter((l) => l.trim() !== '');
  if (noVacias.length === 0) return [];
  const minIndent = Math.min(...noVacias.map(indentOf));
  return lineas.map((l) => (l.trim() === '' ? '' : l.slice(minIndent)));
}

function renderBloque(lineas, resolverImagen) {
  const html = [];
  let i = 0;
  while (i < lineas.length) {
    const linea = lineas[i];
    if (linea.trim() === '') {
      i++;
      continue;
    }
    const indent = indentOf(linea);
    const trimmed = linea.trim();
    let m;

    if ((m = trimmed.match(/^(#{2,4})\s+(.*)$/))) {
      const nivel = m[1].length + 1; // ## -> h3, ### -> h4
      html.push(`<h${nivel}>${inline(m[2])}</h${nivel}>`);
      i++;
      continue;
    }

    if ((m = trimmed.match(/^!\[([^\]]*)\]\(img:([\w-]+)\)$/))) {
      const src = resolverImagen(m[2]);
      if (src) {
        html.push(
          `<figure class="ficha-img"><img src="${escapeHtml(src)}" alt="${escapeHtml(m[1])}" loading="lazy"></figure>`
        );
      }
      i++;
      continue;
    }

    if (trimmed.startsWith('|') && lineas[i + 1] && esSeparadorTabla(lineas[i + 1])) {
      const tableLines = [];
      let j = i;
      while (j < lineas.length && lineas[j].trim().startsWith('|')) {
        tableLines.push(lineas[j]);
        j++;
      }
      html.push(renderTabla(tableLines));
      i = j;
      continue;
    }

    if (esItemLista(trimmed)) {
      const ordenada = /^\d+\.\s/.test(trimmed);
      const items = [];
      let j = i;
      while (j < lineas.length) {
        const l = lineas[j];
        if (l.trim() === '') {
          let k = j + 1;
          while (k < lineas.length && lineas[k].trim() === '') k++;
          if (k < lineas.length && indentOf(lineas[k]) > indent) {
            j = k;
            continue;
          }
          break;
        }
        const curIndent = indentOf(l);
        if (curIndent < indent) break;
        if (curIndent === indent && esItemLista(l.trim())) {
          const contenido = l.trim().replace(/^-\s+/, '').replace(/^\d+\.\s+/, '');
          const hijos = [];
          let k = j + 1;
          while (k < lineas.length) {
            if (lineas[k].trim() === '') {
              let p = k + 1;
              while (p < lineas.length && lineas[p].trim() === '') p++;
              if (p < lineas.length && indentOf(lineas[p]) > indent) {
                hijos.push('');
                k = p;
                continue;
              }
              break;
            }
            if (indentOf(lineas[k]) > indent) {
              hijos.push(lineas[k]);
              k++;
              continue;
            }
            break;
          }
          const htmlHijos = hijos.length ? renderBloque(dedent(hijos), resolverImagen) : '';
          items.push(`<li>${inline(contenido)}${htmlHijos}</li>`);
          j = k;
          continue;
        }
        break;
      }
      const etiqueta = ordenada ? 'ol' : 'ul';
      html.push(`<${etiqueta}>${items.join('')}</${etiqueta}>`);
      i = j;
      continue;
    }

    // párrafo: junta líneas seguidas al mismo nivel que no sean otro tipo de bloque
    const partes = [trimmed];
    let j = i + 1;
    while (
      j < lineas.length &&
      lineas[j].trim() !== '' &&
      indentOf(lineas[j]) === indent &&
      !/^#{2,4}\s/.test(lineas[j].trim()) &&
      !esItemLista(lineas[j].trim()) &&
      !lineas[j].trim().startsWith('|') &&
      !/^!\[/.test(lineas[j].trim())
    ) {
      partes.push(lineas[j].trim());
      j++;
    }
    html.push(`<p>${inline(partes.join(' '))}</p>`);
    i = j;
  }
  return html.join('\n');
}

function markdownToHtml(md, resolverImagen) {
  return renderBloque(md.replace(/\r\n/g, '\n').split('\n'), resolverImagen);
}

function parseFicha(raw) {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) return { body: raw, fuentes: [], estado: null };
  const fm = m[1].match(/^fuentes:\s*(\[.*\])\s*$/m);
  let fuentes = [];
  try {
    fuentes = fm ? JSON.parse(fm[1]) : [];
  } catch {
    fuentes = [];
  }
  const estadoMatch = m[1].match(/^estado:\s*(\S+)\s*$/m);
  return { body: m[2], fuentes, estado: estadoMatch ? estadoMatch[1] : null };
}

// --- Fichas del temario ----------------------------------------------------

async function cargarFichas(resolverImagen) {
  const indice = await readJsonIfExists(path.join(ROOT, 'temario', 'indice.json'));
  if (!indice) throw new Error('Falta temario/indice.json');

  let usoEjemplo = false;
  const fichas = [];
  for (const f of indice.fichas) {
    const slug = f.id.slice(f.nucleo.length + 1);
    const realFile = path.join(ROOT, 'temario', f.nucleo, `${slug}.md`);
    const ejemploFile = path.join(EJEMPLO, 'temario', f.nucleo, `${slug}.md`);
    let archivo = null;
    let ejemplo = false;
    if (existsSync(realFile)) archivo = realFile;
    else if (existsSync(ejemploFile)) {
      archivo = ejemploFile;
      ejemplo = true;
      usoEjemplo = true;
    }
    let html = null;
    let fuentes = [];
    let estado = 'pendiente';
    if (archivo) {
      const parsed = parseFicha(await readFile(archivo, 'utf8'));
      html = markdownToHtml(parsed.body, resolverImagen);
      fuentes = parsed.fuentes;
      // El contenido de ejemplo nunca se confunde con "borrador" real: solo
      // se ve en modo borrador, igual que un borrador sin revisar, pero con
      // su propia etiqueta. Sin "estado" declarado en ningún lado, se trata
      // como borrador (más seguro esconderlo que mostrarlo por defecto).
      estado = ejemplo ? 'ejemplo' : parsed.estado || f.estado || 'borrador';
    }
    fichas.push({
      id: f.id,
      titulo: f.titulo,
      nucleo: f.nucleo,
      orden: f.orden,
      moto: f.moto,
      alcance: f.alcance,
      estado,
      ejemplo,
      html,
      fuentes,
    });
  }
  return { fichas, ejemplo: usoEjemplo };
}

// --- Imágenes ---------------------------------------------------------------

async function cargarCatalogoImagenes() {
  const real = (await readJsonIfExists(path.join(ROOT, 'recursos', 'imagenes.json')))?.imagenes ?? [];
  const ejemplo = (await readJsonIfExists(path.join(EJEMPLO, 'imagenes.json')))?.imagenes ?? [];
  const mapa = new Map();
  for (const img of [...real, ...ejemplo]) {
    const base = real.includes(img) ? path.join(ROOT, 'recursos', 'img') : path.join(EJEMPLO, 'img');
    mapa.set(img.id, { ...img, carpetaOrigen: base });
  }
  return mapa;
}

async function main() {
  await rm(DIST, { recursive: true, force: true });
  await mkdir(path.join(DIST, 'data'), { recursive: true });
  await mkdir(path.join(DIST, 'img'), { recursive: true });

  const catalogoImagenes = await cargarCatalogoImagenes();
  const usadas = new Set();

  function resolverImagen(id) {
    const info = catalogoImagenes.get(id);
    if (!info) {
      console.warn(`Aviso: no existe la imagen "${id}" en el catálogo.`);
      return null;
    }
    usadas.add(id);
    const ext = path.extname(info.archivo);
    return `img/${id}${ext}`;
  }

  const { preguntas, ejemplo: bancoEjemplo } = await cargarPreguntas();
  const { orden, ejemplo: ordenEjemplo } = await cargarOrden(bancoEjemplo);
  for (const p of [...preguntas, ...orden]) {
    if (p.imagen?.id) resolverImagen(p.imagen.id);
  }

  const { fichas, ejemplo: fichasEjemplo } = await cargarFichas(resolverImagen);

  const imagenesFinal = {};
  for (const id of usadas) {
    const info = catalogoImagenes.get(id);
    const ext = path.extname(info.archivo);
    await copyFile(path.join(info.carpetaOrigen, info.archivo), path.join(DIST, 'img', `${id}${ext}`));
    imagenesFinal[id] = { archivo: `img/${id}${ext}`, alt: info.alt, tipo: info.tipo, estado: info.estado ?? null };
  }

  const datos = {
    generado: new Date().toISOString(),
    ejemplo: { banco: bancoEjemplo, fichas: fichasEjemplo, orden: ordenEjemplo },
    preguntas,
    orden,
    fichas,
    imagenes: imagenesFinal,
  };

  await writeFile(path.join(DIST, 'data', 'datos.json'), JSON.stringify(datos, null, 2), 'utf8');
  await copyFile(path.join(APP_DIR, 'index.html'), path.join(DIST, 'index.html'));

  console.log(
    `Listo: ${preguntas.length} preguntas (${bancoEjemplo ? 'ejemplo' : 'banco real'}), ` +
      `${orden.length} ejercicios de ordenar (${ordenEjemplo ? 'ejemplo' : `${orden.filter((e) => e.aprobada).length} aprobados`}), ` +
      `${fichas.length} fichas (${fichas.filter((f) => f.estado === 'lista').length} con contenido), ` +
      `${usadas.size} imágenes.`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
