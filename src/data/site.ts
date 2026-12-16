/* ============================================================
   FUENTE ÚNICA DE VERDAD — contenido oficial y estructurado del
   portal de la Facultad de Ingenierías (Universidad Indoamérica).
   Header, portada, carreras, trámites y el Asistente IA leen de
   aquí: cualquier cambio se propaga automáticamente a todo el sitio.

   ALCANCE (Campus Quito):
   · Las 3 carreras oficiales de la Facultad en Quito:
     Ingeniería Industrial, Tecnologías de la Información e
     Ingeniería Eléctrica (Electricidad).
   · Datos académicos verificados con registros oficiales de la
     Universidad Indoamérica (indoamerica.edu.ec) y resoluciones CES.
   ============================================================ */

export interface CarreraMallaNivel {
  unidad: string;
  semestres: string;
  materias: string[];
}

export interface CarreraCompetencia {
  icon: string;
  titulo: string;
  descripcion: string;
}

export interface Carrera {
  slug: string;
  nombre: string;
  nombreCorto: string;
  href: string;
  icon: string;
  color: string;
  campus: string;
  sedes: string;
  modalidad: string;
  duracion: string;
  niveles: number;
  creditos: number;
  asignaturas: number;
  resolucionCES: string;
  titulo: string;
  practicasHoras: number;
  vinculacionHoras: number;
  descripcion: string;
  descripcionLarga: string;
  destacados: string[];
  competencias: CarreraCompetencia[];
  malla: CarreraMallaNivel[];
  campoLaboral: string[];
  laboratorios: string[];
  software: string[];
  urlOficial: string;
}

export const FACULTAD_INFO = {
  universidad: 'Universidad Tecnológica Indoamérica',
  facultad: 'Facultad de Ingenierías',
  campus: 'Campus Quito',
  direccion: 'Machala y Sabanilla, sector Quito Norte, Quito, Ecuador',
  telefono: '(02) 382 6970',
  correo: 'ingenierias@uti.edu.ec',
  horario: 'Lunes a viernes, de 08:00 a 17:00',
  portalOficial: 'https://www.indoamerica.edu.ec/',
  medicoValidacion: {
    nombre: 'Dr. Juan Galindo',
    correo: 'juangalindo@uti.edu.ec',
    horarioPresencial: 'Sábados de 08:00 a 12:00 en campus',
  },
  secretariaTitulacion: {
    correos: ['blancatopon@uti.edu.ec', 'cristhianpalomino@uti.edu.ec'],
    tramiteFaltasAsignado: 'Sr. Christian Palomino',
    costoFalta: '$5.00 USD',
  },
};

export interface DocumentoOficial {
  titulo: string;
  descripcion: string;
  categoria: 'Normativa' | 'Titulación' | 'Carreras' | 'Herramienta';
  href: string;
  externo?: boolean;
}

export const DOCUMENTOS_OFICIALES: DocumentoOficial[] = [
  {
    titulo: 'Portal y Repositorio Legal Indoamérica',
    descripcion:
      'Estatutos, Reglamento de Régimen Académico Interno, normativa de titulación, prácticas preprofesionales y vinculación con la sociedad.',
    categoria: 'Normativa',
    href: 'https://www.indoamerica.edu.ec/',
    externo: true,
  },
  {
    titulo: 'Guía de Formatos Word y PDF (Titulación UTI)',
    descripcion: 'Lineamientos oficiales de maquetación y estructura para la entrega del Trabajo de Integración Curricular.',
    categoria: 'Titulación',
    href: 'https://n9.cl/ind-word-pdf',
    externo: true,
  },
  {
    titulo: 'Plantilla de Presentación de Defensa UTI',
    descripcion: 'Formato institucional oficial para predefensa y sustentación final ante el tribunal.',
    categoria: 'Titulación',
    href: 'https://tinyurl.com/plantilla-UTI',
    externo: true,
  },
  {
    titulo: 'Formato de Acta de Predefensa',
    descripcion: 'Documento oficial que debe remitirse firmado junto al tutor para solicitar fecha de defensa final.',
    categoria: 'Titulación',
    href: 'https://tinyurl.com/acta-predefensa',
    externo: true,
  },
  {
    titulo: 'Aplicativo Oficial FIRMA.EC',
    descripcion: 'Herramienta gubernamental obligatoria para generar y validar firmas electrónicas en documentos de titulación.',
    categoria: 'Herramienta',
    href: 'https://www.firmadigital.gob.ec/descargar-firmaec/',
    externo: true,
  },
];

