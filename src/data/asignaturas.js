// Materias de 2.º de Bachillerato (LOMLOE) que se examinan en la PAU.
// Los nombres son los oficiales; los datos de ponderaciones usan exactamente estos nombres.

export const MATERIAS_COMUNES = [
  'Lengua Castellana y Literatura II',
  'Lengua Extranjera II',
  'Historia de España',
  'Historia de la Filosofía',
];

// Materias troncales de modalidad (una va a la fase de acceso; también pueden ponderar).
export const TRONCALES = [
  'Matemáticas II',
  'Matemáticas Aplicadas a las Ciencias Sociales II',
  'Latín II',
  'Ciencias Generales',
  'Fundamentos Artísticos',
];

// Materias específicas de modalidad (fase de admisión).
export const ESPECIFICAS = [
  'Biología',
  'Química',
  'Física',
  'Geología y Ciencias Ambientales',
  'Dibujo Técnico II',
  'Tecnología e Ingeniería II',
  'Griego II',
  'Historia del Arte',
  'Geografía',
  'Empresa y Diseño de Modelos de Negocio',
  'Literatura Dramática',
  'Dibujo Artístico II',
  'Dibujo Técnico Aplicado a las Artes Plásticas y al Diseño II',
  'Diseño',
  'Técnicas de Expresión Gráfico-Plástica',
  'Artes Escénicas II',
  'Análisis Musical II',
  'Coro y Técnica Vocal II',
  'Cultura Audiovisual',
  'Historia de la Música y de la Danza',
  'Movimientos Culturales y Artísticos',
  'Segunda Lengua Extranjera II',
  'Literatura Castellana', // solo Cataluña
  'Literatura Catalana', // solo Cataluña
];

export const MATERIAS_ADMISION = [...TRONCALES, ...ESPECIFICAS];

// Nombres cortos para las tablas.
export const CORTO = {
  'Matemáticas Aplicadas a las Ciencias Sociales II': 'Mat. CCSS II',
  'Matemáticas II': 'Mat. II',
  'Empresa y Diseño de Modelos de Negocio': 'Empresa',
  'Geología y Ciencias Ambientales': 'Geología',
  'Tecnología e Ingeniería II': 'Tecnología II',
  'Dibujo Técnico Aplicado a las Artes Plásticas y al Diseño II': 'Dibujo Téc. Artes II',
  'Técnicas de Expresión Gráfico-Plástica': 'Téc. Gráfico-Plástica',
  'Historia de la Música y de la Danza': 'Hª Música y Danza',
};

export const corto = (m) => CORTO[m] ?? m;
