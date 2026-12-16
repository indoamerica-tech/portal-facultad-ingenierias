import {
  CARRERAS,
  DOCUMENTOS_OFICIALES,
  FACULTAD_INFO,
  TRAMITES,
  getCarrera,
} from './site';

/* ============================================================
   BASE DE CONOCIMIENTO Y MOTOR HÍBRIDO DEL ASISTENTE IA
   ------------------------------------------------------------
   Capa 3 (Motor Híbrido) + Capa 4 (Fuente Única site.ts con
   fichas oficiales CES de las 3 carreras del Campus Quito,
   6 trámites detallados, documentos oficiales y mediación visual).
   ============================================================ */

export interface AssistantLink {
  label: string;
  href: string;
}

export interface AssistantTopic {
  id: string;
  label: string;
  voicePrompt: string;
  keywords: string[];
  answer: string;
  links?: AssistantLink[];
  followUps?: string[];
}

export interface AssistantResponse {
  text: string;
  links?: AssistantLink[];
  followUps?: string[];
  engine: 'nivel1-local' | 'nivel2-rag';
  grounded: boolean;
}

interface CareerDetail {
  id: 'ti' | 'industrial' | 'electrica';
  nombre: string;
  href: string;
  duracion: string;
  modalidad: string;
  campus: string;
  titulo: string;
  resolucionCES: string;
  creditos: number;
  asignaturas: number;
  resumen: string;
  perfil: string;
  mallaBasico: string;
  mallaProfesional: string;
  mallaTitulacion: string;
  campoLaboral: string;
  laboratoriosSoftware: string;
  descripcionVisual: string;
  urlOficial: string;
  patterns: RegExp[];
}

const cTI = getCarrera('ingenieria-ti')!;
const cInd = getCarrera('ingenieria-industrial')!;
const cElec = getCarrera('ingenieria-electrica')!;

function formatUnit(malla: typeof cTI.malla, index: number): string {
  const unit = malla[index];
  if (!unit) return '';
  return `${unit.unidad} (${unit.semestres}): ${unit.materias.join(', ')}.`;
}