export const CARRERAS: Carrera[] = [
  {
    slug: 'ingenieria-industrial',
    nombre: 'Ingeniería Industrial',
    nombreCorto: 'Industrial',
    href: '/carreras/ingenieria-industrial',
    icon: 'factory',
    color: 'var(--c-industrial)',
    campus: 'Quito',
    sedes: 'Quito y Ambato',
    modalidad: 'Presencial / Semipresencial',
    duracion: '8 semestres (4 años)',
    niveles: 8,
    creditos: 120,
    asignaturas: 46,
    resolucionCES: 'RPC-SO-33-No.644-2016',
    titulo: 'Ingeniero/a Industrial',
    practicasHoras: 240,
    vinculacionHoras: 160,
    descripcion:
      'Optimiza procesos, cadenas de suministro y sistemas productivos con enfoque en Industria 4.0, datos y calidad.',
    descripcionLarga:
      'Forma profesionales capaces de diseñar, simular y optimizar sistemas de manufactura inteligente y servicios integrando Lean Manufacturing, investigación de operaciones, logística, normas ISO 9001/14001 y analítica industrial.',
    destacados: ['Industria 4.0 y Lean', 'Investigación de operaciones', 'Calidad ISO 9001/14001'],
    competencias: [
      {
        icon: 'briefcase',
        titulo: 'Optimización de Procesos e Industria 4.0',
        descripcion:
          'Diseña y mejora líneas de manufactura y servicios aplicando Lean Manufacturing, simulación discreta y automatización.',
      },
      {
        icon: 'users',
        titulo: 'Gestión de Operaciones y Talento',
        descripcion:
          'Lidera equipos multidisciplinarios, planificación de la producción y ergonomía bajo normas de seguridad y salud ocupacional.',
      },
      {
        icon: 'shield',
        titulo: 'Calidad y Sostenibilidad Ambiental',
        descripcion:
          'Implementa sistemas integrados de gestión basados en normas ISO 9001, ISO 14001 e ISO 45001 orientados a la mejora continua.',
      },
      {
        icon: 'bar-chart',
        titulo: 'Logística y Cadena de Suministro',
        descripcion:
          'Optimiza inventarios, distribución y compras mediante investigación de operaciones, estadística aplicada y analítica de datos.',
      },
    ],
    malla: [
      {
        unidad: 'Unidad Básica',
        semestres: 'Semestres 1 a 3',
        materias: [
          'Matemáticas Aplicadas y Cálculo Diferencial e Integral',
          'Álgebra Lineal y Estadística Descriptiva e Inferencial',
          'Física Industrial y Mecánica Aplicada',
          'Química Industrial y Ciencia de los Materiales',
          'Dibujo Técnico y Diseño Asistido por Computador (CAD)',
          'Fundamentos de Administración y Contabilidad de Costos',
        ],
      },
      {
        unidad: 'Unidad Profesional',
        semestres: 'Semestres 4 a 6',
        materias: [
          'Estudio del Trabajo, Ergonomía e Ingeniería de Métodos',
          'Investigación de Operaciones y Simulación de Procesos',
          'Control Estadístico y Gestión de la Calidad (ISO 9001)',
          'Gestión de la Producción y Lean Manufacturing',
          'Logística, Inventarios y Cadena de Suministro (Supply Chain)',
          'Seguridad Industrial, Salud Ocupacional y Mantenimiento',
          'Automatización Industrial e Industria 4.0 (IoT y Datos)',
        ],
      },
      {
        unidad: 'Unidad de Integración Curricular y Titulación',
        semestres: 'Semestres 7 a 8',
        materias: [
          'Formulación y Evaluación de Proyectos Industriales',
          'Gestión Ambiental Industrial y Producción Limpia (ISO 14001)',
          'Diseño y Distribución de Plantas Industriales',
          'Prácticas Preprofesionales (240 horas) y Vinculación (160 horas)',
          'Proyecto Formativo de Integración Curricular / Trabajo de Titulación',
        ],
      },
    ],
    campoLaboral: [
      'Gerencia de Operaciones y Producción',
      'Ingeniería de Procesos y Mejora Continua (Lean / Six Sigma)',
      'Gestión de Calidad, Normas ISO y Auditoría Industrial',
      'Logística, Compras y Cadena de Suministro',
      'Seguridad Industrial, Salud Ocupacional y Gestión Ambiental',
      'Consultoría en Proyectos Industriales e Industria 4.0',
    ],
    laboratorios: [
      'Laboratorio de Procesos Industriales y Manufactura',
      'Laboratorio de Automatización y Simulación de Procesos',
      'Laboratorio de Seguridad Industrial, Ergonomía y Metrología',
    ],
    software: ['FlexSim', 'AutoCAD', 'SolidWorks', 'Minitab', 'Excel Avanzado / Power BI', 'SAP / ERP académicos'],
    urlOficial: 'https://www.indoamerica.edu.ec/carrera/ingenieria-industrial/',
  },
  {
    slug: 'ingenieria-ti',
    nombre: 'Tecnologías de la Información',
    nombreCorto: 'Tecnologías de la Información',
    href: '/carreras/ingenieria-ti',
    icon: 'network',
    color: 'var(--c-ti)',
    campus: 'Quito',
    sedes: 'Quito y Ambato',
    modalidad: 'Presencial',
    duracion: '8 semestres (4 años)',
    niveles: 8,
    creditos: 120,
    asignaturas: 40,
    resolucionCES: 'RPC-SE-33-No.101-2021',
    titulo: 'Ingeniero/a en Tecnologías de la Información',
    practicasHoras: 240,
    vinculacionHoras: 160,
    descripcion:
      'Redes, desarrollo de software, ciberseguridad, cloud y ciencia de datos para la infraestructura digital.',
    descripcionLarga:
      'Forma profesionales capaces de diseñar, implementar, administrar y asegurar infraestructura tecnológica, aplicaciones web y móviles, bases de datos distribuidas, redes de telecomunicación y soluciones con Inteligencia Artificial.',
    destacados: ['Ciberseguridad', 'Ciencia de datos e IA', 'Redes y Cloud Computing'],
    competencias: [
      {
        icon: 'shield',
        titulo: 'Ciberseguridad y Auditoría Informática',
        descripcion:
          'Protege los activos digitales, redes y datos corporativos aplicando normativas de seguridad, gestión de riesgos y LOPDP.',
      },
      {
        icon: 'wifi',
        titulo: 'Redes, Servidores y Cloud Computing',
        descripcion:
          'Diseña y administra arquitecturas de conectividad, virtualización, centros de datos y servicios en la nube de alta disponibilidad.',
      },
      {
        icon: 'code',
        titulo: 'Desarrollo Web, Móvil y Bases de Datos',
        descripcion:
          'Construye aplicaciones escalables, interfaces accesibles y sistemas de bases de datos relacionales y distribuidas.',
      },
      {
        icon: 'cpu',
        titulo: 'Ciencia de Datos e Inteligencia Artificial',
        descripcion:
          'Integra analítica de datos, aprendizaje automático y automatización inteligente para la toma de decisiones empresariales.',
      },
    ],
    malla: [
      {
        unidad: 'Unidad Básica',
        semestres: 'Semestres 1 a 3',
        materias: [
          'Matemáticas Discretas, Cálculo y Estadística Aplicada',
          'Programación Básica, Estructurada y Orientada a Objetos',
          'Arquitectura de Computadores y Sistemas Operativos',
          'Fundamentos de Redes y Telecomunicaciones',
          'Estructuras de Datos y Modelado de Bases de Datos',
          'Fundamentos de Ingeniería de Software y Metodologías Ágiles',
        ],
      },
      {
        unidad: 'Unidad Profesional',
        semestres: 'Semestres 4 a 6',
        materias: [
          'Desarrollo de Aplicaciones Web y Móviles',
          'Bases de Datos Avanzadas y Distribuidas',
          'Administración de Servidores, Linux y Virtualización',
          'Conmutación, Enrutamiento y Seguridad de Redes',
          'Seguridad de la Información, Ciberseguridad y Auditoría Informática',
          'Ciencia de Datos, Minería de Datos e Inteligencia Artificial',
          'Interacción Humano-Computador y Accesibilidad Digital',
        ],
      },
      {
        unidad: 'Unidad de Integración Curricular y Titulación',
        semestres: 'Semestres 7 a 8',
        materias: [
          'Computación en la Nube (Cloud Computing) y DevOps',
          'Gobernanza, Gestión de Proyectos y Servicios de TI (ITIL / COBIT)',
          'Derecho Informático, Ética Profesional y Protección de Datos',
          'Prácticas Preprofesionales (240 horas) y Vinculación (160 horas)',
          'Proyecto Formativo de Integración Curricular / Trabajo de Titulación',
        ],
      },
    ],
    campoLaboral: [
      'Dirección Tecnológica (CTO) y Jefatura de Departamentos de TI',
      'Arquitectura y Administración de Redes y Cloud Computing',
      'Consultoría y Operaciones en Ciberseguridad y Auditoría Informática',
      'Desarrollo de Aplicaciones Web, Móviles e Integración de Sistemas',
      'Ingeniería y Analítica de Datos e Inteligencia Artificial Aplicada',
      'Administración de Bases de Datos y Soporte Corporativo Avanzado',
    ],
    laboratorios: [
      'Laboratorio de Redes y Telecomunicaciones (Cisco / Simulación)',
      'Laboratorio de Ciberseguridad, Servidores y Cómputo Avanzado',
      'Laboratorio de Desarrollo de Software, Web y Ciencia de Datos',
    ],
    software: ['Python', 'Java / TypeScript', 'Linux / Docker', 'Cisco Packet Tracer', 'PostgreSQL / SQL', 'Herramientas Cloud e IA'],
    urlOficial: 'https://www.indoamerica.edu.ec/',
  },
  {
    slug: 'ingenieria-electrica',
    nombre: 'Ingeniería Eléctrica',
    nombreCorto: 'Eléctrica',
    href: '/carreras/ingenieria-electrica',
    icon: 'zap',
    color: 'var(--c-electricidad)',
    campus: 'Quito',
    sedes: 'Quito y Ambato',
    modalidad: 'Presencial',
    duracion: '8 semestres (4 años)',
    niveles: 8,
    creditos: 134,
    asignaturas: 55,
    resolucionCES: 'RPC-SO-29-No.488-2024',
    titulo: 'Ingeniero/a en Electricidad',
    practicasHoras: 240,
    vinculacionHoras: 160,
    descripcion:
      'Sistemas de potencia, energías renovables, automatización industrial y redes eléctricas inteligentes.',
    descripcionLarga:
      'Forma profesionales especializados en el ciclo completo de la energía —generación, transmisión, distribución y comercialización— integrando energías renovables, redes inteligentes (smart grids), electrónica de potencia y automatización industrial.',
    destacados: ['Sistemas de potencia', 'Energías renovables', 'Smart Grids y automatización'],
    competencias: [
      {
        icon: 'zap',
        titulo: 'Sistemas Eléctricos de Potencia',
        descripcion:
          'Proyecta, opera y mantiene redes de alta, media y baja tensión, subestaciones y esquemas de protecciones eléctricas.',
      },
      {
        icon: 'sun',
        titulo: 'Energías Renovables y Generación Distribuida',
        descripcion:
          'Diseña instalaciones fotovoltaicas, eólicas e híbridas integradas de forma eficiente y sostenible a la matriz energética.',
      },
      {
        icon: 'cpu',
        titulo: 'Automatización, Control y Electrónica de Potencia',
        descripcion:
          'Implementa tableros industriales, PLC, variadores de frecuencia y sistemas SCADA para la modernización industrial.',
      },
      {
        icon: 'activity',
        titulo: 'Redes Inteligentes y Eficiencia Energética',
        descripcion:
          'Evalúa calidad de energía, auditorías energéticas y analítica con IA aplicada a la gestión del consumo eléctrico.',
      },
    ],
    malla: [
      {
        unidad: 'Unidad Básica',
        semestres: 'Semestres 1 a 3',
        materias: [
          'Cálculo Diferencial, Integral y Ecuaciones Diferenciales',
          'Física Clásica y Teoría Electromagnética',
          'Circuitos Eléctricos I y II (Corriente Continua y Alterna)',
          'Programación Aplicada a Ingeniería (Python / MATLAB)',
          'Dibujo Eléctrico Asistido por Computador (AutoCAD Electrical)',
          'Electrónica Analógica y Digital',
        ],
      },
      {
        unidad: 'Unidad Profesional',
        semestres: 'Semestres 4 a 6',
        materias: [
          'Máquinas Eléctricas Estáticas y Rotativas (Transformadores y Motores)',
          'Electrónica de Potencia y Accionamientos Eléctricos',
          'Sistemas Eléctricos de Potencia y Flujo de Carga',
          'Líneas de Transmisión y Redes de Distribución Eléctrica',
          'Instalaciones Eléctricas Residenciales e Industriales',
          'Control Industrial, PLC y Automatización (TIA Portal)',
          'Protecciones Eléctricas y Calidad de Energía',
        ],
      },
      {
        unidad: 'Unidad de Integración Curricular y Titulación',
        semestres: 'Semestres 7 a 8',
        materias: [
          'Diseño de Subestaciones Eléctricas y Alta Tensión',
          'Energías Renovables, Sistemas Fotovoltaicos y Generación Distribuida',
          'Redes Eléctricas Inteligentes (Smart Grids) y Eficiencia Energética',
          'Prácticas Preprofesionales (240 horas) y Vinculación (160 horas)',
          'Proyecto Formativo de Integración Curricular / Trabajo de Titulación',
        ],
      },
    ],
    campoLaboral: [
      'Empresas Eléctricas de Generación, Transmisión y Distribución',
      'Proyectos Hidroeléctricos, Solares Fotovoltaicos y Eólicos',
      'Diseño de Subestaciones, Instalaciones Industriales y Protecciones',
      'Automatización Industrial, Control de Procesos y Mantenimiento Eléctrico',
      'Consultoría en Eficiencia Energética, Calidad de Energía y Normativa ARCONEL',
      'Innovación en Redes Inteligentes (Smart Grids) y Movilidad Eléctrica',
    ],
    laboratorios: [
      'Laboratorio de Circuitos, Máquinas Eléctricas y Electrónica de Potencia',
      'Laboratorio de Sistemas de Potencia, Protecciones y Calidad de Energía',
      'Laboratorio de Automatización Industrial, PLC y Energías Renovables',
    ],
    software: ['AutoCAD Electrical', 'DIgSILENT PowerFactory', 'PVsyst', 'MATLAB', 'Python', 'TIA Portal y Factory I/O'],
    urlOficial: 'https://www.indoamerica.edu.ec/',
  },
];

