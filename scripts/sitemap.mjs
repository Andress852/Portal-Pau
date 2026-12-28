// Genera dist/sitemap.xml con todas las páginas HTML de la web (se ejecuta después de `astro build`).
import { readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { SITIO } from '../src/config.js';

const DIST = 'dist';
const hoy = new Date().toISOString().slice(0, 10);
const urls = [];

function recorrer(dir) {
  for (const nombre of readdirSync(dir)) {
    const ruta = join(dir, nombre);
    if (statSync(ruta).isDirectory()) recorrer(ruta);
    else if (nombre === 'index.html') {
      const rel = relative(DIST, dir).split(sep).join('/');
      urls.push(rel ? `/${rel}/` : '/');
    }
  }
}
recorrer(DIST);

// Más prioridad a las páginas principales.
function prioridad(u) {
  if (u === '/') return '1.0';
  if (/^\/(calculadora|comunidades|como-funciona|preguntas-frecuentes|examenes|calendario)\/$/.test(u)) return '0.9';
  if (/^\/comunidades\/[^/]+\/(calculadora\/|notas-de-corte\/)?$/.test(u)) return '0.8';
  if (u.includes('/grados/')) return '0.6';
  return '0.5';
}

const escapar = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
urls.sort();
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${escapar(new URL(encodeURI(u), SITIO.url).href)}</loc><lastmod>${hoy}</lastmod><priority>${prioridad(u)}</priority></url>`).join('\n')}
</urlset>
`;
writeFileSync(join(DIST, 'sitemap.xml'), xml);
console.log(`sitemap.xml: ${urls.length} páginas`);
