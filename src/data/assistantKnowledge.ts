import { CARRERAS, TRAMITES } from './site';

/* ============================================================
   BASE DE CONOCIMIENTO Y MOTOR HÍBRIDO DEL ASISTENTE IA
   ------------------------------------------------------------
   Capa 3 (Motor Híbrido) + Capa 4 (Fuente Única site.ts + fichas
   oficiales de las 3 carreras del Campus Quito):
   - Ingeniería en Tecnologías de la Información (TI)
   - Ingeniería Industrial
   - Ingeniería Eléctrica
   - 6 trámites estudiantiles + FAQ + mediación visual/multimedia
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
  resumen: string;
  perfil: string;
  mallaBasico: string;
  mallaProfesional: string;
  mallaTitulacion: string;
  campoLaboral: string;
  descripcionVisual: string;
  patterns: RegExp[];
}

const CAREER_DETAILS: Record<'ti' | 'industrial' | 'electrica', CareerDetail> = {
  ti: {
    id: 'ti',
    nombre: 'Ingeniería en Tecnologías de la Información',
    href: '/carreras/ingenieria-ti',
    duracion: '8 semestres',
    modalidad: 'Presencial',
    campus: 'Campus Quito',
    titulo: 'Ingeniero/a en Tecnologías de la Información',
    resumen:
      'Ingeniería en Tecnologías de la Información dura 8 semestres en modalidad presencial en el Campus Quito. Lidera la transformación digital mediante bases de datos, redes de telecomunicación, ciencia de datos y ciberseguridad empresarial.',
    perfil:
      'Perfil profesional de Tecnologías de la Información: el graduado es capaz de proteger activos digitales y datos corporativos mediante ciberseguridad, y de diseñar y administrar conectividad y sistemas de red empresariales.',
    mallaBasico: 'Nivel Básico (semestres 1 a 3): Fundamentos de Redes, Sistemas Operativos y Arquitectura de Computadores.',
    mallaProfesional:
      'Nivel Profesional (semestres 4 a 6): Administración de Servidores, Seguridad de la Información, Bases de Datos Avanzadas y Auditoría Informática.',
    mallaTitulacion:
      'Nivel de Titulación (semestres 7 a 8): Gobernanza de TI, Cloud Computing y Trabajo de Titulación.',
    campoLaboral:
      'Campo laboral de Tecnologías de la Información: Departamentos de TI y dirección tecnológica (CTO), Consultoría en Ciberseguridad, Administración de Redes y Soporte Corporativo Avanzado.',
    descripcionVisual:
      'Ilustración 3D y visual de Tecnologías de la Información: muestra un rack de servidores, una red de nodos con flujo de datos y un escudo de ciberseguridad, junto a los laboratorios de cómputo y redes del Campus Quito.',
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
      /\bsoftware\b/,
      /\bciencia de datos\b/,
      /\bcomputacion\b/,
      /\bauditoria informatica\b/,
    ],
  },
  industrial: {
    id: 'industrial',
    nombre: 'Ingeniería Industrial',
    href: '/carreras/ingenieria-industrial',
    duracion: '9 semestres',
    modalidad: 'Presencial y Semipresencial',
    campus: 'Campus Quito',
    titulo: 'Ingeniero/a Industrial',
    resumen:
      'Ingeniería Industrial dura 9 semestres en modalidad presencial y semipresencial en el Campus Quito. Optimiza procesos productivos, cadenas de suministro, Lean manufacturing, investigación de operaciones y gestión de calidad.',
    perfil:
      'Perfil profesional de Ingeniería Industrial: el graduado es capaz de optimizar procesos para mejorar la eficiencia en manufactura y servicios, y de gestionar equipos multidisciplinarios bajo normas de seguridad industrial.',
    mallaBasico:
      'Nivel Básico (semestres 1 a 3): Matemáticas Aplicadas, Física Industrial, Estadística Descriptiva y Dibujo Técnico.',
    mallaProfesional:
      'Nivel Profesional (semestres 4 a 7): Investigación de Operaciones, Control de Calidad, Gestión de la Producción, y Logística y Supply Chain.',
    mallaTitulacion:
      'Nivel de Titulación (semestres 8 a 9): Formulación de Proyectos, Gestión Ambiental Industrial y Trabajo de Titulación.',
    campoLaboral:
      'Campo laboral de Ingeniería Industrial: Gerencia de Operaciones, Consultoría de Calidad, Logística y Distribución, y Seguridad Industrial.',
    descripcionVisual:
      'Ilustración 3D y visual de Ingeniería Industrial: muestra un brazo robótico que mueve cajas por una banda transportadora con engranajes, junto a los talleres de automatización y simulación industrial del Campus Quito.',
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
    ],
  },
  electrica: {
    id: 'electrica',
    nombre: 'Ingeniería Eléctrica',
    href: '/carreras/ingenieria-electrica',
    duracion: '9 semestres',
    modalidad: 'Presencial',
    campus: 'Campus Quito',
    titulo: 'Ingeniero/a Eléctrico',
    resumen:
      'Ingeniería Eléctrica dura 9 semestres en modalidad presencial en el Campus Quito. Diseña, implementa y gestiona sistemas de generación, transmisión y distribución de energía eléctrica, redes inteligentes y energías renovables.',
    perfil:
      'Perfil profesional de Ingeniería Eléctrica: el graduado es capaz de proyectar y mantener redes de alta y media tensión en sistemas de potencia, e integrar energías renovables limpias a la matriz energética nacional.',
    mallaBasico:
      'Nivel Básico (semestres 1 a 3): Circuitos Eléctricos I y II, Física y Electromagnetismo, y Matemáticas Avanzadas.',
    mallaProfesional:
      'Nivel Profesional (semestres 4 a 7): Máquinas Eléctricas, Sistemas de Transmisión, Instalaciones Industriales y Protecciones Eléctricas.',
    mallaTitulacion:
      'Nivel de Titulación (semestres 8 a 9): Gestión Energética, Diseño de Subestaciones y Trabajo de Titulación.',
    campoLaboral:
      'Campo laboral de Ingeniería Eléctrica: Empresas Eléctricas, Proyectos Hidroeléctricos, Consultoría Energética e Industria y Manufactura.',
    descripcionVisual:
      'Ilustración 3D y visual de Ingeniería Eléctrica: muestra una torre de alta tensión con líneas energizadas, un aerogenerador y un panel solar, representando la generación limpia y las redes eléctricas inteligentes.',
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
    ],
  },
};

const carrerasResumen = CARRERAS.map(
  (c) => `${c.nombre} (${c.duracion}, ${c.modalidad.toLowerCase()})`
).join('; ');

const tramitesResumen = TRAMITES.map((t) => `${t.nombre} (${t.duracion})`).join(', ');

export const TOPICS: Record<string, AssistantTopic> = {
  carreras: {
    id: 'carreras',
    label: 'Las 3 ingenierías',
    voicePrompt: '¿Qué carreras de ingeniería ofrece la facultad en Quito?',
    keywords: ['carrera', 'carreras', 'oferta', 'oferta academica', 'estudiar', 'ingenierias', 'que carreras', 'todas las ingenierias', 'facultad'],
    answer: `La Facultad de Ingenierías ofrece tres carreras oficiales en el Campus Quito: ${carrerasResumen}. Puedes preguntarme por la malla curricular, materias, perfil profesional, duración o campo laboral de cualquiera de las tres.`,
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
    keywords: ['video', 'videos', 'audiovisual', 'multimedia', 'recorrido', 'ingeniax', 'eventos'],
    answer:
      'Contenido audiovisual: la facultad difunde cápsulas informativas y testimonios estudiantiles sobre proyectos de vinculación comunitaria, ferias tecnológicas INGENIAX y prácticas en laboratorios especializados de las tres ingenierías.',
    links: [{ label: 'Ver carreras y novedades', href: '/carreras' }],
    followUps: ['fotos', 'carreras'],
  },
  documentos: {
    id: 'documentos',
    label: 'Resumen de documentos',
    voicePrompt: '¿Qué documentos y reglamentos puedes resumirme?',
    keywords: ['documento', 'documentos', 'reglamento', 'reglamentos', 'normativa', 'manual', 'guia', 'resumen'],
    answer: `Puedo resumirte en audio claro las mallas curriculares completas de las 3 ingenierías (TI, Industrial y Eléctrica) y los 6 trámites oficiales: ${tramitesResumen}. Solo dime qué carrera o trámite necesitas.`,
    links: [
      { label: 'Trámites y Reglamentos', href: '/tramites' },
      { label: 'Oferta de Carreras', href: '/carreras' },
    ],
    followUps: ['ti', 'industrial', 'electrica', 'titulacion'],
  },
  matriculas: {
    id: 'matriculas',
    label: '¿Cómo me matriculo?',
    voicePrompt: '¿Cómo funciona el proceso de matrículas?',
    keywords: ['matricula', 'matriculas', 'matricularme', 'ordinaria', 'extraordinaria', 'pago', 'inscripcion', 'arancel'],
    answer:
      'Existen matrículas ordinarias, extraordinarias y especiales. El trámite toma de 3 a 5 días y requiere estar al día en pagos y sin novedades académicas pendientes.',
    links: [{ label: 'Proceso de matrícula', href: '/tramites/matriculas' }],
    followUps: ['horarios', 'faltas', 'carreras'],
  },
  horarios: {
    id: 'horarios',
    label: 'Consultar horarios',
    voicePrompt: '¿Cómo consulto mis horarios de clases?',
    keywords: ['horario', 'horarios', 'clases', 'aulas', 'paralelo', 'cruce'],
    answer:
      'Los horarios se publican por carrera, nivel y paralelo al inicio de cada periodo académico. Si tienes un cruce de asignaturas, puedes solicitar ajuste antes del cierre de matrículas.',
    links: [{ label: 'Horarios académicos', href: '/tramites/horarios' }],
    followUps: ['matriculas', 'contacto', 'carreras'],
  },
  titulacion: {
    id: 'titulacion',
    label: 'Requisitos de titulación',
    voicePrompt: '¿Cuáles son las modalidades de titulación?',
    keywords: ['titulacion', 'grado', 'titularme', 'graduarme', 'complexivo', 'tesis', 'integracion curricular', 'articulo'],
    answer:
      'Existen tres modalidades de titulación para todas las carreras de la facultad: Trabajo de Integración Curricular, Examen Complexivo y Artículo Científico. El trámite dura aproximadamente un semestre desde su registro oficial.',
    links: [{ label: 'Trámite de titulación', href: '/tramites/titulacion' }],
    followUps: ['practicas', 'contacto', 'carreras'],
  },
  faltas: {
    id: 'faltas',
    label: 'Justificar una falta',
    voicePrompt: '¿Cómo justifico una inasistencia o falta?',
    keywords: ['falta', 'faltas', 'justificar', 'inasistencia', 'medico', 'permiso', 'certificado', '72 horas'],
    answer:
      'Dispones de 72 horas hábiles desde la inasistencia para ingresar la solicitud oficial de justificación acompañada del respaldo (certificado médico o calamidad doméstica).',
    links: [{ label: 'Justificación de faltas', href: '/tramites/justificacion-faltas' }],
    followUps: ['matriculas', 'contacto'],
  },
  practicas: {
    id: 'practicas',
    label: 'Prácticas y vinculación',
    voicePrompt: '¿Cuántas horas son de prácticas y vinculación?',
    keywords: ['practica', 'practicas', 'pasantia', 'pasantias', 'vinculacion', 'horas', 'convenio', 'comunitario', '240', '160'],
    answer:
      'En las tres carreras de la facultad se requieren 240 horas de prácticas preprofesionales y 160 horas de vinculación con la sociedad en instituciones con convenio vigente, respaldadas mediante informe final.',
    links: [
      { label: 'Prácticas preprofesionales', href: '/tramites/practicas' },
      { label: 'Vinculación con la sociedad', href: '/tramites/vinculacion' },
    ],
    followUps: ['titulacion', 'contacto'],
  },
  contacto: {
    id: 'contacto',
    label: 'Contacto y atención',
    voicePrompt: '¿Cuál es el correo, teléfono y dirección de la facultad?',
    keywords: ['contacto', 'telefono', 'correo', 'ubicacion', 'direccion', 'secretaria', 'atencion'],
    answer:
      'Puedes escribir a ingenierias@uti.edu.ec o llamar al (02) 382 6970. La Facultad de Ingenierías en Quito está ubicada en Machala y Sabanilla, sector Quito norte, con atención de lunes a viernes de 08:00 a 17:00.',
    links: [
      { label: 'Enviar correo a secretaría', href: 'mailto:ingenierias@uti.edu.ec' },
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
    const asksDuracion = /\b(duracion|dura|semestres|anos|modalidad)\b/.test(clean);

    let text = TOPICS.carreras.answer;
    if (asksDuracion) {
      text =
        'Duración y modalidades en Campus Quito: Tecnologías de la Información dura 8 semestres (presencial); Ingeniería Industrial dura 9 semestres (presencial y semipresencial); e Ingeniería Eléctrica dura 9 semestres (presencial).';
    } else if (asksCampo) {
      text =
        'Campos laborales por carrera: TI trabaja en ciberseguridad, redes y dirección tecnológica; Industrial en gerencia de operaciones, calidad, logística y seguridad industrial; y Eléctrica en empresas eléctricas, proyectos hidroeléctricos, consultoría energética e industria.';
    } else if (asksMalla) {
      text =
        'Las tres carreras cuentan con malla curricular dividida en Nivel Básico, Profesional y de Titulación: TI (8 semestres: redes, seguridad, bases de datos y cloud), Industrial (9 semestres: operaciones, calidad, logística y proyectos) y Eléctrica (9 semestres: circuitos, máquinas eléctricas, transmisión y subestaciones). Dime cuál carrera quieres que te lea en detalle.';
    }
    return {
      text,
      links: TOPICS.carreras.links,
      followUps: ['ti', 'industrial', 'electrica'],
      engine: 'nivel1-local',
      grounded: true,
    };
  }

  // Si no nombró ninguna carrera explícita, pero está dentro de la página de una carrera y pregunta por malla/campo/perfil/duración
  const asksCareerAspect =
    /\b(malla|materias|pensum|asignaturas|campo laboral|trabajo|trabajar|empleo|perfil|competencias|duracion|dura|semestres|modalidad|titulo)\b/.test(
      clean
    );
  const career = matchedCareers.length === 1 ? matchedCareers[0] : asksCareerAspect ? getCurrentPageCareer() : null;
  if (!career) return null;

  const otherCareers = (['ti', 'industrial', 'electrica'] as const).filter((id) => id !== career.id);
  const links: AssistantLink[] = [{ label: `Ir a ${career.nombre}`, href: career.href }];

  if (/\b(campo laboral|trabajo|trabajar|salidas|empleo|donde trabajo)\b/.test(clean)) {
    return {
      text: career.campoLaboral,
      links,
      followUps: [...otherCareers, 'horarios', 'matriculas'],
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

  if (/\b(duracion|dura|semestres|anos|modalidad|campus|titulo|presencial|semipresencial)\b/.test(clean) && !/\b(malla|materias|pensum|asignaturas)\b/.test(clean)) {
    return {
      text: `${career.nombre} se imparte en el ${career.campus}, tiene una duración de ${career.duracion} en modalidad ${career.modalidad.toLowerCase()}, y otorga el título de ${career.titulo}.`,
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
      text: `Malla curricular de ${career.nombre} (${career.duracion}, ${career.modalidad.toLowerCase()}): ${career.mallaBasico} ${career.mallaProfesional} ${career.mallaTitulacion}`,
      links,
      followUps: [...otherCareers, 'horarios', 'matriculas'],
      engine: 'nivel1-local',
      grounded: true,
    };
  }

  // Respuesta completa por defecto para la carrera consultada
  return {
    text: `${career.resumen} ${career.perfil} ${career.campoLaboral}`,
    links,
    followUps: [...otherCareers, 'horarios', 'matriculas'],
    engine: 'nivel1-local',
    grounded: true,
  };
}

/** Guardrail LOPDP y control de dominio: rechaza datos privados/SGA y carreras ajenas sin alucinar */
function checkOutOfScopeGuardrail(clean: string): AssistantResponse | null {
  if (/\b(contrasena|clave|password|notas|calificaciones|promedio|sga|expediente|cedula|celular personal|numero personal)\b/.test(clean)) {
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
  if (/\b(medicina|veterinaria|derecho|psicologia|arquitectura|enfermeria|odontologia|administracion de empresas|contabilidad)\b/.test(clean)) {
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

  // 2. Resolver trámites, fotos, videos, documentos y contacto con coincidencia exacta de palabras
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

/** Construye los fragmentos oficiales (RAG ligero) de las 3 carreras y 6 trámites para el Nivel 2 */
function buildRagContext(rawQuery: string): string {
  const clean = normalizeText(rawQuery);
  const chunks: string[] = [
    `Carreras oficiales Campus Quito: ${carrerasResumen}.`,
    `TI: ${CAREER_DETAILS.ti.resumen} ${CAREER_DETAILS.ti.mallaBasico} ${CAREER_DETAILS.ti.mallaProfesional} ${CAREER_DETAILS.ti.mallaTitulacion} ${CAREER_DETAILS.ti.campoLaboral}`,
    `Industrial: ${CAREER_DETAILS.industrial.resumen} ${CAREER_DETAILS.industrial.mallaBasico} ${CAREER_DETAILS.industrial.mallaProfesional} ${CAREER_DETAILS.industrial.mallaTitulacion} ${CAREER_DETAILS.industrial.campoLaboral}`,
    `Eléctrica: ${CAREER_DETAILS.electrica.resumen} ${CAREER_DETAILS.electrica.mallaBasico} ${CAREER_DETAILS.electrica.mallaProfesional} ${CAREER_DETAILS.electrica.mallaTitulacion} ${CAREER_DETAILS.electrica.campoLaboral}`,
    `Trámites oficiales: ${tramitesResumen}.`,
    'Contacto oficial: ingenierias@uti.edu.ec | Teléfono: (02) 382 6970 | Dirección: Machala y Sabanilla, Quito.',
  ];
  const local = resolveLocalQuery(clean);
  if (local.careerResponse) chunks.unshift(`Respuesta directa verificada: ${local.careerResponse.text}`);
  else if (local.topic) chunks.unshift(`Ficha principal (${local.topic.label}): ${local.topic.answer}`);
  return chunks.join('\n');
}

const FALLBACK_RESPONSE: AssistantResponse = {
  text: 'No dispongo de ese dato en la base verificada de la Facultad de Ingenierías. Puedes preguntarme por Ingeniería en TI, Ingeniería Industrial, Ingeniería Eléctrica, sus mallas, campo laboral, fotos del portal o los 6 trámites, o escribir a ingenierias@uti.edu.ec.',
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
