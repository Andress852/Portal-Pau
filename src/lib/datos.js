// Carga los datos de grados de cada comunidad (src/data/grados/<comunidad>.json).
// Con PAU_DEMO=1 se añade un conjunto de ejemplo ficticio para probar la web en local.
import { COMUNIDADES } from '../data/comunidades.js';

const archivos = import.meta.glob('../data/grados/*.json', { eager: true, import: 'default' });
const DEMO = import.meta.env.PAU_DEMO === '1' || process.env.PAU_DEMO === '1';

export function datosComunidad(id) {
  let d = archivos[`../data/grados/${id}.json`];
  if (!d && DEMO) {
    const demo = archivos['../data/grados/_demo.json'];
    if (demo) d = { ...demo, comunidad: id, demo: true };
  }
  return d ?? null;
}

export function slug(texto) {
  return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 90);
}

/** Lista plana de grados con la información que necesitan las páginas. */
export function todosLosGrados() {
  const salida = [];
  for (const c of COMUNIDADES) {
    const d = datosComunidad(c.id);
    if (!d) continue;
    for (const g of d.grados) {
      salida.push({ ...g, comunidad: c, datos: d, slug: g.id ?? slug(`${g.grado}-${g.universidad}`) });
    }
  }
  return salida;
}

/** Cobertura de datos por comunidad, para saber si la web está lista para publicarse. */
export function cobertura() {
  return COMUNIDADES.map((c) => {
    const d = archivos[`../data/grados/${c.id}.json`];
    const grados = d?.grados ?? [];
    return {
      id: c.id,
      nombre: c.nombre,
      grados: grados.length,
      conNotaCorte: grados.filter((g) => typeof g.notaCorte === 'number').length,
      conPonderaciones: grados.filter((g) => g.ponderaciones && Object.keys(g.ponderaciones).length).length,
      examenes: Boolean(c.enlaces.examenes),
      fechas: c.fechas2027.estado,
    };
  });
}
