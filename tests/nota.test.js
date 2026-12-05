import { test } from 'node:test';
import assert from 'node:assert/strict';
import { notaAcceso, notaAdmision, escenarios, queNecesito, mejoresDos, margen, redondearArriba } from '../src/lib/nota.js';

test('nota de acceso: 60 % bachillerato + 40 % fase de acceso', () => {
  const r = notaAcceso(8, [7, 6, 8, 7]);
  assert.equal(r.faseAcceso, 7);
  assert.equal(r.cau, 7.6);
  assert.equal(r.apruebaCau, true);
});

test('fase de acceso por debajo de 4 no da acceso aunque la CAU pase de 5', () => {
  const r = notaAcceso(9, [3, 4, 3, 4]);
  assert.equal(r.apruebaFase, false);
  assert.equal(r.apruebaCau, false);
});

test('admisión: suma las dos materias que más suben, solo aprobadas', () => {
  const pond = { Biología: 0.2, Química: 0.2, Física: 0.1 };
  const r = notaAdmision(8, [
    { asignatura: 'Biología', nota: 9 },
    { asignatura: 'Química', nota: 4.9 },
    { asignatura: 'Física', nota: 10 },
  ], pond);
  // Biología 9·0,2 = 1,8 ; Física 10·0,1 = 1 ; Química suspensa no cuenta
  assert.equal(r.nota, 10.8);
  assert.deepEqual(r.elegidas.map((e) => e.asignatura), ['Biología', 'Física']);
});

test('máximo 14', () => {
  const r = notaAdmision(10, [{ asignatura: 'A', nota: 10 }, { asignatura: 'B', nota: 10 }, { asignatura: 'C', nota: 10 }], { A: 0.2, B: 0.2, C: 0.2 });
  assert.equal(r.nota, 14);
});

test('grupo excluyente (Andalucía 2027-28: solo la mejor de las dos matemáticas)', () => {
  const pond = { 'Matemáticas II': 0.2, 'Matemáticas Aplicadas a las Ciencias Sociales II': 0.2, Geografía: 0.1 };
  const r = mejoresDos([
    { asignatura: 'Matemáticas II', nota: 8 },
    { asignatura: 'Matemáticas Aplicadas a las Ciencias Sociales II', nota: 9 },
    { asignatura: 'Geografía', nota: 7 },
  ], pond, { grupos: [['Matemáticas II', 'Matemáticas Aplicadas a las Ciencias Sociales II']] });
  assert.deepEqual(r.map((e) => e.asignatura), ['Matemáticas Aplicadas a las Ciencias Sociales II', 'Geografía']);
});

test('escenarios mueven los exámenes ±1 sin salir de 0–10', () => {
  const e = escenarios({ bachillerato: 8, examenesAcceso: [9.5, 7, 7, 7] });
  assert.equal(e.muyBien.faseAcceso, 8.5);
  assert.equal(e.regular.faseAcceso, 6.625);
});

test('cálculo inverso', () => {
  const r = queNecesito({ bachillerato: 8, notaCorte: 11, ponderaciones: { Biología: 0.2, Química: 0.2 }, notasFase: [7, 10] });
  const f7 = r.filas[0];
  assert.equal(f7.cau, 7.6);
  assert.equal(f7.estado, 'posible');
  assert.equal(f7.dos.nota, 8.5); // 3,4 / 0,4
  assert.equal(f7.una, null); // 3,4/0,2 = 17 > 10
  assert.equal(r.maximo, 12.8);
});

test('cálculo inverso: si ya llega con la CAU', () => {
  const r = queNecesito({ bachillerato: 9, notaCorte: 5, ponderaciones: { Biología: 0.2 }, notasFase: [6] });
  assert.equal(r.filas[0].estado, 'llega');
});

test('cálculo inverso: lejos', () => {
  const r = queNecesito({ bachillerato: 6, notaCorte: 13.5, ponderaciones: { Biología: 0.1 }, notasFase: [6] });
  assert.equal(r.filas[0].estado, 'lejos');
});

test('redondeo hacia arriba a décimas', () => {
  assert.equal(redondearArriba(6.01), 6.1);
  assert.equal(redondearArriba(8.5), 8.5);
});

test('margen', () => {
  assert.equal(margen(12, 11).tipo, 'holgado');
  assert.equal(margen(10.9, 11).tipo, 'justo');
  assert.equal(margen(10, 11).tipo, 'depende');
});