export const getCarrera = (slug: string) => CARRERAS.find((c) => c.slug === slug);

/* ------------------------------------------------------------------ */

export interface Tramite {
  slug: string;
  nombre: string;
  href: string;
  icon: string;
  descripcion: string;
  duracion: string;
  categoria: 'Académico' | 'Administrativo';
}

export const TRAMITES: Tramite[] = [
  {
    slug: 'matriculas',
    nombre: 'Matrículas',
    href: '/tramites/matriculas',
    icon: 'clipboard-list',
    descripcion: 'Ordinarias, extraordinarias y especiales. Fechas, requisitos y pasos en el SGA.',
    duracion: '3–5 días',
    categoria: 'Académico',
  },
  {
    slug: 'horarios',
    nombre: 'Horarios',
    href: '/tramites/horarios',
    icon: 'calendar-days',
    descripcion: 'Consulta el horario de clases de tu carrera, nivel y paralelo.',
    duracion: 'Consulta',
    categoria: 'Académico',
  },
  {
    slug: 'justificacion-faltas',
    nombre: 'Justificación de faltas',
    href: '/tramites/justificacion-faltas',
    icon: 'file-check',
    descripcion: 'Plazo de 72 horas, validación médica, arancel ($5.00 USD) y carga en el SGA.',
    duracion: '72 horas',
    categoria: 'Administrativo',
  },
  {
    slug: 'titulacion',
    nombre: 'Titulación',
    href: '/tramites/titulacion',
    icon: 'graduation-cap',
    descripcion: 'Abstract, Par Lector, firma electrónica FIRMA.EC, predefensa y defensa final.',
    duracion: '1 semestre',
    categoria: 'Académico',
  },
  {
    slug: 'practicas',
    nombre: 'Prácticas preprofesionales',
    href: '/tramites/practicas',
    icon: 'briefcase',
    descripcion: 'Convenios, carta de presentación en el SGA y validación de 240 horas.',
    duracion: '240 horas',
    categoria: 'Administrativo',
  },
  {
    slug: 'vinculacion',
    nombre: 'Vinculación con la sociedad',
    href: '/tramites/vinculacion',
    icon: 'handshake',
    descripcion: 'Inscripción en proyectos comunitarios, 160 horas y certificación oficial.',
    duracion: '160 horas',
    categoria: 'Administrativo',
  },
];

