// Descarga páginas y PDF oficiales de la Universidad de Extremadura con un navegador real
// (unex.es rechaza las descargas automáticas simples). Uso: node unex.mjs <carpeta_salida>
import { chromium } from 'playwright';
import { writeFileSync } from 'node:fs';
const out = process.argv[2] || 'salida';
const PAGINAS = [
  'https://alumnado.unex.es/preinscripcion/',
  'https://alumnado.unex.es/pau/pau/',
  'https://alumnado.unex.es/',
];
const PDFS = [
  'https://alumnado.unex.es/wp-content/uploads/sites/51/2026/05/Cert_CG5_2026_10_1_tabla_ponde_2026-27-28_Tc.report.pdf',
  'https://alumnado.unex.es/wp-content/uploads/sites/51/2026/07/R1_NotasCorte_2026-27.pdf',
];
const browser = await chromium.launch();
const ctx = await browser.newContext({ locale: 'es-ES', userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36' });
const page = await ctx.newPage();
const enlaces = new Set();
let i = 0;
for (const u of PAGINAS) {
  i++;
  try {
    const r = await page.goto(u, { waitUntil: 'networkidle', timeout: 60000 });
    writeFileSync(`${out}/p${i}.html`, await page.content());
    console.log('PAGINA', r?.status(), u);
    for (const h of await page.$$eval('a', as => as.map(a => a.href + ' | ' + a.textContent.trim().replace(/\s+/g, ' ')))) {
      if (/\.pdf|corte|pondera|calendario|examen/i.test(h)) enlaces.add(h);
    }
  } catch (e) { console.log('ERROR', u, e.message); }
}
writeFileSync(`${out}/enlaces.txt`, [...enlaces].join('\n'));
// PDF: los de la lista y los de notas de corte / ponderaciones que aparezcan enlazados
const extra = [...enlaces].map(l => l.split(' | ')[0]).filter(u => /\.pdf/i.test(u) && /corte|pondera|calendario/i.test(u));
let j = 0;
for (const u of [...new Set([...PDFS, ...extra])]) {
  j++;
  try {
    const r = await ctx.request.get(u, { timeout: 60000 });
    const b = await r.body();
    writeFileSync(`${out}/d${String(j).padStart(2, '0')}.pdf`, b);
    console.log('PDF', `d${String(j).padStart(2, '0')}`, r.status(), b.length, u);
  } catch (e) { console.log('ERROR', u, e.message); }
}
await browser.close();