const CAREER_DETAILS: Record<'ti' | 'industrial' | 'electrica', CareerDetail> = {
  ti: {
    id: 'ti',
    nombre: 'Ingeniería en Tecnologías de la Información',
    href: cTI.href,
    duracion: cTI.duracion,
    modalidad: cTI.modalidad,
    campus: `Campus ${cTI.campus}`,
    titulo: cTI.titulo,
    resolucionCES: cTI.resolucionCES,
    creditos: cTI.creditos,
    asignaturas: cTI.asignaturas,
    resumen: `${cTI.nombre} dura ${cTI.duracion} en modalidad ${cTI.modalidad.toLowerCase()} (${cTI.creditos} créditos, ${cTI.asignaturas} asignaturas, Resolución CES ${cTI.resolucionCES}) en el Campus Quito. ${cTI.descripcionLarga}`,
    perfil: `Perfil profesional de Tecnologías de la Información: ${cTI.competencias.map((c) => `${c.titulo} (${c.descripcion})`).join(' ')}`,
    mallaBasico: formatUnit(cTI.malla, 0),
    mallaProfesional: formatUnit(cTI.malla, 1),
    mallaTitulacion: formatUnit(cTI.malla, 2),
    campoLaboral: `Campo laboral de Tecnologías de la Información: ${cTI.campoLaboral.join('; ')}.`,
    laboratoriosSoftware: `Laboratorios y software de TI en Campus Quito: ${cTI.laboratorios.join(', ')}. Herramientas: ${cTI.software.join(', ')}.`,
    descripcionVisual:
      'Ilustración 3D y visual de Tecnologías de la Información: muestra un rack de servidores, una red de nodos con flujo de datos y un escudo de ciberseguridad, junto a los laboratorios de cómputo y redes del Campus Quito.',
    urlOficial: cTI.urlOficial,
    patterns: [
      /\bti\b/,
      /\bt\s+i\b/,
      /\bte\s+i\b/,
      /\btecnologi[ae]s?\b/,
      /\binformacion\b/,
      /\binformatica\b/,
      /\bsistemas\b/,
      /\bciberseguridad\b/,
      /\bredes\b/,
      /\bservidores\b/,
      /\bcloud\b/,
      /\bbases de datos\b/,
      /\bdesarrollo de software\b/,
      /\bingenieria de software\b/,
      /\bciencia de datos\b/,
      /\bcomputacion\b/,
      /\bauditoria informatica\b/,
    ],
  },
  industrial: {
    id: 'industrial',
    nombre: 'Ingeniería Industrial',
    href: cInd.href,
    duracion: cInd.duracion,
    modalidad: cInd.modalidad,
    campus: `Campus ${cInd.campus}`,
    titulo: cInd.titulo,
    resolucionCES: cInd.resolucionCES,
    creditos: cInd.creditos,
    asignaturas: cInd.asignaturas,
    resumen: `${cInd.nombre} dura ${cInd.duracion} en modalidad ${cInd.modalidad.toLowerCase()} (${cInd.creditos} créditos, ${cInd.asignaturas} asignaturas, Resolución CES ${cInd.resolucionCES}) en el Campus Quito. ${cInd.descripcionLarga}`,
    perfil: `Perfil profesional de Ingeniería Industrial: ${cInd.competencias.map((c) => `${c.titulo} (${c.descripcion})`).join(' ')}`,
    mallaBasico: formatUnit(cInd.malla, 0),
    mallaProfesional: formatUnit(cInd.malla, 1),
    mallaTitulacion: formatUnit(cInd.malla, 2),
    campoLaboral: `Campo laboral de Ingeniería Industrial: ${cInd.campoLaboral.join('; ')}.`,
    laboratoriosSoftware: `Laboratorios y software de Ingeniería Industrial en Campus Quito: ${cInd.laboratorios.join(', ')}. Herramientas: ${cInd.software.join(', ')}.`,
    descripcionVisual:
      'Ilustración 3D y visual de Ingeniería Industrial: muestra un brazo robótico que mueve cajas por una banda transportadora con engranajes, junto a los talleres de automatización y simulación industrial del Campus Quito.',
    urlOficial: cInd.urlOficial,
    patterns: [
      /\bindustrial\b/,
      /\bindustria\b/,
      /\blean\b/,
      /\bmanufactura\b/,
      /\blogistica\b/,
      /\bsupply chain\b/,
      /\bcalidad\b/,
      /\boperaciones\b/,
      /\bproduccion\b/,
      /\bseguridad industrial\b/,
      /\bdibujo tecnico\b/,
      /\bflexsim\b/,
      /\biso 9001\b/,
      /\biso 14001\b/,
    ],
  },
  electrica: {
    id: 'electrica',
    nombre: 'Ingeniería Eléctrica',
    href: cElec.href,
    duracion: cElec.duracion,
    modalidad: cElec.modalidad,
    campus: `Campus ${cElec.campus}`,
    titulo: cElec.titulo,
    resolucionCES: cElec.resolucionCES,
    creditos: cElec.creditos,
    asignaturas: cElec.asignaturas,
    resumen: `${cElec.nombre} (título ${cElec.titulo}) dura ${cElec.duracion} en modalidad ${cElec.modalidad.toLowerCase()} (${cElec.creditos} créditos, ${cElec.asignaturas} asignaturas, Resolución CES ${cElec.resolucionCES}) en el Campus Quito. ${cElec.descripcionLarga}`,
    perfil: `Perfil profesional de Ingeniería Eléctrica: ${cElec.competencias.map((c) => `${c.titulo} (${c.descripcion})`).join(' ')}`,
    mallaBasico: formatUnit(cElec.malla, 0),
    mallaProfesional: formatUnit(cElec.malla, 1),
    mallaTitulacion: formatUnit(cElec.malla, 2),
    campoLaboral: `Campo laboral de Ingeniería Eléctrica: ${cElec.campoLaboral.join('; ')}.`,
    laboratoriosSoftware: `Laboratorios y software de Ingeniería Eléctrica en Campus Quito: ${cElec.laboratorios.join(', ')}. Herramientas: ${cElec.software.join(', ')}.`,
    descripcionVisual:
      'Ilustración 3D y visual de Ingeniería Eléctrica: muestra una torre de alta tensión con líneas energizadas, un aerogenerador y un panel solar, representando la generación limpia y las redes eléctricas inteligentes.',
    urlOficial: cElec.urlOficial,
    patterns: [
      /\belectric[ao]s?\b/,
      /\belectricidad\b/,
      /\bpotencia\b/,
      /\benergi[ae]s?\b/,
      /\brenovable[s]?\b/,
      /\bcircuitos?\b/,
      /\belectromagnetismo\b/,
      /\bmaquinas electricas\b/,
      /\bsubestacion(es)?\b/,
      /\bhidroelectric[ao]s?\b/,
      /\btransmision\b/,
      /\balta tension\b/,
      /\bpanel(es)? solar(es)?\b/,
      /\bpowerfactory\b/,
      /\bpvsyst\b/,
      /\btia portal\b/,
      /\bsmart grids?\b/,
    ],
  },
};

const carrerasResumen = CARRERAS.map(
  (c) => `${c.nombre} (${c.duracion}, ${c.modalidad.toLowerCase()}, ${c.creditos} créditos, CES ${c.resolucionCES})`
).join('; ');

const tramitesResumen = TRAMITES.map((t) => `${t.nombre} (${t.duracion})`).join(', ');

