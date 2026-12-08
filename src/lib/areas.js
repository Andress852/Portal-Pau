// Áreas de conocimiento para filtrar grados. Si la fuente oficial da la rama, se usa esa;
// si no, se deduce del nombre del grado con palabras clave (solo sirve para filtrar).
export const AREAS = [
  { id: 'salud', nombre: 'Salud', rama: 'Ciencias de la Salud', emoji: '🩺' },
  { id: 'ciencias', nombre: 'Ciencias', rama: 'Ciencias', emoji: '🔬' },
  { id: 'ingenieria', nombre: 'Ingeniería y Arquitectura', rama: 'Ingeniería y Arquitectura', emoji: '🛠️' },
  { id: 'sociales', nombre: 'Sociales y Jurídicas', rama: 'Ciencias Sociales y Jurídicas', emoji: '⚖️' },
  { id: 'humanidades', nombre: 'Artes y Humanidades', rama: 'Artes y Humanidades', emoji: '🎨' },
];

const CLAVES = [
  ['salud', /medicina|enfermer|fisioterap|odontolog|farmacia|psicolog|nutrici|dietét|logoped|podolog|óptica|optometr|terapia ocupacional|veterinar|biomédic(?!a\b)|ciencias biomédicas|actividad física|deporte|cafyd|salud|radiolog/i],
  ['ingenieria', /ingenier|arquitect|edificación|telecomunicaci|informátic|robótic|software|videojuego|aeroespacial|naval|minas|caminos|telemát|ciberseguridad|inteligencia artificial|ciencia de datos|ciencia e ingeniería de datos|diseño industrial/i],
  ['ciencias', /matemátic|física|química|biolog|bioquím|biotecnolog|geolog|ciencias ambientales|ciencias del mar|estadística|genétic|microbiolog|ciencia y tecnología de los alimentos|nanociencia|bioinformát/i],
  ['humanidades', /historia|filolog|filosof|bellas artes|arte|lengua|literatura|estudios (ingleses|franceses|árabes|hispánicos|clásicos|alemanes|gallegos|catalanes|vascos)|traducción|humanidades|música|musicolog|conservación|diseño|arqueolog|geografía|antropolog|clásic|lenguas modernas/i],
  ['sociales', /.*/],
];

export function areaDe(grado, rama) {
  if (rama) {
    const a = AREAS.find((x) => x.rama === rama);
    if (a) return a.id;
  }
  for (const [id, re] of CLAVES) if (re.test(grado)) return id;
  return 'sociales';
}
