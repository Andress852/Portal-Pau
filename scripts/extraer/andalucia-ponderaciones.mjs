// Ponderaciones de Andalucía (Distrito Único Andaluz) para la PAU de 2027, grado a grado.
import { writeFileSync, mkdirSync } from 'node:fs';
const salida = process.argv[2];
mkdirSync(`${salida}/and-pond`, { recursive: true });
const base = 'https://www.juntadeandalucia.es/economiaconocimientoempresasyuniversidad/sguit/';
const dec = (b) => new TextDecoder('latin1').decode(b);
const top = dec(await (await fetch(base + '?q=grados&d=g_b_parametros_prox_top.php', { headers: { 'User-Agent': 'Mozilla/5.0' } })).arrayBuffer());
writeFileSync(`${salida}/and-pond/top.html`, top);
const sel = top.split('name="titulpet"')[1].split('</select>')[0];
const ids = [...new Set([...sel.matchAll(/value="(\d+)"/g)].map((m) => m[1]))];
console.log('titulaciones', ids.length);
for (const anio of ['2027']) {
  for (const id of ids) {
    const r = await fetch(base + 'g_b_parametros_prox.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': 'Mozilla/5.0', 'X-Requested-With': 'XMLHttpRequest', Referer: base + '?q=grados&d=g_b_parametros_prox_top.php' },
      body: new URLSearchParams({ titulpet: id, asigpet: '', anio }),
    });
    writeFileSync(`${salida}/and-pond/${anio}-${id}.html`, Buffer.from(await r.arrayBuffer()));
    await new Promise((res) => setTimeout(res, 300));
  }
}
console.log('hecho');