export const TOPICS: Record<string, AssistantTopic> = {
  carreras: {
    id: 'carreras',
    label: 'Las 3 ingenierías',
    voicePrompt: '¿Qué carreras de ingeniería ofrece la facultad en Quito?',
    keywords: [
      'carrera',
      'carreras',
      'oferta',
      'oferta academica',
      'estudiar',
      'ingenierias',
      'que carreras',
      'todas las ingenierias',
      'facultad',
      'ces',
      'resolucion',
      'creditos',
    ],
    answer: `La Facultad de Ingenierías ofrece tres carreras oficiales en el Campus Quito: ${carrerasResumen}. Puedes preguntarme por la malla curricular, créditos, resolución CES, laboratorios, software, perfil profesional o campo laboral de cualquiera de las tres.`,
    links: [
      { label: 'Tecnologías de la Información', href: '/carreras/ingenieria-ti' },
      { label: 'Ingeniería Industrial', href: '/carreras/ingenieria-industrial' },
      { label: 'Ingeniería Eléctrica', href: '/carreras/ingenieria-electrica' },
    ],
    followUps: ['ti', 'industrial', 'electrica'],
  },
  ti: {
    id: 'ti',
    label: 'Ing. en TI',
    voicePrompt: 'Léeme la información y malla de Tecnologías de la Información',
    keywords: ['tecnologias de la informacion', 'malla ti', 'ingenieria ti', 'ciberseguridad', 'redes'],
    answer: `${CAREER_DETAILS.ti.resumen} ${CAREER_DETAILS.ti.mallaBasico} ${CAREER_DETAILS.ti.mallaProfesional} ${CAREER_DETAILS.ti.mallaTitulacion}`,
    links: [{ label: 'Ver Ingeniería en TI', href: '/carreras/ingenieria-ti' }],
    followUps: ['industrial', 'electrica', 'horarios', 'matriculas'],
  },
  industrial: {
    id: 'industrial',
    label: 'Ing. Industrial',
    voicePrompt: 'Léeme la información y malla de Ingeniería Industrial',
    keywords: ['ingenieria industrial', 'malla industrial', 'lean manufacturing', 'logistica'],
    answer: `${CAREER_DETAILS.industrial.resumen} ${CAREER_DETAILS.industrial.mallaBasico} ${CAREER_DETAILS.industrial.mallaProfesional} ${CAREER_DETAILS.industrial.mallaTitulacion}`,
    links: [{ label: 'Ver Ingeniería Industrial', href: '/carreras/ingenieria-industrial' }],
    followUps: ['ti', 'electrica', 'horarios', 'matriculas'],
  },
  electrica: {
    id: 'electrica',
    label: 'Ing. Eléctrica',
    voicePrompt: 'Léeme la información y malla de Ingeniería Eléctrica',
    keywords: ['ingenieria electrica', 'malla electrica', 'electricidad', 'potencia', 'renovables'],
    answer: `${CAREER_DETAILS.electrica.resumen} ${CAREER_DETAILS.electrica.mallaBasico} ${CAREER_DETAILS.electrica.mallaProfesional} ${CAREER_DETAILS.electrica.mallaTitulacion}`,
    links: [{ label: 'Ver Ingeniería Eléctrica', href: '/carreras/ingenieria-electrica' }],
    followUps: ['ti', 'industrial', 'horarios', 'matriculas'],
  },
  fotos: {
    id: 'fotos',
    label: 'Describe las fotos',
    voicePrompt: 'Describe las fotografías y elementos visuales del portal',
    keywords: [
      'foto',
      'fotos',
      'fotografia',
      'fotografias',
      'imagen',
      'imagenes',
      'describe las fotos',
      'describe las fotografias',
      'instalaciones',
      'laboratorios',
      'campus',
      'visual',
      '3d',
    ],
    answer:
      'Descripción semántica de contenido visual: el portal presenta fotografías de estudiantes de la Facultad de Ingenierías en actividades académicas del Campus Quito, laboratorios de cómputo y redes, talleres de automatización industrial e ilustraciones tridimensionales para las tres carreras: rack de servidores y ciberseguridad (TI), brazo robótico y engranajes (Industrial), y torre de alta tensión con aerogenerador y panel solar (Eléctrica).',
    links: [{ label: 'Explorar carreras y campus', href: '/carreras' }],
    followUps: ['videos', 'carreras', 'contacto'],
  },
  videos: {
    id: 'videos',
    label: 'Videos y multimedia',
    voicePrompt: 'Describe los recursos audiovisuales y eventos de la facultad',
    keywords: ['video', 'videos', 'audiovisual', 'multimedia', 'recorrido', 'ingeniax', 'eventos', 'tutorial', 'tutoriales'],
    answer:
      'Contenido audiovisual: la facultad difunde cápsulas sobre proyectos de vinculación, ferias INGENIAX y laboratorios, además de tres videotutoriales oficiales dentro del trámite de Titulación: carga del Abstract en el SGA, informe de tutorías y comprobación de firmas digitales en FIRMA.EC.',
    links: [
      { label: 'Ver tutoriales en Titulación', href: '/tramites/titulacion' },
      { label: 'Ver carreras y novedades', href: '/carreras' },
    ],
    followUps: ['titulacion', 'fotos', 'carreras'],
  },
  documentos: {
    id: 'documentos',
    label: 'Documentos y normativa',
    voicePrompt: '¿Qué documentos oficiales y reglamentos están disponibles?',
    keywords: [
      'documento',
      'documentos',
      'reglamento',
      'reglamentos',
      'normativa',
      'manual',
      'guia',
      'resumen',
      'legal',
      'plantilla',
      'plantillas',
      'acta',
      'formatos',
    ],
    answer: `Documentos y normativa oficial disponibles: el repositorio Legal Indoamérica (estatutos, Reglamento de Régimen Académico, titulación, prácticas y vinculación), la guía oficial de formatos Word y PDF, la plantilla de presentación UTI, el acta de predefensa y el aplicativo FIRMA.EC. Además puedo resumirte por voz las mallas oficiales CES de las 3 ingenierías y los 6 trámites: ${tramitesResumen}.`,
    links: [
      { label: 'Legal Indoamérica (oficial)', href: DOCUMENTOS_OFICIALES[0].href },
      { label: 'Formatos de Titulación', href: '/tramites/titulacion' },
      { label: 'Trámites Estudiantiles', href: '/tramites' },
    ],
    followUps: ['titulacion', 'ti', 'industrial', 'electrica'],
  },
  matriculas: {
    id: 'matriculas',
    label: '¿Cómo me matriculo?',
    voicePrompt: '¿Cómo funciona el proceso de matrículas?',
    keywords: ['matricula', 'matriculas', 'matricularme', 'ordinaria', 'extraordinaria', 'pago', 'inscripcion', 'arancel'],
    answer:
      'Existen matrículas ordinarias, extraordinarias (con recargo del 10 %) y especiales. El proceso dura de 3 a 5 días en 4 pasos: ingresar al SGA, seleccionar tus asignaturas por nivel y paralelo, generar la orden de pago y legalizar el pago. Requiere haber aprobado el nivel anterior, no tener deudas pendientes y completar la ficha socioeconómica.',
    links: [{ label: 'Proceso de matrícula', href: '/tramites/matriculas' }],
    followUps: ['horarios', 'faltas', 'carreras'],
  },
  horarios: {
    id: 'horarios',
    label: 'Consultar horarios',
    voicePrompt: '¿Cómo consulto mis horarios de clases?',
    keywords: ['horario', 'horarios', 'clases', 'aulas', 'paralelo', 'cruce'],
    answer:
      'Los horarios se publican por carrera, nivel y paralelo al inicio de cada periodo académico en la sección Trámites > Horarios. Si detectas un cruce de asignaturas, debes comunicarlo a la coordinación de tu carrera antes del cierre de matrículas.',
    links: [{ label: 'Horarios académicos', href: '/tramites/horarios' }],
    followUps: ['matriculas', 'contacto', 'carreras'],
  },
  titulacion: {
    id: 'titulacion',
    label: 'Requisitos de titulación',
    voicePrompt: '¿Cuáles son las modalidades y pasos de titulación?',
    keywords: [
      'titulacion',
      'grado',
      'titularme',
      'graduarme',
      'complexivo',
      'tesis',
      'integracion curricular',
      'articulo',
      'par lector',
      'firma',
      'firma ec',
      'predefensa',
      'defensa',
      'abstract',
    ],
    answer:
      'Existen tres modalidades de titulación (Trabajo de Integración Curricular, Examen Complexivo y Artículo Científico) en 5 pasos oficiales: 1) cargar Abstract y Resumen en el SGA; 2) solicitar Par Lector enviando Word/PDF e Informe de Tutorías al 100 % a blancatopon@uti.edu.ec y cristhianpalomino@uti.edu.ec (5 días de revisión); 3) aplicar correcciones (5 días) y recopilar firmas electrónicas validadas obligatoriamente en FIRMA.EC; 4) realizar predefensa y enviar el acta a blancatopon@uti.edu.ec; 5) defensa final (presentarse 30 min antes y entregar CD con firmas validadas).',
    links: [
      { label: 'Paso a paso de Titulación', href: '/tramites/titulacion' },
      { label: 'Descargar FIRMA.EC', href: 'https://www.firmadigital.gob.ec/descargar-firmaec/' },
    ],
    followUps: ['documentos', 'practicas', 'contacto'],
  },
  faltas: {
    id: 'faltas',
    label: 'Justificar una falta',
    voicePrompt: '¿Cómo justifico una inasistencia o falta?',
    keywords: [
      'falta',
      'faltas',
      'justificar',
      'inasistencia',
      'medico',
      'permiso',
      'certificado',
      '72 horas',
      'galindo',
      'palomino',
      '5 dolares',
    ],
    answer:
      'Para justificar faltas en las tres ingenierías dispones de 72 horas hábiles (3 días) y el arancel es de $5.00 USD: 1) redacta la solicitud firmada en PDF de dos o más hojas dirigida a tu coordinación; 2) valida tu certificado médico presencialmente los sábados de 08:00 a 12:00 o por correo con el Dr. Juan Galindo (juangalindo@uti.edu.ec); 3) sube el PDF único en Solicitudes a Secretaría del SGA asignándolo al Sr. Christian Palomino; 4) cancela los $5.00 USD; y 5) recibe la resolución en 24 a 48 horas laborables.',
    links: [{ label: 'Guía de Justificación de Faltas', href: '/tramites/justificacion-faltas' }],
    followUps: ['matriculas', 'contacto', 'carreras'],
  },
  practicas: {
    id: 'practicas',
    label: 'Prácticas y vinculación',
    voicePrompt: '¿Cuántas horas son de prácticas y vinculación?',
    keywords: [
      'practica',
      'practicas',
      'pasantia',
      'pasantias',
      'vinculacion',
      'horas',
      'convenio',
      'comunitario',
      '240',
      '160',
      'carta de presentacion',
    ],
    answer:
      'En las tres ingenierías debes completar 240 horas de prácticas preprofesionales (desde 5.º semestre tras aprobar al menos el 50 % de la malla: solicitas carta de presentación en el SGA, cumples las 240 horas en empresa con convenio, seguimiento del tutor y entregas informe final) y 160 horas de vinculación con la sociedad (desde 4.º semestre en proyectos comunitarios aprobados, cerrando con portafolio de evidencias y certificación).',
    links: [
      { label: 'Prácticas preprofesionales', href: '/tramites/practicas' },
      { label: 'Vinculación con la sociedad', href: '/tramites/vinculacion' },
    ],
    followUps: ['titulacion', 'contacto'],
  },
  accesibilidad: {
    id: 'accesibilidad',
    label: 'Accesibilidad y atajos',
    voicePrompt: '¿Qué atajos de teclado y opciones de accesibilidad tiene este portal?',
    keywords: ['accesibilidad', 'atajo', 'atajos', 'nvda', 'alto contraste', 'aaa', 'teclado', 'lector de pantalla', 'ciego', 'voz'],
    answer:
      'Atajos y funciones de accesibilidad WCAG 2.2 del portal: pulsa Alt + V (o Tab #1 y Enter al abrir la página) para el Modo Voz con micrófono; Alt + A para el Modo Chat; Escape para cerrar sin perder el foco; y el botón «Contraste AAA» en la cabecera para activar alto contraste superior a 12:1.',
    links: [{ label: 'Preguntas frecuentes', href: '/faq' }],
    followUps: ['carreras', 'documentos', 'contacto'],
  },
  contacto: {
    id: 'contacto',
    label: 'Contacto y atención',
    voicePrompt: '¿Cuál es el correo, teléfono y dirección de la facultad?',
    keywords: ['contacto', 'telefono', 'correo', 'ubicacion', 'direccion', 'secretaria', 'atencion'],
    answer: `Puedes escribir a ${FACULTAD_INFO.correo} o llamar al ${FACULTAD_INFO.telefono}. La ${FACULTAD_INFO.facultad} en Quito está ubicada en ${FACULTAD_INFO.direccion}, con atención de ${FACULTAD_INFO.horario.toLowerCase()}.`,
    links: [
      { label: 'Enviar correo a secretaría', href: `mailto:${FACULTAD_INFO.correo}` },
      { label: 'Preguntas frecuentes (FAQ)', href: '/faq' },
    ],
    followUps: ['carreras', 'matriculas'],
  },
};

