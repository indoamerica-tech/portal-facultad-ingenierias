import { CARRERAS, TRAMITES } from './site';

/* ============================================================
   BASE DE CONOCIMIENTO Y MOTOR HÍBRIDO DEL ASISTENTE IA
   ------------------------------------------------------------
   Capa 3 (Motor Híbrido) + Capa 4 (Fuente Única site.ts):
   - Nivel 1 (Local Determinista): 0 ms, costo $0, fallback seguro.
   - Nivel 2 (Proxy Serverless + RAG Ligero): opcional vía variable
     PUBLIC_ASSISTANT_PROXY_URL, con grounding estricto (T <= 0.2),
     timeout de seguridad y degradación automática al Nivel 1.
   - Cumplimiento LOPDP: consultas 100 % anónimas sin SGA ni audios.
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

const carrerasResumen = CARRERAS.map(
  (c) => `${c.nombre} (${c.duracion}, ${c.modalidad.toLowerCase()})`
).join(', ');

const tramitesResumen = TRAMITES.map((t) => `${t.nombre} (${t.duracion})`).join(', ');

export const TOPICS: Record<string, AssistantTopic> = {
  carreras: {
    id: 'carreras',
    label: 'Carreras de ingeniería',
    voicePrompt: '¿Qué carreras ofrece la facultad en Quito?',
    keywords: ['carrera', 'carreras', 'oferta', 'oferta academica', 'estudiar', 'ingenierias', 'que carreras'],
    answer: `La Facultad de Ingenierías ofrece tres carreras oficiales en el Campus Quito: ${carrerasResumen}. Puedes pedirme el resumen de la malla curricular de cualquiera de ellas.`,
    links: [{ label: 'Ver todas las carreras', href: '/carreras' }],
    followUps: ['industrial', 'ti', 'electrica'],
  },
  industrial: {
    id: 'industrial',
    label: 'Malla de Industrial',
    voicePrompt: 'Léeme la malla curricular de Ingeniería Industrial',
    keywords: [
      'industrial',
      'malla industrial',
      'ingenieria industrial',
      'malla de industrial',
      'leeme la malla de industrial',
      'lean',
      'procesos',
      'operaciones',
      'calidad',
      'logistica',
    ],
    answer:
      'Resumen de la malla: Ingeniería Industrial dura 9 semestres en Campus Quito (modalidad presencial y semipresencial). Se enfoca en optimización de procesos productivos, Lean manufacturing, investigación de operaciones, logística y gestión de calidad.',
    links: [{ label: 'Malla y perfil de Industrial', href: '/carreras/ingenieria-industrial' }],
    followUps: ['horarios', 'matriculas', 'contacto'],
  },
  ti: {
    id: 'ti',
    label: 'Malla de TI',
    voicePrompt: 'Léeme la malla curricular de Tecnologías de la Información',
    keywords: [
      'ti',
      'tecnologias de la informacion',
      'malla ti',
      'malla de ti',
      'malla de tecnologias',
      'leeme la malla de ti',
      'sistemas',
      'redes',
      'computacion',
      'ciberseguridad',
      'ciencia de datos',
      'software',
    ],
    answer:
      'Resumen de la malla: Ingeniería en Tecnologías de la Información dura 8 semestres en Campus Quito (modalidad presencial). Forma en ciberseguridad, redes de datos, ciencia de datos y desarrollo de software para infraestructura digital.',
    links: [{ label: 'Malla y perfil de TI', href: '/carreras/ingenieria-ti' }],
    followUps: ['horarios', 'matriculas', 'contacto'],
  },
  electrica: {
    id: 'electrica',
    label: 'Malla de Eléctrica',
    voicePrompt: 'Léeme la malla curricular de Ingeniería Eléctrica',
    keywords: [
      'electrica',
      'malla electrica',
      'ingenieria electrica',
      'malla de electrica',
      'leeme la malla de electrica',
      'potencia',
      'energia',
      'redes electricas',
      'renovables',
    ],
    answer:
      'Resumen de la malla: Ingeniería Eléctrica dura 9 semestres en Campus Quito (modalidad presencial). Se especializa en sistemas de potencia, energías renovables, automatización y redes eléctricas inteligentes.',
    links: [{ label: 'Malla y perfil de Eléctrica', href: '/carreras/ingenieria-electrica' }],
    followUps: ['horarios', 'matriculas', 'contacto'],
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
      'Descripción semántica de contenido visual: el portal presenta fotografías de estudiantes de la Facultad de Ingenierías en actividades académicas del Campus Quito, laboratorios de cómputo y redes, talleres de automatización industrial e ilustraciones tridimensionales representativas de cada carrera.',
    links: [{ label: 'Explorar carreras y campus', href: '/carreras' }],
    followUps: ['videos', 'carreras', 'contacto'],
  },
  videos: {
    id: 'videos',
    label: 'Videos y multimedia',
    voicePrompt: 'Describe los recursos audiovisuales y eventos de la facultad',
    keywords: ['video', 'videos', 'audiovisual', 'multimedia', 'recorrido', 'ingeniax', 'eventos'],
    answer:
      'Contenido audiovisual: la facultad difunde cápsulas informativas y testimonios estudiantiles sobre proyectos de vinculación comunitaria, ferias tecnológicas INGENIAX y prácticas en laboratorios especializados.',
    links: [{ label: 'Ver carreras y novedades', href: '/carreras' }],
    followUps: ['fotos', 'carreras'],
  },
  documentos: {
    id: 'documentos',
    label: 'Resumen de documentos',
    voicePrompt: '¿Qué documentos y reglamentos puedes resumirme?',
    keywords: ['documento', 'documentos', 'reglamento', 'reglamentos', 'normativa', 'manual', 'guia', 'resumen'],
    answer: `Puedo resumirte en audio claro las mallas de las 3 carreras y los 6 trámites oficiales: ${tramitesResumen}. Solo dime qué trámite o carrera necesitas.`,
    links: [
      { label: 'Trámites y Reglamentos', href: '/tramites' },
      { label: 'Oferta de Carreras', href: '/carreras' },
    ],
    followUps: ['titulacion', 'faltas', 'industrial'],
  },
  matriculas: {
    id: 'matriculas',
    label: '¿Cómo me matriculo?',
    voicePrompt: '¿Cómo funciona el proceso de matrículas?',
    keywords: ['matricula', 'matricularme', 'ordinaria', 'extraordinaria', 'pago', 'inscripcion', 'arancel'],
    answer:
      'Existen matrículas ordinarias, extraordinarias y especiales. El trámite toma de 3 a 5 días y requiere estar al día en pagos y sin novedades académicas pendientes.',
    links: [{ label: 'Proceso de matrícula', href: '/tramites/matriculas' }],
    followUps: ['horarios', 'faltas'],
  },
  horarios: {
    id: 'horarios',
    label: 'Consultar horarios',
    voicePrompt: '¿Cómo consulto mis horarios de clases?',
    keywords: ['horario', 'horarios', 'clases', 'aulas', 'paralelo', 'cruce', 'materias'],
    answer:
      'Los horarios se publican por carrera, nivel y paralelo al inicio de cada periodo académico. Si tienes un cruce de asignaturas, puedes solicitar ajuste antes del cierre de matrículas.',
    links: [{ label: 'Horarios académicos', href: '/tramites/horarios' }],
    followUps: ['matriculas', 'contacto'],
  },
  titulacion: {
    id: 'titulacion',
    label: 'Requisitos de titulación',
    voicePrompt: '¿Cuáles son las modalidades de titulación?',
    keywords: ['titulacion', 'grado', 'titularme', 'complexivo', 'tesis', 'integracion curricular', 'articulo'],
    answer:
      'Existen tres modalidades de titulación: Trabajo de Integración Curricular, Examen Complexivo y Artículo Científico. El trámite dura aproximadamente un semestre desde su registro oficial.',
    links: [{ label: 'Trámite de titulación', href: '/tramites/titulacion' }],
    followUps: ['practicas', 'contacto'],
  },
  faltas: {
    id: 'faltas',
    label: 'Justificar una falta',
    voicePrompt: '¿Cómo justifico una inasistencia o falta?',
    keywords: ['falta', 'faltas', 'justificar', 'inasistencia', 'medico', 'permiso', 'certificado', '72'],
    answer:
      'Dispones de 72 horas hábiles desde la inasistencia para ingresar la solicitud oficial de justificación acompañada del respaldo (certificado médico o calamidad doméstica).',
    links: [{ label: 'Justificación de faltas', href: '/tramites/justificacion-faltas' }],
    followUps: ['matriculas', 'contacto'],
  },
  practicas: {
    id: 'practicas',
    label: 'Prácticas y vinculación',
    voicePrompt: '¿Cuántas horas son de prácticas y vinculación?',
    keywords: ['practicas', 'pasantias', 'vinculacion', 'horas', 'convenio', 'comunitario', '240', '160'],
    answer:
      'Se requieren 240 horas de prácticas preprofesionales y 160 horas de vinculación con la sociedad en instituciones con convenio vigente, respaldadas mediante informe final.',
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
  'industrial',
  'ti',
  'electrica',
  'fotos',
  'horarios',
  'titulacion',
  'faltas',
  'practicas',
];

export const VOICE_QUICK_TOPICS = ['industrial', 'horarios', 'fotos', 'titulacion'];

export function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[¿?¡!.,;:()"]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Nivel 1: Motor determinista local con puntuación por coincidencia semántica */
export function resolveLocalQuery(rawQuery: string): { topic: AssistantTopic | null; score: number } {
  const clean = normalizeText(rawQuery);
  if (!clean) return { topic: null, score: 0 };

  let bestTopic: AssistantTopic | null = null;
  let bestScore = 0;

  for (const topic of Object.values(TOPICS)) {
    let score = 0;
    if (clean === topic.id) score += 10;
    for (const kw of topic.keywords) {
      const nkw = normalizeText(kw);
      if (clean.includes(nkw)) {
        // Frases más largas obtienen mayor peso para desambiguar
        score += nkw.includes(' ') ? 6 : Math.max(2, Math.min(5, nkw.length / 2));
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestTopic = topic;
    }
  }

  return { topic: bestScore >= 2 ? bestTopic : null, score: bestScore };
}

/** Construye los fragmentos oficiales (RAG ligero) para el Nivel 2 sin incluir datos personales */
function buildRagContext(rawQuery: string): string {
  const { topic } = resolveLocalQuery(rawQuery);
  const chunks: string[] = [
    `Carreras oficiales Campus Quito: ${carrerasResumen}.`,
    `Trámites oficiales: ${tramitesResumen}.`,
    'Contacto oficial: ingenierias@uti.edu.ec | Teléfono: (02) 382 6970 | Dirección: Machala y Sabanilla, Quito.',
  ];
  if (topic) {
    chunks.unshift(`Ficha principal (${topic.label}): ${topic.answer}`);
  }
  return chunks.join('\n');
}

const FALLBACK_RESPONSE: AssistantResponse = {
  text: 'No dispongo de ese dato en la base verificada de la Facultad de Ingenierías. Para evitar información imprecisa, puedes consultar las secciones oficiales de Carreras y Trámites o escribir directamente a ingenierias@uti.edu.ec.',
  links: [
    { label: 'Explorar Carreras', href: '/carreras' },
    { label: 'Trámites Estudiantiles', href: '/tramites' },
    { label: 'Escribir a secretaría', href: 'mailto:ingenierias@uti.edu.ec' },
  ],
  followUps: ENTRY_TOPICS,
  engine: 'nivel1-local',
  grounded: true,
};

/**
 * Resolución Híbrida (Nivel 1 Local + Nivel 2 Proxy Serverless RAG)
 * - Si el Nivel 2 está configurado vía PUBLIC_ASSISTANT_PROXY_URL, consulta con timeout seguro.
 * - Si no está configurado o falla la red, degrada automáticamente al Nivel 1 local (0 ms, costo $0).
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
            links: local.topic?.links ?? [{ label: 'Trámites y Carreras', href: '/tramites' }],
            followUps: local.topic?.followUps ?? ENTRY_TOPICS,
            engine: 'nivel2-rag',
            grounded: true,
          };
        }
      }
    } catch {
      clearTimeout(timeoutId);
      // Fallback automático y silencioso al Nivel 1 determinista
    }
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
