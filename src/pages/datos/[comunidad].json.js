// Datos de cada comunidad en JSON para la calculadora (se generan al construir la web).
import { COMUNIDADES } from '../../data/comunidades.js';
import { datosComunidad } from '../../lib/datos.js';
import { areaDe } from '../../lib/areas.js';

export function getStaticPaths() {
  return COMUNIDADES.map((c) => ({ params: { comunidad: c.id } }));
}

export function GET({ params }) {
  const c = COMUNIDADES.find((x) => x.id === params.comunidad);
  const d = datosComunidad(c.id);
  const cuerpo = {
    comunidad: { id: c.id, nombre: c.nombre, lenguaCooficial: c.lenguaCooficial, reglas: c.reglas ?? {} },
    ponderaciones: d?.ponderaciones ?? null,
    notasCorte: d?.notasCorte ?? null,
    demo: Boolean(d?.demo),
    grados: (d?.grados ?? []).map((g) => ({ id: g.id, grado: g.grado, universidad: g.universidad, centro: g.centro, notaCorteNota: g.notaCorteNota, rama: g.rama, area: areaDe(g.grado, g.rama), notaCorte: g.notaCorte ?? null, ponderaciones: g.ponderaciones ?? {}, ponderacionesOrientativas: g.ponderacionesOrientativas, ponderacionesNota: g.ponderacionesNota })),
  };
  return new Response(JSON.stringify(cuerpo), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