export const ENTRY_TOPICS = [
  'ti',
  'industrial',
  'electrica',
  'carreras',
  'documentos',
  'fotos',
  'horarios',
  'titulacion',
  'faltas',
  'practicas',
];

// En Modo Voz incluimos las 3 ingenierías + fotos + trámites + titulación
export const VOICE_QUICK_TOPICS = ['ti', 'industrial', 'electrica', 'fotos', 'horarios', 'titulacion'];

export function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[¿?¡!.,;:()"]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getCurrentPageCareer(): CareerDetail | null {
  if (typeof window === 'undefined') return null;
  const p = window.location.pathname || '';
  if (p.includes('ingenieria-ti')) return CAREER_DETAILS.ti;
  if (p.includes('ingenieria-industrial')) return CAREER_DETAILS.industrial;
  if (p.includes('ingenieria-electrica')) return CAREER_DETAILS.electrica;
  return null;
}

/** Detecta si la consulta pregunta por una o varias de las 3 ingenierías y qué aspecto específico solicita */
function resolveCareerIntent(clean: string): AssistantResponse | null {
  const matchedCareers = Object.values(CAREER_DETAILS).filter((c) =>
    c.patterns.some((rx) => rx.test(clean))
  );

  // Si pregunta por varias carreras a la vez o por "todas las ingenierías / carreras"
  const asksAllCareers =
    matchedCareers.length >= 2 ||
    /\b(todas|tres|3|cuales|que|lista|oferta)\b.*\b(carreras?|ingenierias?)\b/.test(clean) ||
    /\b(carreras?|ingenierias?)\b.*\b(hay|ofrece|tienen|existen|quito)\b/.test(clean);

  if (asksAllCareers && matchedCareers.length !== 1) {
    const asksMalla = /\b(malla|materias|pensum|asignaturas)\b/.test(clean);
    const asksCampo = /\b(campo laboral|trabajo|trabajar|salidas|empleo)\b/.test(clean);
    const asksDuracion = /\b(duracion|dura|semestres|anos|modalidad|creditos|ces|resolucion)\b/.test(clean);
    const asksLabs = /\b(laboratorio|laboratorios|software|herramientas)\b/.test(clean);

    let text = TOPICS.carreras.answer;
    if (asksDuracion) {
      text =
        'Duración, créditos y resoluciones CES en Campus Quito (todas duran 8 semestres / 4 años): Tecnologías de la Información es presencial (120 créditos, 40 asignaturas, RPC-SE-33-No.101-2021); Ingeniería Industrial es presencial y semipresencial (120 créditos, 46 asignaturas, RPC-SO-33-No.644-2016); e Ingeniería Eléctrica es presencial (134 créditos, 55 asignaturas, RPC-SO-29-No.488-2024).';
    } else if (asksCampo) {
      text =
        'Campos laborales por carrera: TI trabaja en ciberseguridad, redes, desarrollo, ciencia de datos y dirección tecnológica; Industrial en gerencia de operaciones, Lean, calidad ISO, logística y seguridad industrial; y Eléctrica en empresas eléctricas, renovables, subestaciones, automatización PLC y redes inteligentes.';
    } else if (asksLabs) {
      text =
        'Laboratorios y software en Campus Quito: TI cuenta con laboratorios de redes, ciberseguridad y cómputo (Python, Linux, Docker, Cisco); Industrial con procesos, automatización y metrología (FlexSim, AutoCAD, SolidWorks, Minitab); y Eléctrica con máquinas eléctricas, sistemas de potencia y renovables (AutoCAD Electrical, PowerFactory, PVsyst, MATLAB y TIA Portal).';
    } else if (asksMalla) {
      text =
        'Las tres carreras tienen 8 niveles divididos en Unidad Básica, Profesional e Integración Curricular: TI (120 créditos: programación, redes, ciberseguridad, bases de datos, IA y cloud), Industrial (120 créditos: procesos, investigación de operaciones, Lean, ISO 9001/14001 y logística) y Eléctrica (134 créditos: circuitos, máquinas eléctricas, potencia, PLC, subestaciones y renovables). Dime cuál carrera quieres escuchar en detalle.';
    }
    return {
      text,
      links: TOPICS.carreras.links,
      followUps: ['ti', 'industrial', 'electrica'],
      engine: 'nivel1-local',
      grounded: true,
    };
  }

  // Si no nombró ninguna carrera explícita, pero está dentro de la página de una carrera y pregunta por aspecto de carrera
  const asksCareerAspect =
    /\b(malla|materias|pensum|asignaturas|campo laboral|trabajo|trabajar|empleo|perfil|competencias|duracion|dura|semestres|modalidad|titulo|creditos|ces|resolucion|laboratorios|software)\b/.test(
      clean
    );
  const career = matchedCareers.length === 1 ? matchedCareers[0] : asksCareerAspect ? getCurrentPageCareer() : null;
  if (!career) return null;

  const otherCareers = (['ti', 'industrial', 'electrica'] as const).filter((id) => id !== career.id);
  const links: AssistantLink[] = [
    { label: `Ir a ${career.nombre}`, href: career.href },
    { label: 'Ficha oficial UTI', href: career.urlOficial },
  ];

  if (/\b(campo laboral|trabajo|trabajar|salidas|empleo|donde trabajo)\b/.test(clean)) {
    return {
      text: career.campoLaboral,
      links,
      followUps: [...otherCareers, 'horarios', 'matriculas'],
      engine: 'nivel1-local',
      grounded: true,
    };
  }

  if (/\b(laboratorio|laboratorios|software|herramientas|programas|simuladores|flexsim|powerfactory|pvsyst|tia portal|cisco|docker)\b/.test(clean)) {
    return {
      text: career.laboratoriosSoftware,
      links,
      followUps: [...otherCareers, 'fotos', 'carreras'],
      engine: 'nivel1-local',
      grounded: true,
    };
  }

  if (/\b(perfil|competencias|capaz|que hace)\b/.test(clean)) {
    return {
      text: career.perfil,
      links,
      followUps: [...otherCareers, 'horarios', 'matriculas'],
      engine: 'nivel1-local',
      grounded: true,
    };
  }

  if (
    /\b(duracion|dura|semestres|anos|modalidad|campus|titulo|presencial|semipresencial|creditos|ces|resolucion)\b/.test(clean) &&
    !/\b(malla|materias|pensum|asignaturas)\b/.test(clean)
  ) {
    return {
      text: `${career.nombre} se imparte en el ${career.campus}, dura ${career.duracion} en modalidad ${career.modalidad.toLowerCase()}, comprende ${career.creditos} créditos y ${career.asignaturas} asignaturas oficiales (Resolución CES ${career.resolucionCES}), y otorga el título de ${career.titulo}.`,
      links,
      followUps: [...otherCareers, 'matriculas', 'horarios'],
      engine: 'nivel1-local',
      grounded: true,
    };
  }

  if (/\b(foto|fotos|imagen|figura|3d|ilustracion|visual|describe)\b/.test(clean)) {
    return {
      text: career.descripcionVisual,
      links,
      followUps: [...otherCareers, 'fotos'],
      engine: 'nivel1-local',
      grounded: true,
    };
  }

  if (/\b(malla|materias|pensum|asignaturas|basico|profesional|semestre)\b/.test(clean)) {
    return {
      text: `Malla curricular de ${career.nombre} (${career.duracion}, ${career.creditos} créditos, CES ${career.resolucionCES}): ${career.mallaBasico} ${career.mallaProfesional} ${career.mallaTitulacion}`,
      links,
      followUps: [...otherCareers, 'horarios', 'matriculas'],
      engine: 'nivel1-local',
      grounded: true,
    };
  }

  // Respuesta completa por defecto para la carrera consultada
  return {
    text: `${career.resumen} ${career.campoLaboral}`,
    links,
    followUps: [...otherCareers, 'horarios', 'matriculas'],
    engine: 'nivel1-local',
    grounded: true,
  };
}

