// Descarga cada fuente oficial, calcula su huella y avisa si ha cambiado desde la última vez.
// También detecta enlaces rotos. Escribe el resumen en cambios.md (lo usa GitHub Actions).
// Uso: node scripts/vigilar-fuentes.mjs [--descargar carpeta]
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { COMUNIDADES } from '../src/data/comunidades.js';

const huellasRuta = new URL('../src/data/huellas-fuentes.json', import.meta.url);
const previas = existsSync(huellasRuta) ? JSON.parse(readFileSync(huellasRuta, 'utf8')) : {};
const idx = process.argv.indexOf('--descargar');
const carpeta = idx > 0 ? process.argv[idx + 1] : null;
if (carpeta) mkdirSync(carpeta, { recursive: true });

const urls = new Map();
const anadir = (e, donde) => { if (e?.url) urls.set(e.url, donde); };
for (const c of COMUNIDADES) {
  for (const [k, v] of Object.entries(c.enlaces)) (Array.isArray(v) ? v : [v]).forEach((e) => anadir(e, `${c.nombre} · ${k}`));
  anadir(c.fechas2027.fuente, `${c.nombre} · fechas`);
  const datos = new URL(`../src/data/grados/${c.id}.json`, import.meta.url);
  if (existsSync(datos)) {
    const d = JSON.parse(readFileSync(datos, 'utf8'));
    anadir(d.ponderaciones?.fuente, `${c.nombre} · ponderaciones (datos)`);
    anadir(d.notasCorte?.fuente, `${c.nombre} · notas de corte (datos)`);
    (d.fuentesExtra ?? []).forEach((e) => anadir(e, `${c.nombre} · ${e.texto}`));
  }
}

const nuevas = {};
const cambios = [];
const rotos = [];
let n = 0;
for (const [url, donde] of urls) {
  try {
    const r = await fetch(url, { redirect: 'follow', headers: { 'User-Agent': 'Mozilla/5.0 (compatible; vigilante-fuentes-pau)' }, signal: AbortSignal.timeout(45000) });
    if (!r.ok) { rotos.push(`- ${donde}: HTTP ${r.status} · ${url}`); nuevas[url] = previas[url]; continue; }
    const buf = Buffer.from(await r.arrayBuffer());
    // En HTML se quitan scripts y fechas para no avisar por cambios sin importancia.
    const tipo = r.headers.get('content-type') ?? '';
    const contenido = tipo.includes('html') ? buf.toString('utf8').replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ') : buf;
    const h = createHash('sha256').update(contenido).digest('hex');
    nuevas[url] = h;
    if (previas[url] && previas[url] !== h) cambios.push(`- ${donde}: ${url}`);
    if (carpeta) writeFileSync(`${carpeta}/${String(++n).padStart(3, '0')}-${url.split('/').pop().split('?')[0].slice(0, 80) || 'index.html'}`, buf);
  } catch (e) {
    rotos.push(`- ${donde}: ${e.message} · ${url}`);
    nuevas[url] = previas[url];
  }
}
writeFileSync(huellasRuta, JSON.stringify(nuevas, null, 2) + '\n');
let md = '';
if (cambios.length) md += `## Fuentes que han cambiado\n\nRevisa si hay que actualizar datos:\n\n${cambios.join('\n')}\n\n`;
if (rotos.length) md += `## Enlaces que fallan\n\n${rotos.join('\n')}\n`;
writeFileSync('cambios.md', md);
console.log(md || 'Sin cambios.');
