// Cálculos de la nota de acceso y de admisión a la universidad (PAU).
// Funciones puras: no guardan nada y se usan igual en el navegador y en los tests.
//
// Reglas generales (Real Decreto 534/2024):
//  - Fase de acceso: media de los exámenes obligatorios. Hay que sacar 4 o más.
//  - Nota de acceso (CAU) = 0,6 · media de Bachillerato + 0,4 · fase de acceso. Hay que sacar 5 o más.
//  - Nota de admisión = CAU + a·M1 + b·M2, con las dos materias aprobadas (5 o más)
//    que más suban para ese grado; a y b valen 0,1 o 0,2. Máximo 14.

export const redondear = (x, decimales = 3) => {
  const f = 10 ** decimales;
  return Math.round((x + Number.EPSILON) * f) / f;
};

const limitar = (x, min = 0, max = 10) => Math.min(max, Math.max(min, x));

export function media(notas) {
  const validas = notas.filter((n) => typeof n === 'number' && !Number.isNaN(n));
  if (validas.length === 0) return null;
  return validas.reduce((a, b) => a + b, 0) / validas.length;
}

/**
 * Nota de acceso.
 * @param {number} bachillerato media de Bachillerato (0–10)
 * @param {number[]} examenesAcceso notas de los exámenes obligatorios
 */
export function notaAcceso(bachillerato, examenesAcceso) {
  const faseAcceso = media(examenesAcceso);
  if (faseAcceso === null || typeof bachillerato !== 'number') return null;
  const cau = 0.6 * bachillerato + 0.4 * faseAcceso;
  return {
    faseAcceso: redondear(faseAcceso),
    cau: redondear(cau),
    apruebaFase: faseAcceso >= 4,
    apruebaCau: faseAcceso >= 4 && cau >= 5,
  };
}

/**
 * Elige las dos materias que más suben para un grado.
 * @param {{asignatura: string, nota: number}[]} materias notas de las materias que cuentan
 *        (las de la fase de admisión y la troncal de modalidad de la fase de acceso)
 * @param {Record<string, number>} ponderaciones asignatura → 0,1 o 0,2
 * @param {{grupos?: string[][]}} reglas grupos de materias de los que solo cuenta la mejor
 */
export function mejoresDos(materias, ponderaciones, reglas = {}) {
  const candidatas = [];
  const vistas = new Set();
  for (const m of materias) {
    if (!m || typeof m.nota !== 'number' || m.nota < 5) continue;
    const peso = ponderaciones?.[m.asignatura];
    if (!peso) continue;
    if (vistas.has(m.asignatura)) continue; // una materia cuenta una sola vez (la mejor nota se pasa antes)
    vistas.add(m.asignatura);
    candidatas.push({ asignatura: m.asignatura, nota: m.nota, peso, puntos: m.nota * peso });
  }
  candidatas.sort((a, b) => b.puntos - a.puntos);
  const grupos = reglas.grupos ?? [];
  const elegidas = [];
  for (const c of candidatas) {
    if (elegidas.length === 2) break;
    const grupo = grupos.find((g) => g.includes(c.asignatura));
    if (grupo && elegidas.some((e) => grupo.includes(e.asignatura))) continue;
    elegidas.push(c);
  }
  return elegidas.map((e) => ({ ...e, puntos: redondear(e.puntos) }));
}

/** Nota de admisión para un grado concreto. */
export function notaAdmision(cau, materias, ponderaciones, reglas = {}) {
  if (typeof cau !== 'number') return null;
  const elegidas = mejoresDos(materias, ponderaciones, reglas);
  const extra = elegidas.reduce((a, e) => a + e.puntos, 0);
  return { nota: redondear(cau + extra), extra: redondear(extra), elegidas };
}

/**
 * Tres escenarios: "si sale regular" (−1 en cada examen), "como esperas" y "muy bien" (+1).
 * La media de Bachillerato no cambia, solo los exámenes.
 */