/** Guardrail LOPDP y control de dominio: rechaza datos privados/SGA y carreras ajenas sin alucinar */
function checkOutOfScopeGuardrail(clean: string): AssistantResponse | null {
  if (
    /\b(contrasena|clave|password|notas|calificaciones|promedio|mi sga|cuenta del sga|expediente|cedula|celular personal|numero personal)\b/.test(
      clean
    ) ||
    (/\bsga\b/.test(clean) && /\b(mis|mi|nota|clave|acceso|entrar|ingresar|recuperar|ver)\b/.test(clean))
  ) {
    return {
      text: 'No dispongo de ese dato porque este asistente opera de forma anónima (LOPDP) y no tiene acceso a contraseñas, calificaciones ni cuentas privadas del SGA. Para soporte institucional escribe a ingenierias@uti.edu.ec.',
      links: [
        { label: 'Escribir a secretaría', href: 'mailto:ingenierias@uti.edu.ec' },
        { label: 'Trámites Estudiantiles', href: '/tramites' },
      ],
      followUps: ['horarios', 'matriculas', 'contacto'],
      engine: 'nivel1-local',
      grounded: true,
    };
  }
  if (
    /\b(medicina|veterinaria|derecho|psicologia|arquitectura|enfermeria|odontologia|administracion de empresas|contabilidad)\b/.test(
      clean
    )
  ) {
    return {
      text: 'No dispongo de ese dato en esta facultad: la Facultad de Ingenierías en Campus Quito ofrece únicamente Ingeniería en Tecnologías de la Información, Ingeniería Industrial e Ingeniería Eléctrica. Para otras facultades escribe a ingenierias@uti.edu.ec.',
      links: [
        { label: 'Ver las 3 ingenierías', href: '/carreras' },
        { label: 'Escribir a secretaría', href: 'mailto:ingenierias@uti.edu.ec' },
      ],
      followUps: ['ti', 'industrial', 'electrica'],
      engine: 'nivel1-local',
      grounded: true,
    };
  }
  return null;
}

