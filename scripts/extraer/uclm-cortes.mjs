// Notas de corte de la UCLM: la universidad las publica en un informe público de Power BI
// (enlace "Notas de corte" en uclm.es/perfiles/preuniversitario/acceso/preinscripcion/ponderacionesynotascorte).
// Este script pide al informe público los mismos datos que pide el visor web y los guarda en JSON.
// Uso: node uclm-cortes.mjs <carpeta_salida>
import { writeFileSync } from 'node:fs';
const out = process.argv[2] || 'salida';
const KEY = '4fd34f85-ccfc-4ef0-9e3b-54281b86a8de', TENANT = 'c42cbae6-61f4-498c-9107-6a8cf5f01e56';
const H = { 'X-PowerBI-ResourceKey': KEY, 'Content-Type': 'application/json;charset=UTF-8', 'User-Agent': 'Mozilla/5.0' };
let api = null;
try {
  const cl = await (await fetch(`https://api.powerbi.com/public/routing/cluster/${TENANT}`, { headers: H })).json();
  api = cl.FixedClusterUri.replace('-redirect', '-api').replace(/\/$/, ''); console.log('cluster', api);
} catch (e) { console.log('routing falla:', e.message); }
const candidatos = [api, ...['west-europe', 'north-europe'].flatMap(r => 'abcdefghijklmnopq'.split('').map(l => `https://wabi-${r}-${l}-primary-api.analysis.windows.net`))].filter(Boolean);
for (const c of candidatos) {
  try {
    const r = await fetch(`${c}/public/reports/${KEY}/modelsAndExploration?preferReadOnlySession=true`, { headers: H });
    console.log(c, r.status);
    if (r.ok) { api = c; break; }
  } catch (e) { console.log(c, 'error', e.message); }
}
const me = await (await fetch(`${api}/public/reports/${KEY}/modelsAndExploration?preferReadOnlySession=true`, { headers: H })).json();
writeFileSync(`${out}/modelo.json`, JSON.stringify(me, null, 1));
const modelId = me.models[0].id, dsId = me.models[0].dbName, repId = me.exploration.report.objectId;
let n = 0;
for (const sec of me.exploration.sections) {
  for (const vc of sec.visualContainers) {
    const cfg = JSON.parse(vc.config);
    const q = cfg.singleVisual?.prototypeQuery; if (!q) continue;
    const proj = q.Select.map((_, i) => i);
    const body = { version: '1.0.0', queries: [{ Query: { Commands: [{ SemanticQueryDataShapeCommand: { Query: q, Binding: { Primary: { Groupings: [{ Projections: proj }] }, DataReduction: { DataVolume: 6, Primary: { Window: { Count: 30000 } } }, Version: 1 }, ExecutionMetricsKind: 1 } }] }, QueryId: '', ApplicationContext: { DatasetId: dsId, Sources: [{ ReportId: repId, VisualId: cfg.name }] } }], cancelQueries: [], modelId };
    const r = await fetch(`${api}/public/reports/querydata?synchronous=true`, { method: 'POST', headers: H, body: JSON.stringify(body) });
    n++; const txt = await r.text();
    writeFileSync(`${out}/visual${String(n).padStart(2, '0')}.json`, JSON.stringify({ seccion: sec.displayName, visual: cfg.singleVisual.visualType, select: q.Select.map(s => s.Name), status: r.status, data: JSON.parse(txt || 'null') }, null, 1));
    console.log(n, sec.displayName, cfg.singleVisual.visualType, r.status, txt.length);
  }
}
