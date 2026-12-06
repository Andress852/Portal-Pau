// Datos generales de las 17 comunidades autónomas.
// Cada enlace y cada fecha lleva su fuente y el día en que se revisó.
// estado: 'oficial' (fuente oficial revisada), 'prensa' (publicado en prensa, falta confirmar
// en la fuente oficial) o 'pendiente' (todavía no publicado).
//
// lenguaCooficial: en estas comunidades la fase de acceso tiene un examen más (5 en vez de 4).

export const COMUNIDADES = [
  {
    id: 'andalucia',
    nombre: 'Andalucía',
    distrito: 'Distrito Único Andaluz (10 universidades públicas)',
    lenguaCooficial: null,
    enlaces: {
      pau: { url: 'https://www.juntadeandalucia.es/economiaconocimientoempresasyuniversidad/sguit/?q=grados&d=g_b_procedimiento_acceso.php', texto: 'Prueba de Acceso a la Universidad (Distrito Único Andaluz)' },
      examenes: { url: 'https://www.juntadeandalucia.es/economiaconocimientoempresasyuniversidad/sguit/?q=grados&d=g_b_examenes_anteriores.php', texto: 'Orientaciones y exámenes de cursos anteriores (Distrito Único Andaluz)' },
      ponderaciones: { url: 'https://www.juntadeandalucia.es/economiaconocimientoempresasyuniversidad/sguit/?q=grados&d=g_b_parametros_prox_top.php', texto: 'Parámetros de ponderación PAU 2027 (Distrito Único Andaluz)' },
      notasCorte: { url: 'https://www.juntadeandalucia.es/economiaconocimientoempresasyuniversidad/sguit/?q=grados&d=g_not_cor_anteriores_top.php', texto: 'Notas de corte de años anteriores (Distrito Único Andaluz)' },
    },
    fechas2027: { ordinaria: '1 al 3 de junio', extraordinaria: '29 de junio al 1 de julio', estado: 'oficial', fuente: { url: 'https://www.juntadeandalucia.es/economiaconocimientoempresasyuniversidad/sguit/?q=grados&d=g_b_calendario.php', texto: 'Calendario de la PAU, Distrito Único Andaluz' } },
    reglas: { grupos: [['Matemáticas II', 'Matemáticas Aplicadas a las Ciencias Sociales II']], nota: 'Desde la admisión de 2027-28, Matemáticas II y Matemáticas Aplicadas a las CCSS II no pueden ponderar las dos a la vez: cuenta solo la mejor.' },
    revisado: '2026-12-05',
  },
  {
    id: 'aragon', nombre: 'Aragón', distrito: 'Universidad de Zaragoza', lenguaCooficial: null,
    enlaces: {
      pau: { url: 'https://academico.unizar.es/acceso-admision-grado/pau/pau', texto: 'PAU en Aragón (Universidad de Zaragoza)' },
      examenes: { url: 'https://academico.unizar.es/acceso-admision-grado/pau/exame', texto: 'Modelos orientativos y exámenes anteriores (Universidad de Zaragoza)' },
      ponderaciones: { url: 'https://academico.unizar.es/sites/academico/files/archivos/acceso/norma/anexo1ponder2627.pdf', texto: 'Parámetros de ponderación 2026-27 y siguientes (Universidad de Zaragoza)' },
      notasCorte: { url: 'https://academico.unizar.es/sites/academico/files/archivos/acceso/admisgrado/corte/grados2627s.pdf', texto: 'Notas mínimas de ingreso 2026-27 (Universidad de Zaragoza)' },
    },
    fechas2027: { ordinaria: '1 al 3 de junio', extraordinaria: '29 de junio al 1 de julio', estado: 'oficial', fuente: { url: 'https://academico.unizar.es/sites/academico/files/archivos/acceso/accescomis/reuni/20260513fecha.pdf', texto: 'Acuerdo de 13 de mayo de 2026 de la Comisión Organizadora de la PAU de Aragón' } },
    revisado: '2026-12-05',
  },
  {
    id: 'asturias', nombre: 'Asturias', distrito: 'Universidad de Oviedo', lenguaCooficial: null,
    enlaces: {
      pau: { url: 'https://www.uniovi.es/estudia/grados/sobrelosgrados/pau', texto: 'Prueba de Acceso a la Universidad (Universidad de Oviedo)' },
      examenes: { url: 'https://www.uniovi.es/estudia/grados/sobrelosgrados/ebau/examenes', texto: 'Exámenes de años anteriores (Universidad de Oviedo)' },
      modelos: [{ url: 'https://www.uniovi.es/estudia/grados/sobrelosgrados/ebau/asignaturas-pau-2026-2027', texto: 'Asignaturas PAU 2026-2027: ficha de cada materia (Universidad de Oviedo)' }],
      ponderaciones: { url: 'https://www.uniovi.es/documents/39158/11285156/D%C3%ADptico+Ponderaciones+PAU.pdf/b4c79df3-6fd2-215f-daad-0f776d5fa57b', texto: 'Parámetros de ponderación (Universidad de Oviedo)' },
      notasCorte: { url: 'https://www.uniovi.es/documents/39158/15138455/NOTAS+DE+CORTE+1%C2%AA+ADJUDICACI%C3%93N+15-7-2026.pdf/748d3502-22ec-5631-6d8c-cb7d102c535f', texto: 'Notas de corte 2026-27, primera adjudicación (Universidad de Oviedo)' },
    },
    fechas2027: { ordinaria: '1 al 3 de junio', extraordinaria: '5 al 7 de julio', estado: 'prensa', fuente: { url: 'https://www.elespanol.com/observatorio-educacion/20261010/publican-fechas-pau-comunidades-modelos-examen-selectividad-curso/1003744415416_0.html', texto: 'El Español, 10 oct. 2026' } },
    revisado: '2026-12-05',
  },
  {
    id: 'baleares', nombre: 'Illes Balears', distrito: 'Universitat de les Illes Balears', lenguaCooficial: 'Lengua Catalana y Literatura II',
    enlaces: {
      pau: { url: 'https://www.caib.es/sites/matriculapbau/ca/informacio_general/', texto: 'Informació general de la PAU (Govern de les Illes Balears)' },
      examenes: { url: 'https://seras.uib.cat/orientacio/materials/pau/', texto: 'Materials i models d’examen de la PAU (UIB)' },
      ponderaciones: { url: 'https://seu.uib.cat/digitalAssets/808/808128_1a_annex16489.pdf', texto: 'Paràmetres de ponderació 2027-28 (UIB)' },
      notasCorte: { url: 'https://estudis.uib.cat/estudis-de-grau/com-hi-pots-accedir/admissio/notes-de-tall', texto: 'Notes de tall 2026-27 (UIB)' },
    },
    fechas2027: { ordinaria: '1 al 3 de junio', extraordinaria: '29 de junio al 1 de julio', estado: 'oficial', fuente: { url: 'https://www.caib.es/sites/matriculapbau/ca/informacio_general/', texto: 'Matrícula de la PAU 2027 (Govern de les Illes Balears)' } },
    revisado: '2026-12-05',
  },
  {
    id: 'canarias', nombre: 'Canarias', distrito: 'Universidad de La Laguna y Universidad de Las Palmas de Gran Canaria', lenguaCooficial: null,
    enlaces: {
      pau: { url: 'https://www.gobiernodecanarias.org/educacion/web/bachillerato/pau/', texto: 'PAU (Gobierno de Canarias)' },
      examenes: { url: 'https://www.gobiernodecanarias.org/educacion/web/bachillerato/pau/pau/examenes-recursos-coordin-materias/materias-pau/biologia/', texto: 'Exámenes y recursos por materia (Gobierno de Canarias)' },
      ponderaciones: [{ url: 'https://www.ull.es/admision-becas/ebau/ponderaciones-las-titulaciones-la-ull/', texto: 'Ponderaciones de la Universidad de La Laguna' }, { url: 'https://www.ulpgc.es/sites/default/files/ArchivosULPGC/gestion-academica/ponderaciones_2027_tabla_unica.pdf', texto: 'Materias ponderables PAU 2027 (ULPGC)' }],
      notasCorte: { url: 'https://www.ull.es/admision-becas/pau/notas-de-corte/', texto: 'Notas de corte 2026-27 (ULL); las de la ULPGC están en su web de acceso' },
    },
    fechas2027: { ordinaria: '1 al 4 de junio', extraordinaria: '29 de junio al 1 de julio', estado: 'oficial', fuente: { url: 'https://www.ulpgc.es/sites/default/files/ArchivosULPGC/direccion-acceso/EBAU/calendario-horario_pau_2027_junio_ordinaria_v2_m-x-j-v_reforma_7_v2.pdf', texto: 'Calendario-horario de la PAU 2027 (aprobado por la COPAU el 10 sept. 2026)' } },
    revisado: '2026-12-05',
  },
  {
    id: 'cantabria', nombre: 'Cantabria', distrito: 'Universidad de Cantabria', lenguaCooficial: null,
    enlaces: {
      pau: { url: 'https://web.unican.es/admision/acceso-a-estudios-de-grado/pruebas-de-acceso-a-la-universidad', texto: 'Prueba de Acceso a la Universidad (Universidad de Cantabria)' },
      examenes: { url: 'https://web.unican.es/admision/acceso-a-estudios-de-grado/pruebas-de-acceso-a-la-universidad', texto: 'Exámenes y criterios de corrección de 2026, en la página de la PAU (Universidad de Cantabria)' },
      modelos: [{ url: 'https://web.unican.es/admision/Documents/Documentos%20EBAU/CriteriosCorrecci%c3%b3n_junio_2026.pdf', texto: 'Exámenes y criterios de corrección, junio 2026 (PDF)' }, { url: 'https://web.unican.es/admision/Documents/Documentos%20EBAU/CriteriosCorrecci%c3%b3n_julio_2026.pdf', texto: 'Exámenes y criterios de corrección, julio 2026 (PDF)' }],
      ponderaciones: { url: 'https://web.unican.es/admision/Documents/Acceso/Estudios%20de%20Grado%20y%20Ponderaciones%202026-27.pdf', texto: 'Estudios de grado y parámetros de ponderación (Universidad de Cantabria)' },
      notasCorte: { url: 'https://web.unican.es/admision/procedimiento-de-ingreso-en-estudios-de-grado/admision', texto: 'Notas de corte 2026/27 (Universidad de Cantabria)' },
    },
    fechas2027: { ordinaria: '1 al 3 de junio', extraordinaria: '29 de junio al 1 de julio', estado: 'oficial', fuente: { url: 'https://web.unican.es/admision/acceso-a-estudios-de-grado/pruebas-de-acceso-a-la-universidad', texto: 'Calendario de la PAU 2027, Universidad de Cantabria' } },
    revisado: '2026-12-05',
  },
  {
    id: 'castilla-la-mancha', nombre: 'Castilla-La Mancha', distrito: 'Universidad de Castilla-La Mancha (y Universidad de Alcalá en Guadalajara)', lenguaCooficial: null,
    enlaces: {
      pau: { url: 'https://www.uclm.es/perfiles/preuniversitario/acceso/pau/informaciondelaprueba', texto: 'PAU: información de la prueba (UCLM)' },
      examenes: { url: 'https://www.uclm.es/perfiles/preuniversitario/acceso/pau/modelosycriteriosdecorreccion/modelospropuestos', texto: 'Exámenes propuestos en convocatorias anteriores (UCLM)' },
      ponderaciones: { url: 'https://www.uclm.es/-/media/Files/A04-Gestion-Academica/PDFEstudiantes/PDFEvAU/Parametros_ponderaciones_2027-28y2028-29.ashx?la=es', texto: 'Parámetros de ponderación 2027-28 y 2028-29 (UCLM)' },
      notasCorte: { url: 'https://www.uclm.es/perfiles/preuniversitario/acceso/preinscripcion/ponderacionesynotascorte', texto: 'Ponderaciones y notas de corte (UCLM)' },
    },
    reglas: { nota: 'Los grados del campus de Guadalajara son de la Universidad de Alcalá: aparecen con las universidades de Madrid.' },
    fechas2027: { ordinaria: null, extraordinaria: null, estado: 'pendiente', fuente: null },
    revisado: '2026-12-06',
  },
  {
    id: 'castilla-y-leon', nombre: 'Castilla y León', distrito: '4 universidades públicas (Burgos, León, Salamanca, Valladolid)', lenguaCooficial: null,
    enlaces: {
      pau: { url: 'https://www.educa.jcyl.es/universidad/es/servicio-ensenanza-universitaria/acceso-universidades-publicas-castilla-leon/pau-2027/guias-calificacion-pau-2027', texto: 'PAU 2027 en Castilla y León (Junta de Castilla y León)' },
      examenes: { url: 'https://usal.es/convocatoria-2026-2', texto: 'Exámenes de la PAU 2026 en Castilla y León (Universidad de Salamanca)' },
      ponderaciones: [
        { url: 'https://bocyl.jcyl.es/boletines/2026/06/24/pdf/BOCYL-D-24062026-120-13.pdf', texto: 'Ponderaciones 2027-28 (Universidad de Burgos)' },
        { url: 'https://bocyl.jcyl.es/boletines/2026/07/16/pdf/BOCYL-D-16072026-136-24.pdf', texto: 'Ponderaciones 2027-28 (Universidad de León)' },
        { url: 'https://www.usal.es/files/acceso/ponderaciones_usal_2025_26_y_2026_27.pdf', texto: 'Ponderaciones 2025-27 (Universidad de Salamanca; las de 2027-28 aún no se han publicado)' },
        { url: 'https://bocyl.jcyl.es/boletines/2026/09/04/pdf/BOCYL-D-04092026-172-25.pdf', texto: 'Ponderaciones 2027-28 (Universidad de Valladolid)' },
      ],
      notasCorte: { url: 'https://comunicacion.uva.es/_documentos/1-listado-Datos-admision-a-Grado-curso-2026_2027.pdf', texto: 'Notas de corte 2026-27 (cada universidad publica las suyas)' },
    },
    reglas: { nota: 'En Castilla y León también ponderan algunos exámenes obligatorios (Historia, Lengua o Lengua Extranjera), según el grado.' },
    fechas2027: { ordinaria: null, extraordinaria: null, estado: 'pendiente', fuente: null },
    revisado: '2026-12-05',
  },
  {
    id: 'cataluna', nombre: 'Cataluña', distrito: 'Preinscripción universitaria única (Generalitat)', lenguaCooficial: 'Lengua Catalana y Literatura II',
    enlaces: {
      pau: { url: 'https://universitats.gencat.cat/ca/pau/', texto: 'PAU (Generalitat de Catalunya, Canal Universitats)' },
      examenes: { url: 'https://universitats.gencat.cat/ca/pau/models-examen-anys-anteriors/', texto: "Models d'examen i exàmens d'anys anteriors (Generalitat de Catalunya)" },
      ponderaciones: { url: 'https://universitats.gencat.cat/ca/preinscripcions/sobre-preinscripcio/ponderacions/', texto: 'Ponderacions 2026, 2027 i 2028 (Generalitat de Catalunya)' },
      notasCorte: { url: 'https://universitats.gencat.cat/ca/preinscripcions/sobre-preinscripcio/notes-tall/', texto: 'Notes de tall (Generalitat de Catalunya)' },
    },
    fechas2027: { ordinaria: '1 al 3 de junio', extraordinaria: '6 al 8 de julio', estado: 'prensa', fuente: { url: 'https://es.ara.cat/sociedad/educacion/adios-selectividad-septiembre-partir-2027-repesca-realizara-julio_1_5597453.html', texto: 'Ara' } },
    revisado: '2026-12-05',
  },
  {
    id: 'comunidad-valenciana', nombre: 'Comunitat Valenciana', distrito: '5 universidades públicas', lenguaCooficial: 'Valenciano: Lengua y Literatura II',
    enlaces: {
      pau: { url: 'https://universitats.gva.es/es/examenes-criterios-correccion-pau-2026', texto: 'Exámenes y criterios de corrección PAU 2026 (Generalitat Valenciana)' },
      examenes: { url: 'https://universitats.gva.es/es/informacio-guies-i-examens-proves-acces-cursos-anteriors', texto: 'Guías y exámenes de cursos anteriores (Generalitat Valenciana)' },
      ponderaciones: { url: 'https://universitats.gva.es/documents/389338055/389340585/PONDERACIONES+2027-+cas+-+Acord+GESTORA+05+mayo+2026.pdf/4010dd93-75b0-655a-0b23-e8f28241eb75', texto: 'Ponderaciones preinscripción 2027 (Generalitat Valenciana)' },
      notasCorte: { url: 'https://www.uv.es/graus/admissio/1_NOTAS%20CORTE%202026-2027_Adjudicaci%c3%b3n%2010%20julio.pdf', texto: 'Notas de corte 2026-2027 (Dirección General de Universidades)' },
    },
    reglas: { nota: 'En la Comunitat Valenciana también ponderan algunos exámenes obligatorios (por ejemplo, Historia o Lengua), según el grado. En los dobles grados cuenta la ponderación más alta de los dos.' },
    fechas2027: { ordinaria: '1 al 3 de junio', extraordinaria: '30 de junio al 2 de julio', estado: 'prensa', fuente: { url: 'https://www.elespanol.com/observatorio-educacion/20261010/publican-fechas-pau-comunidades-modelos-examen-selectividad-curso/1003744415416_0.html', texto: 'El Español, 10 oct. 2026' } },
    revisado: '2026-12-05',
  },
  {
    id: 'extremadura', nombre: 'Extremadura', distrito: 'Universidad de Extremadura', lenguaCooficial: null,
    enlaces: {
      pau: { url: 'https://alumnado.unex.es/pau/pau/', texto: 'PAU en la Universidad de Extremadura' },
      examenes: { url: 'https://www.unex.es/bachiller', texto: 'Modelos y exámenes de la PAU por materia (UEx)' },
      ponderaciones: { url: 'https://alumnado.unex.es/wp-content/uploads/sites/51/2026/05/Cert_CG5_2026_10_1_tabla_ponde_2026-27-28_Tc.report.pdf', texto: 'Tabla de ponderaciones 2026-27 y 2027-28 (UEx)' },
      notasCorte: { url: 'https://alumnado.unex.es/preinscripcion/', texto: 'Preinscripción y notas de corte (UEx)' },
    },
    reglas: { nota: 'En la UEx también ponderan algunos exámenes obligatorios (Historia de España, Historia de la Filosofía, Lengua o Lengua Extranjera), según el grado.' },
    fechas2027: { ordinaria: null, extraordinaria: null, estado: 'pendiente', fuente: null },
    revisado: '2026-12-06',
  },
  {
    id: 'galicia', nombre: 'Galicia', distrito: 'CiUG (A Coruña, Santiago y Vigo)', lenguaCooficial: 'Lengua Gallega y Literatura II',
    enlaces: {
      pau: { url: 'https://www.ciug.gal/pau', texto: 'PAU en Galicia (CiUG)' },
      examenes: { url: 'https://www.ciug.gal/pau/exames', texto: 'Exames de anos anteriores (CiUG)' },
      modelos: [{ url: 'https://ciug.gal/modelos-exame-pau-2027-11092026', texto: 'Modelos de exame PAU 2027 (CiUG)' }],
      ponderaciones: { url: 'https://www.ciug.gal/link/rd6FHHnF3QTLFWxJ', texto: 'Ponderacións 2027 (CiUG)' },
      notasCorte: { url: 'https://www.ciug.gal/link/ikGQdeoAhRyqWwqR', texto: 'Notas de corte 2026 (CiUG)' },
    },
    fechas2027: { ordinaria: null, extraordinaria: null, estado: 'pendiente', fuente: null },
    revisado: '2026-12-05',
  },
  {
    id: 'la-rioja', nombre: 'La Rioja', distrito: 'Universidad de La Rioja', lenguaCooficial: null,
    enlaces: {
      pau: { url: 'https://www.unirioja.es/administracion-y-servicios/oficina-del-estudiante/pau/', texto: 'PAU (Universidad de La Rioja)' },
      examenes: { url: 'https://www.unirioja.es/administracion-y-servicios/oficina-de-estudiantes/pau/examenes-y-criterios/', texto: 'Exámenes y criterios (Universidad de La Rioja)' },
      ponderaciones: { url: 'https://unirioja.sharepoint.com/sites/academica_publico/OE/Grado/Parametros_ponderacion_2026-27.pdf', texto: 'Parámetros de ponderación a partir de 2026-27 (Universidad de La Rioja)' },
      notasCorte: { url: 'https://www.unirioja.es/administracion-y-servicios/oficina-de-estudiantes/calculo-de-la-nota-de-admision/', texto: 'Cálculo de la nota de admisión y notas de corte 2026-27 (Universidad de La Rioja)' },
    },
    fechas2027: { ordinaria: null, extraordinaria: null, estado: 'pendiente', fuente: null },
    revisado: '2026-12-05',
  },
  {
    id: 'madrid', nombre: 'Comunidad de Madrid', distrito: 'Distrito único (6 universidades públicas)', lenguaCooficial: null,
    enlaces: {
      pau: { url: 'https://www.comunidad.madrid/node/76133', texto: 'PAU en la Comunidad de Madrid' },
      examenes: { url: 'https://www.comunidad.madrid/node/74087', texto: 'Exámenes PAU y estadísticas (Comunidad de Madrid)' },
      modelos: [
        { url: 'https://uc3m.es/ss/Satellite/evau/es/TextoMixta/1371318815066/Modelos_de_examenes_2026-2027', texto: 'Modelos 2026-27 (UC3M)' },
        { url: 'https://www.ucm.es/pau-2026-cam-criterios-modelos-modificaciones', texto: 'Criterios y modelos (UCM)' },
      ],
      ponderaciones: [
        { url: 'https://www.ucm.es/ponderaciones-de-materias-de-bachillerato', texto: 'Ponderaciones 2027-28 (UCM)' },
        { url: 'https://www.uam.es/uam/media/doc/1606960055690/2.-ponderacionesuam-curso27-28-def-09jun2026.pdf', texto: 'Ponderaciones 2027-28 (UAM)' },
        { url: 'https://www.uc3m.es/grado/media/grado/doc/archivo/doc_ponderaciones_2027/uc3m_ponderaciones_27-28_v2_nov_26.pdf', texto: 'Ponderaciones 2027-28 (UC3M)' },
        { url: 'https://www.upm.es/gsfs/SFS55642', texto: 'Ponderaciones 2027-28 (UPM)' },
        { url: 'https://www.urjc.es/images/EstudiarURJC/Admision_matricula/archivos/cuadro_ponderaciones_suceptibles_urjc_27-28.pdf', texto: 'Ponderaciones 2027-28 (URJC)' },
        { url: 'https://uah.es/export/sites/uah/es/admision-y-ayudas/.galleries/Descargas-Acceso/TablaPonderaciones2027-28.pdf', texto: 'Ponderaciones 2027-28 (UAH)' },
      ],
      notasCorte: { url: 'https://www.ucm.es/file/notas-de-corte-dum-2026-2027-extraordinaria', texto: 'Notas de corte del Distrito Único de Madrid 2026-27' },
    },
    fechas2027: { ordinaria: null, extraordinaria: null, estado: 'pendiente', fuente: null, nota: 'En 2026 fue del 1 al 4 de junio.' },
    revisado: '2026-12-05',
  },
  {
    id: 'murcia', nombre: 'Región de Murcia', distrito: 'Universidad de Murcia y Universidad Politécnica de Cartagena', lenguaCooficial: null,
    enlaces: {
      pau: { url: 'https://www.um.es/web/estudios/acceso/estudiantes-bachillerato-y-ciclos-formativos', texto: 'PAU desde Bachillerato y Ciclos Formativos (Universidad de Murcia)' },
      examenes: { url: 'https://examenesacceso.um.es/examenesacceso/indexacceso.seam', texto: 'Exámenes de años anteriores (Universidad de Murcia)' },
      ponderaciones: { url: 'https://www.um.es/web/estudios/utilidades/ponderaciones', texto: 'Ponderaciones PAU 2027 (Universidad de Murcia); las de la UPCT, en la ficha de cada grado' },
      notasCorte: { url: 'https://www.um.es/web/estudios/admision/notas-de-corte', texto: 'Notas de corte 2026-27 (Universidad de Murcia)' },
    },
    fechas2027: { ordinaria: '1 al 3 de junio', extraordinaria: '29 de junio al 1 de julio', estado: 'oficial', fuente: { url: 'https://www.um.es/web/estudios/acceso/estudiantes-bachillerato-y-ciclos-formativos', texto: 'Calendario de las pruebas PAU 2027 (Universidad de Murcia)' } },
    revisado: '2026-12-05',
  },
  {
    id: 'navarra', nombre: 'Navarra', distrito: 'Universidad Pública de Navarra', lenguaCooficial: 'Euskera y Literatura II (solo modelo D)',
    enlaces: {
      pau: { url: 'https://www.unavarra.es/sites/estudios/acceso-y-admision/evau-para-estudiantes/desde-bachillerato.html', texto: 'PAU desde Bachillerato (Universidad Pública de Navarra)' },
      examenes: { url: 'https://www.unavarra.es/sites/estudios/acceso-y-admision/evau-para-estudiantes/desde-bachillerato.html', texto: 'Guía de cada materia de la PAU, con su estructura de examen (UPNA)' },
      ponderaciones: { url: 'https://www2.unavarra.es/gesadj/Estudios/acceso_matricula/Anexoponderacion_2027_2028_cas.pdf', texto: 'Parámetros de ponderación a partir de 2027-28 (UPNA)' },
      notasCorte: { url: 'https://www.unavarra.es/sites/estudios/acceso-y-admision/admision-en-estudios-de-grado/notas-de-corte-y-simulador.html', texto: 'Notas de corte 2026-27 por listas de admisión (UPNA)' },
    },
    fechas2027: { ordinaria: 'empieza el 1 de junio', extraordinaria: 'empieza el 23 de junio', estado: 'prensa', fuente: { url: 'https://redbachiller.com/blog/fechas-pau-2027/', texto: 'redbachiller, 11 nov. 2026' } },
    revisado: '2026-12-05',
  },
  {
    id: 'pais-vasco', nombre: 'País Vasco', distrito: 'Universidad del País Vasco (UPV/EHU)', lenguaCooficial: 'Euskera y Literatura II',
    enlaces: {
      pau: { url: 'https://www.ehu.eus/es/web/unibertsitaterako-sarbidea/vias-de-acceso/bachillerato-y-ciclos-formativos-de-grado-superior/pau/nuevos-modelos-examenes', texto: 'PAU y modelos de examen (UPV/EHU)' },
      examenes: { url: 'https://www.ehu.eus/es/web/unibertsitaterako-sarbidea/vias-de-acceso/bachillerato-y-ciclos-formativos-de-grado-superior-pau/examenes-anos-anteriores', texto: 'Exámenes de años anteriores (UPV/EHU)' },
      ponderaciones: { url: 'https://www.ehu.eus/documents/d/unibertsitaterako-sarbidea/parametros2026_cast', texto: 'Parámetros de ponderación 2026-27 y siguientes (UPV/EHU)' },
      notasCorte: { url: 'https://www.ehu.eus/documents/d/unibertsitaterako-sarbidea/notas-de-corte-2026-2027', texto: 'Notas de corte 2026-27 (UPV/EHU)' },
    },
    reglas: { nota: 'En la UPV/EHU también ponderan algunos exámenes obligatorios (Historia, Lengua, Euskera o Inglés), según el grado. En los dobles grados cuenta la ponderación más alta de los dos.' },
    fechas2027: { ordinaria: '1 al 3 de junio', extraordinaria: '29 de junio al 1 de julio', estado: 'prensa', fuente: { url: 'https://redbachiller.com/blog/fechas-pau-2027/', texto: 'redbachiller, 11 nov. 2026' } },
    revisado: '2026-12-05',
  },
];

export const comunidad = (id) => COMUNIDADES.find((c) => c.id === id);