/** Nivel 1: Motor determinista local con resolución específica de las 3 carreras y puntuación por palabras completas */
export function resolveLocalQuery(rawQuery: string): {
  topic: AssistantTopic | null;
  careerResponse: AssistantResponse | null;
  score: number;
} {
  const clean = normalizeText(rawQuery);
  if (!clean) return { topic: null, careerResponse: null, score: 0 };

  // 0. Guardrail de privacidad (LOPDP) y límites de dominio
  const guardrail = checkOutOfScopeGuardrail(clean);
  if (guardrail) {
    return { topic: null, careerResponse: guardrail, score: 15 };
  }

  // 1. Resolver primero intenciones específicas sobre cualquiera de las 3 ingenierías
  const careerResponse = resolveCareerIntent(clean);
  if (careerResponse) {
    return { topic: null, careerResponse, score: 12 };
  }

  // 2. Resolver trámites, fotos, videos, documentos, accesibilidad y contacto con coincidencia exacta de palabras
  let bestTopic: AssistantTopic | null = null;
  let bestScore = 0;

  for (const topic of Object.values(TOPICS)) {
    if (topic.id === 'ti' || topic.id === 'industrial' || topic.id === 'electrica') continue;
    let score = 0;
    if (clean === topic.id) score += 10;
    for (const kw of topic.keywords) {
      const nkw = normalizeText(kw);
      const rx = new RegExp(`\\b${nkw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`);
      if (rx.test(clean)) {
        score += nkw.includes(' ') ? 7 : Math.max(3, Math.min(6, nkw.length / 2));
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestTopic = topic;
    }
  }

  return { topic: bestScore >= 3 ? bestTopic : null, careerResponse: null, score: bestScore };
}

/** Construye los fragmentos oficiales (RAG ligero) de las 3 carreras, 6 trámites y documentos para el Nivel 2 */
function buildRagContext(rawQuery: string): string {
  const clean = normalizeText(rawQuery);
  const chunks: string[] = [
    `Carreras oficiales Campus Quito: ${carrerasResumen}.`,
    `TI: ${CAREER_DETAILS.ti.resumen} ${CAREER_DETAILS.ti.mallaBasico} ${CAREER_DETAILS.ti.mallaProfesional} ${CAREER_DETAILS.ti.mallaTitulacion} ${CAREER_DETAILS.ti.campoLaboral} ${CAREER_DETAILS.ti.laboratoriosSoftware}`,
    `Industrial: ${CAREER_DETAILS.industrial.resumen} ${CAREER_DETAILS.industrial.mallaBasico} ${CAREER_DETAILS.industrial.mallaProfesional} ${CAREER_DETAILS.industrial.mallaTitulacion} ${CAREER_DETAILS.industrial.campoLaboral} ${CAREER_DETAILS.industrial.laboratoriosSoftware}`,
    `Eléctrica: ${CAREER_DETAILS.electrica.resumen} ${CAREER_DETAILS.electrica.mallaBasico} ${CAREER_DETAILS.electrica.mallaProfesional} ${CAREER_DETAILS.electrica.mallaTitulacion} ${CAREER_DETAILS.electrica.campoLaboral} ${CAREER_DETAILS.electrica.laboratoriosSoftware}`,
    `Trámites oficiales: ${tramitesResumen}.`,
    `Titulación: ${TOPICS.titulacion.answer}`,
    `Faltas: ${TOPICS.faltas.answer}`,
    `Prácticas y Vinculación: ${TOPICS.practicas.answer}`,
    `Documentos oficiales: ${TOPICS.documentos.answer}`,
    `Contacto oficial: ${FACULTAD_INFO.correo} | Teléfono: ${FACULTAD_INFO.telefono} | Dirección: ${FACULTAD_INFO.direccion}.`,
  ];
  const local = resolveLocalQuery(clean);
  if (local.careerResponse) chunks.unshift(`Respuesta directa verificada: ${local.careerResponse.text}`);
  else if (local.topic) chunks.unshift(`Ficha principal (${local.topic.label}): ${local.topic.answer}`);
  return chunks.join('\n');
}

const FALLBACK_RESPONSE: AssistantResponse = {
  text: 'No dispongo de ese dato en la base verificada de la Facultad de Ingenierías. Puedes preguntarme por Ingeniería en TI, Ingeniería Industrial, Ingeniería Eléctrica, sus mallas, créditos, resoluciones CES, laboratorios, fotos del portal o los 6 trámites, o escribir a ingenierias@uti.edu.ec.',
  links: [
    { label: 'Ingeniería en TI', href: '/carreras/ingenieria-ti' },
    { label: 'Ingeniería Industrial', href: '/carreras/ingenieria-industrial' },
    { label: 'Ingeniería Eléctrica', href: '/carreras/ingenieria-electrica' },
    { label: 'Trámites Estudiantiles', href: '/tramites' },
  ],
  followUps: ENTRY_TOPICS,
  engine: 'nivel1-local',
  grounded: true,
};

/**
 * Resolución Híbrida (Nivel 1 Local + Nivel 2 Proxy Serverless RAG)
 */
export async function resolveHybridQuery(rawQuery: string): Promise<AssistantResponse> {
  const local = resolveLocalQuery(rawQuery);
  const proxyUrl =
    typeof import.meta !== 'undefined' && (import.meta as any).env?.PUBLIC_ASSISTANT_PROXY_URL
      ? String((import.meta as any).env.PUBLIC_ASSISTANT_PROXY_URL).trim()
      : '';

  if (proxyUrl) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4500);
    try {
      const res = await fetch(proxyUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          query: rawQuery.trim().slice(0, 320),
          context: buildRagContext(rawQuery),
          temperature: 0.15,
        }),
      });
      clearTimeout(timeoutId);
      if (res.ok) {
        const data = await res.json();
        if (data && typeof data.answer === 'string' && data.answer.trim()) {
          return {
            text: data.answer.trim(),
            links:
              local.careerResponse?.links ??
              local.topic?.links ?? [{ label: 'Carreras y Trámites', href: '/carreras' }],
            followUps: local.careerResponse?.followUps ?? local.topic?.followUps ?? ENTRY_TOPICS,
            engine: 'nivel2-rag',
            grounded: true,
          };
        }
      }
    } catch {
      clearTimeout(timeoutId);
    }
  }

  if (local.careerResponse) {
    return local.careerResponse;
  }

  if (local.topic) {
    return {
      text: local.topic.answer,
      links: local.topic.links,
      followUps: local.topic.followUps ?? ENTRY_TOPICS,
      engine: 'nivel1-local',
      grounded: true,
    };
  }

  return FALLBACK_RESPONSE;
}