/* ------------------------------------------------------------------
   NOVEDADES POR CARRERA
   Eventos, noticias y anuncios. Cada entrada declara a qué carreras
   pertenece; `carreras: 'todas'` la muestra en las tres.
   ------------------------------------------------------------------ */

export type TipoNovedad = 'Evento' | 'Noticia' | 'Anuncio';

export interface Novedad {
  id: string;
  tipo: TipoNovedad;
  titulo: string;
  resumen: string;
  fecha: string;
  fechaISO: string;
  /** Slugs de carrera, o 'todas' */
  carreras: string[] | 'todas';
  /** Solo para eventos */
  lugar?: string;
  hora?: string;
}

export const NOVEDADES: Novedad[] = [
  {
    id: 'matriculas-extraordinarias',
    tipo: 'Anuncio',
    titulo: 'Matrículas extraordinarias abiertas',
    resumen: 'Del 10 al 24 de agosto, con recargo del 10% sobre el arancel ordinario.',
    fecha: '10 Jul 2026',
    fechaISO: '2026-07-10',
    carreras: 'todas',
  },
  {
    id: 'horarios-publicados',
    tipo: 'Anuncio',
    titulo: 'Publicación de horarios del periodo',
    resumen: 'Ya puedes consultar el horario de clases por nivel y paralelo.',
    fecha: '05 Jul 2026',
    fechaISO: '2026-07-05',
    carreras: 'todas',
  },

  /* --- Ingeniería Industrial --- */
  {
    id: 'visita-planta-industrial',
    tipo: 'Evento',
    titulo: 'Visita técnica a planta de manufactura',
    resumen: 'Recorrido por una línea de producción real para estudiantes de 5.º semestre en adelante.',
    fecha: '28 Ago 2026',
    fechaISO: '2026-08-28',
    hora: '08:00',
    lugar: 'Salida desde Campus Quito',
    carreras: ['ingenieria-industrial'],
  },
  {
    id: 'taller-lean',
    tipo: 'Evento',
    titulo: 'Taller de Lean Manufacturing',
    resumen: 'Simulación de una célula de producción y cálculo de indicadores de eficiencia.',
    fecha: '12 Sep 2026',
    fechaISO: '2026-09-12',
    hora: '09:00',
    lugar: 'Campus Quito — Laboratorio de Procesos',
    carreras: ['ingenieria-industrial'],
  },
  {
    id: 'convenio-manufactura',
    tipo: 'Noticia',
    titulo: 'Nuevo convenio para prácticas en el sector manufacturero',
    resumen: 'Doce empresas se suman a la red de prácticas preprofesionales de la carrera.',
    fecha: '01 Jul 2026',
    fechaISO: '2026-07-01',
    carreras: ['ingenieria-industrial'],
  },

  /* --- Tecnologías de la Información --- */
  {
    id: 'hackaton-ti',
    tipo: 'Evento',
    titulo: 'Hackaton de Ciberseguridad',
    resumen: 'Cuarenta y ocho horas para resolver retos de seguridad ofensiva y defensiva.',
    fecha: '22 Ago 2026',
    fechaISO: '2026-08-22',
    hora: '08:00',
    lugar: 'Campus Quito — Laboratorio de Redes',
    carreras: ['ingenieria-ti'],
  },
  {
    id: 'charla-datos',
    tipo: 'Evento',
    titulo: 'Charla: ciencia de datos en la industria',
    resumen: 'Casos reales de analítica y modelos predictivos aplicados en empresas del país.',
    fecha: '05 Sep 2026',
    fechaISO: '2026-09-05',
    hora: '17:00',
    lugar: 'Campus Quito — Auditorio',
    carreras: ['ingenieria-ti'],
  },
  {
    id: 'certificaciones-redes',
    tipo: 'Noticia',
    titulo: 'Estudiantes obtienen certificación internacional en redes',
    resumen: 'Quince estudiantes aprobaron la certificación tras el programa de la carrera.',
    fecha: '24 Jun 2026',
    fechaISO: '2026-06-24',
    carreras: ['ingenieria-ti'],
  },

  /* --- Ingeniería Eléctrica --- */
  {
    id: 'taller-fotovoltaico',
    tipo: 'Evento',
    titulo: 'Taller de sistemas fotovoltaicos',
    resumen: 'Dimensionamiento y montaje de una instalación solar, de la teoría a la práctica.',
    fecha: '19 Sep 2026',
    fechaISO: '2026-09-19',
    hora: '09:00',
    lugar: 'Campus Quito — Laboratorio de Electricidad',
    carreras: ['ingenieria-electrica'],
  },
  {
    id: 'laboratorio-potencia',
    tipo: 'Noticia',
    titulo: 'Renovación del laboratorio de sistemas de potencia',
    resumen: 'Nuevos bancos de pruebas para ensayos de protecciones y calidad de energía.',
    fecha: '18 Jun 2026',
    fechaISO: '2026-06-18',
    carreras: ['ingenieria-electrica'],
  },
];