export function escenarios({ bachillerato, examenesAcceso, materias = [], ponderaciones = null, reglas = {} }, delta = 1) {
  const mover = (d) => {
    const acceso = examenesAcceso.map((n) => limitar(n + d));
    const mats = materias.map((m) => ({ ...m, nota: limitar(m.nota + d) }));
    const a = notaAcceso(bachillerato, acceso);
    if (!a) return null;
    const adm = ponderaciones ? notaAdmision(a.cau, mats, ponderaciones, reglas) : null;
    return { ...a, admision: adm };
  };
  return { regular: mover(-delta), esperas: mover(0), muyBien: mover(delta) };
}

/**
 * Cálculo inverso: qué hace falta para llegar a una nota de corte.
 * Devuelve, para varias notas de fase de acceso, la nota mínima que hay que sacar en las
 * dos materias que más ponderan (la misma en las dos) y en una sola materia.
 */
export function queNecesito({ bachillerato, notaCorte, ponderaciones, reglas = {}, notasFase = [5, 6, 7, 8, 9] }) {
  const pesos = Object.entries(ponderaciones ?? {})
    .map(([asignatura, peso]) => ({ asignatura, peso }))
    .sort((a, b) => b.peso - a.peso);
  // Las dos mejores ponderaciones compatibles con las reglas.
  const top = [];
  for (const p of pesos) {
    if (top.length === 2) break;
    const grupo = (reglas.grupos ?? []).find((g) => g.includes(p.asignatura));
    if (grupo && top.some((t) => grupo.includes(t.asignatura))) continue;
    top.push(p);
  }
  const maxExtra = top.reduce((a, t) => a + t.peso * 10, 0);

  const filas = notasFase.map((fase) => {
    const cau = 0.6 * bachillerato + 0.4 * fase;
    const falta = notaCorte - cau;
    const fila = { fase, cau: redondear(cau, 2), falta: redondear(Math.max(0, falta), 2) };
    if (cau < 5) return { ...fila, estado: 'acceso' };
    if (falta <= 0) return { ...fila, estado: 'llega' };
    if (falta > maxExtra + 1e-9) return { ...fila, estado: 'lejos' };
    // Con una sola materia (la que más pondera)
    let una = null;
    if (top[0]) {
      const n = Math.max(5, falta / top[0].peso);
      if (n <= 10 + 1e-9) una = { asignatura: top[0].asignatura, nota: redondearArriba(n) };
    }
    // Con dos materias, misma nota en las dos
    let dos = null;
    if (top.length === 2) {
      const n = Math.max(5, falta / (top[0].peso + top[1].peso));
      if (n <= 10 + 1e-9) dos = { asignaturas: [top[0].asignatura, top[1].asignatura], nota: redondearArriba(n) };
    }
    return { ...fila, estado: 'posible', una, dos };
  });
  return { top, maxExtra: redondear(maxExtra, 2), filas, maximo: redondear(0.6 * bachillerato + 4 + maxExtra, 2) };
}

/** Las notas de examen van en múltiplos de 0,1: se redondea hacia arriba para no quedarse corto. */
export function redondearArriba(x) {
  return Math.ceil(redondear(x, 6) * 10) / 10;
}

/** Margen frente a una nota de corte, en palabras tranquilas (sin semáforo). */
export function margen(nota, notaCorte) {
  if (typeof nota !== 'number' || typeof notaCorte !== 'number') return null;
  const d = redondear(nota - notaCorte, 2);
  if (d >= 0.5) return { tipo: 'holgado', diferencia: d };
  if (d >= -0.3) return { tipo: 'justo', diferencia: d };
  return { tipo: 'depende', diferencia: d };
}

export const formato = (x, dec = 2) =>
  typeof x === 'number' ? x.toLocaleString('es-ES', { minimumFractionDigits: dec, maximumFractionDigits: dec }) : '—';
