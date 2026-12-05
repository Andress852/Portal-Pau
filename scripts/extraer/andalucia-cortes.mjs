// Notas de corte de Andalucía (Distrito Único Andaluz): descarga el CSV oficial de la Junta.
import { writeFileSync } from 'node:fs';
const salida = process.argv[2];
const base = 'https://www.juntadeandalucia.es/economiaconocimientoempresasyuniversidad/sguit/';
for (const anio of ['2026', '2025', '2024']) {
  const r = await fetch(base + 'g_not_cor_anteriores_csv.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'User-Agent': 'Mozilla/5.0', Referer: base + '?q=grados&d=g_not_cor_anteriores_top.php' },
    body: new URLSearchParams({ univpet: '', titulpet: '', anio, familia: '' }),
  });
  const buf = Buffer.from(await r.arrayBuffer());
  writeFileSync(`${salida}/andalucia-cortes-${anio}.csv`, buf);
  console.log(anio, r.status, r.headers.get('content-type'), buf.length);
}
