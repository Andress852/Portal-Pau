# PAU con calma (nombre provisional)

Portal gratuito sobre la PAU: calculadora amable (¿qué nota esperas sacar?, escenarios, qué necesito para entrar, mis opciones),
notas de corte, ponderaciones, exámenes de otros años por comunidad, preguntas frecuentes, Plan B y Bienestar.
No recoge ningún dato personal: todo se calcula en el navegador.

## Uso

```bash
npm install
npm test                 # tests de la lógica de la nota
PAU_DEMO=1 npm run dev   # web en local con datos de EJEMPLO (ficticios)
npm run build            # web estática en dist/
node scripts/comprobar-datos.mjs   # qué comunidades están completas
```

## Datos

- `src/data/comunidades.js`: las 17 comunidades (enlaces oficiales, fechas 2027, reglas especiales).
- `src/data/grados/<comunidad>.json`: grados con nota de corte y ponderaciones. Formato:

```json
{
  "comunidad": "andalucia",
  "ponderaciones": { "curso": "2026-27", "orientativas": true, "fuente": { "url": "…", "texto": "…" }, "revisado": "2026-12-05" },
  "notasCorte": { "anio": 2026, "convocatoria": "ordinaria, cupo general", "fuente": { "url": "…", "texto": "…" }, "revisado": "2026-12-05" },
  "grados": [
    { "id": "enfermeria-us", "grado": "Enfermería", "universidad": "Universidad de Sevilla", "rama": "Ciencias de la Salud",
      "notaCorte": 11.94, "ponderaciones": { "Biología": 0.2, "Química": 0.2 } }
  ]
}
```

Los nombres de materias deben coincidir con `src/data/asignaturas.js`. Si una comunidad no ha publicado las ponderaciones
del curso nuevo, se cargan las del anterior con `"orientativas": true`.

## Publicación

`publicar.yml` despliega en Cloudflare Pages **solo cuando las 17 comunidades están completas**
(`comprobar-datos.mjs --estricto`). Necesita los secretos `CLOUDFLARE_API_TOKEN` y `CLOUDFLARE_ACCOUNT_ID`.
`vigilar-fuentes.yml` revisa cada lunes las fuentes oficiales y abre un issue si cambian o fallan.

## Antes de publicar

- Nombre y dominio definitivos (`src/config.js`, `astro.config.mjs`).
- Correo de contacto y responsable reales en `src/config.js` (aviso legal, LSSI).
- Confirmar en fuente oficial las fechas marcadas "prensa".
- Probar con 5 estudiantes de 2.º.