/** Novedades de una carrera: las suyas más las marcadas como 'todas'. */
export const novedadesDeCarrera = (slug: string): Novedad[] =>
  NOVEDADES.filter(
    (n) => n.carreras === 'todas' || (Array.isArray(n.carreras) && n.carreras.includes(slug))
  ).sort((a, b) => b.fechaISO.localeCompare(a.fechaISO));

/* ------------------------------------------------------------------ */

export interface Stat {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  detail: string;
}

export const STATS: Stat[] = [
  { value: 3, label: 'Carreras', detail: 'Programas de ingeniería en Quito' },
  { value: 41, label: 'Años', detail: 'De trayectoria institucional' },
  { value: 6, label: 'Trámites', detail: 'Gestionables desde el portal' },
];

/** Pilares diferenciales de la Facultad — sección "por qué aquí". */
export const PILARES = [
  {
    icon: 'flask-conical',
    titulo: 'Laboratorios de verdad',
    descripcion:
      'Procesos, redes y potencia. Se aprende con la máquina encendida, no con diapositivas.',
  },
  {
    icon: 'handshake',
    titulo: 'Puente con la industria',
    descripcion:
      'Convenios activos con empresas del sector para prácticas, proyectos de titulación y contratación directa.',
  },
  {
    icon: 'lightbulb',
    titulo: 'Investigación aplicada',
    descripcion:
      'Semilleros y grupos de investigación donde el estudiante publica, patenta y compite.',
  },
  {
    icon: 'globe',
    titulo: 'Modalidad flexible',
    descripcion:
      'Presencial y semipresencial. La carrera se adapta a tu vida, no al revés.',
  },
];
