// Comprueba los datos de grados y dice si la web está lista para publicarse.
// Uso: node scripts/comprobar-datos.mjs            → informe
//      node scripts/comprobar-datos.mjs --estricto → falla si falta alguna comunidad
//                                                   (la web solo se publica con las 17 completas)
import { readFileSync, existsSync } from 'node:fs';
import { COMUNIDADES } from '../src/data/comunidades.js';
import { MATERIAS_ADMISION, MATERIAS_COMUNES } from '../src/data/asignaturas.js';

const estricto = process.argv.includes('--estricto');
const errores = [];
const filas = [];

for (const c of COMUNIDADES) {
  const ruta = new URL(`../src/data/grados/${c.id}.json`, import.meta.url);
  const fila = { comunidad: c.nombre, grados: 0, corte: 0, pond: 0, examenes: c.enlaces.examenes ? 'sí' : 'no', fechas: c.fechas2027.estado, listo: false };
  if (existsSync(ruta)) {
    const d = JSON.parse(readFileSync(ruta, 'utf8'));
    for (const k of ['ponderaciones', 'notasCorte']) {
      if (!d[k]?.fuente?.url || !d[k]?.revisado) errores.push(`${c.id}: falta la fuente o la fecha de ${k}`);
    }
    const ids = new Set();
    for (const g of d.grados ?? []) {
      if (!g.id || ids.has(g.id)) errores.push(`${c.id}: id vacío o repetido (${g.id})`);
      ids.add(g.id);
      if (g.notaCorte != null && (typeof g.notaCorte !== 'number' || g.notaCorte < 5 || g.notaCorte > 14)) errores.push(`${c.id}/${g.id}: nota de corte rara (${g.notaCorte})`);
      for (const [m, p] of Object.entries(g.ponderaciones ?? {})) {
        if (!MATERIAS_ADMISION.includes(m) && !MATERIAS_COMUNES.includes(m) && m !== c.lenguaCooficial) errores.push(`${c.id}/${g.id}: materia desconocida "${m}"`);
        if (p !== 0.1 && p !== 0.2) errores.push(`${c.id}/${g.id}: ponderación rara ${m}=${p}`);
      }
    }
    fila.grados = d.grados.length;
    fila.corte = d.grados.filter((g) => 'notaCorte' in g).length;
    fila.pond = d.grados.filter((g) => g.ponderaciones).length;
  }
  fila.listo = fila.grados > 0 && fila.corte === fila.grados && fila.pond === fila.grados && fila.examenes === 'sí';
  filas.push(fila);
}

console.table(filas);
const listas = filas.filter((f) => f.listo).length;
console.log(`Comunidades completas: ${listas}/17`);
if (errores.length) { console.log('\nErrores:'); errores.forEach((e) => console.log(' - ' + e)); }
if (errores.length || (estricto && listas < 17)) {
  if (estricto && listas < 17) console.log('\nTodavía no se puede publicar: faltan comunidades (decisión: solo se lanza con las 17).');
  process.exit(1);
}
