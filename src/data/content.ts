// Contenido del sitio. Los textos entre [corchetes] son datos pendientes de confirmar con la clínica.

export const site = {
  name: 'Clínica Ginecológica Dra. Andrea',
  shortName: 'Dra. Andrea',
  tagline: 'Salud de la mujer con criterio médico.',
  // Título y descripción de la portada: lo que se ve en Google y al compartir.
  seoTitle: 'Ginecología y obstetricia en Guatemala',
  description:
    'Ginecología y obstetricia en Ciudad de Guatemala: consulta, control prenatal, Papanicolaou y planificación familiar. Atención con cita previa.',
  // Analítica sin cookies: copia ambos valores de Umami (Tracking code). Vacíos = sin script ni peticiones.
  analytics: { src: '', websiteId: '' },
  // Marcador provisional: reemplazar por el número real (502 + 8 dígitos).
  whatsapp: '502XXXXXXXX',
  whatsappMessage: 'Hola, quisiera información sobre una cita en la clínica.',
  // Marcador provisional: reemplazar por la cuenta real o quitar el enlace.
  instagram: 'https://www.instagram.com/',
  instagramHandle: '[pendiente: @usuario de Instagram]',
  doctor: {
    title: 'Dra. Andrea',
    bioShort:
      'Gineco-obstetra. Cada consulta empieza escuchándote y las decisiones se toman contigo. [pendiente: años de experiencia]',
    bioLong: [
      'La atención está a cargo de la Dra. Andrea [pendiente: apellido], médica gineco-obstetra.',
      'Cada consulta empieza con tu historia clínica, tus síntomas y tus preguntas. Después te explica las opciones, sus beneficios y sus riesgos, y decides con esa información.',
      '[dato médico pendiente: trayectoria profesional y áreas de especial interés]',
    ],
    credentials: [
      '[dato médico pendiente: título de médica cirujana y universidad]',
      '[dato médico pendiente: especialidad en ginecología y obstetricia, institución y año]',
      '[dato médico pendiente: número de colegiado]',
      '[dato médico pendiente: formación en colposcopía u otros procedimientos]',
    ],
  },
};

/** `short` es la etiqueta de la barra inferior móvil. */
export const nav = [
  { label: 'Inicio', short: 'Inicio', href: '/' },
  { label: 'Servicios', short: 'Servicios', href: '/servicios/' },
  { label: 'Visítanos', short: 'Visítanos', href: '/visitanos/' },
  { label: 'Solicitar cita', short: 'Agendar', href: '/agendar/' },
];

export const home = {
  eyebrow: 'Clínica Ginecológica Dra. Andrea · Guatemala',
  h1: 'Ginecología y obstetricia en Guatemala',
  lead: 'Atención ginecológica y obstétrica con cita previa. Te explicamos cada estudio y cada indicación antes de que decidas.',
  ctaPrimary: 'Solicitar mi cita',
  ctaSecondary: 'Escribir por WhatsApp',
  ctaTertiary: 'Ver servicios',
  location: 'Ciudad de Guatemala · Atención con cita previa',
  h1Treatments: 'Servicios de ginecología y obstetricia',
  approach: {
    title: 'Cómo trabajamos',
    intro: 'Cuatro principios guían cada consulta.',
    pillars: [
      { title: 'Escucha antes de indicar', text: 'Cada consulta empieza con tu historia clínica, tus síntomas y tus preguntas.' },
      { title: 'Criterio médico', text: 'Indicamos estudios y tratamientos según guías clínicas reconocidas, y te explicamos la razón de cada uno.' },
      { title: 'Confidencialidad', text: 'Tu información es privada. Puedes decidir quién te acompaña durante la consulta.' },
      { title: 'Seguimiento', text: 'Revisamos tus resultados y acordamos el siguiente control.' },
    ],
  },
  difference: {
    title: 'Cómo es tu atención',
    intro: 'Así es cada paso, desde la primera consulta hasta el seguimiento.',
    items: [
      {
        title: 'Valoración con tu historial',
        text: 'Antes de cualquier indicación revisamos tu historial, tus medicamentos, tus alergias y, si aplica, tus embarazos anteriores.',
      },
      {
        title: 'Explicación antes de decidir',
        text: 'Te decimos para qué sirve cada estudio o procedimiento, qué puede implicar y qué alternativas existen. Decides con esa información.',
      },
      {
        title: 'Privacidad en cada consulta',
        text: 'Tu expediente es confidencial. Puedes venir acompañada si lo deseas y pedir una pausa en cualquier momento.',
      },
      {
        title: 'Costo informado de antemano',
        text: 'Antes de un estudio o procedimiento te decimos cuánto cuesta. [pendiente: lista de precios]',
      },
      { title: 'Atención con cita previa', text: 'Te esperamos con horario reservado. Confirmas tu hora antes de llegar.' },
      {
        title: 'Dudas antes de reservar',
        text: 'Escríbenos por WhatsApp y te orientamos antes de decidir. [pendiente: tiempo de respuesta]',
      },
    ],
    cta: 'Solicitar mi cita',
  },
  doctorTeaser: {
    title: 'Quién te atiende',
    text: 'La Dra. Andrea es gineco-obstetra. Te escucha primero, explica cada opción y decide contigo. [dato médico pendiente: años de experiencia]',
    cta: 'Leer más sobre la doctora',
  },
  treatmentsTeaser: {
    seoTitle: 'Servicios de ginecología en Guatemala',
    metaDescription:
      'Consulta ginecológica, control prenatal, Papanicolaou, ultrasonido, planificación familiar y menopausia en Ciudad de Guatemala. Con cita previa.',
    title: 'Servicios',
    intro: 'Cada servicio empieza con una consulta, para decidir contigo qué conviene.',
  },
  faqTeaser: {
    title: 'Preguntas frecuentes',
  },
};

export type Treatment = {
  slug: string;
  number: string;
  name: string;
  short: string;
  seoTitle: string;
  metaDescription: string;
  imageAlt: string;
  /** Información general con fuentes: es lo que Google y los buscadores con IA pueden citar. */
  about: { title: string; paragraphs: string[]; sources: { label: string; url: string }[] };
  intro: string;
  forWho: string[];
  whatToExpect: { step: string; text: string }[];
  facts: { label: string; value: string }[];
  faq: { q: string; a: string }[];
  beforeDeciding: string[];
};

const beforeDeciding = [
  'Cada indicación se decide en consulta, con tu historial.',
  'Dinos tus medicamentos y alergias antes de empezar.',
  'Puedes llevar tus estudios anteriores o pedir una segunda opinión.',
];

const sources = [
  { label: 'OMS: Organización Mundial de la Salud', url: 'https://www.who.int/' },
  { label: 'ACOG: Colegio Americano de Obstetras y Ginecólogos', url: 'https://www.acog.org/' },
];

// El encabezado "Antes de decidir" lo pone la plantilla.
// Los slugs son los de las fotos disponibles: ver images.ts antes de cambiarlos.
export const treatments: Treatment[] = [
  {
    slug: 'consulta-ginecologica',
    number: '01',
    name: 'Consulta ginecológica',
    short: 'Revisión de tu salud ginecológica, con explicación de cada paso.',
    seoTitle: 'Consulta ginecológica en Guatemala',
    metaDescription:
      'Consulta ginecológica con cita previa en Ciudad de Guatemala. Revisamos tu historial, tus síntomas y tus dudas antes de indicar estudios.',
    imageAlt: 'Médica con bata blanca conversa con una paciente en el consultorio, con unos papeles en la mano',
    about: {
      title: 'Qué es la consulta ginecológica',
      paragraphs: [
        'Es la revisión de la salud del aparato reproductor femenino. Incluye tu historial, la exploración física cuando corresponde y la orientación sobre estudios y cuidados según tu edad y tu caso.',
        'Las recomendaciones de tamizaje dependen de la edad, los antecedentes y el riesgo de cada persona. Por eso la consulta empieza con preguntas, no con una lista fija de estudios.',
        'Si notas sangrado fuera de lo habitual, dolor intenso o fiebre, no esperes a tu cita: acude a un servicio de urgencias.',
      ],
      sources: [sources[1], sources[0]],
    },
    intro:
      'La consulta ginecológica revisa tu salud reproductiva. Empezamos por tu historia y tus síntomas; después decidimos qué conviene estudiar.',
    forWho: [
      'Quienes quieren una revisión general de su salud ginecológica.',
      'Quienes tienen molestias, cambios en el ciclo o dudas sobre sus estudios.',
      'Quienes buscan una segunda opinión sobre un estudio o una indicación previa.',
    ],
    whatToExpect: [
      { step: 'Valoración', text: 'Revisamos tu historia clínica: tu ciclo, tus embarazos anteriores si los hubo, tus medicamentos y tus alergias.' },
      { step: 'Exploración', text: 'Si corresponde, hacemos una exploración física. Puedes pedir una pausa o hacer preguntas en cualquier momento.' },
      {
        step: 'Plan',
        text: 'Te explicamos qué estudios conviene hacer, para qué sirven y qué esperar de cada uno. [pendiente: tiempo de entrega de resultados]',
      },
      { step: 'Seguimiento', text: 'Revisamos tus resultados y acordamos la siguiente cita. [pendiente: intervalo de control habitual]' },
    ],
    facts: [
      { label: 'Duración', value: '[pendiente: duración de la consulta]' },
      { label: 'Sesiones', value: 'Una consulta, con control según tu caso' },
      { label: 'Recuperación', value: 'Sin recuperación en la mayoría de los casos.' },
    ],
    faq: [
      {
        q: '¿Puedo venir acompañada?',
        a: 'Sí. Puedes venir con una persona de tu confianza. Si prefieres hablar a solas en algún momento de la consulta, también lo respetamos.',
      },
      {
        q: '¿Qué debo llevar a la consulta?',
        a: 'Tus estudios anteriores si los tienes, la lista de medicamentos que tomas y tus preguntas por escrito. [pendiente: documentos que solicita la clínica]',
      },
      {
        q: '¿Es confidencial lo que hablo?',
        a: 'Sí. Tu expediente se maneja con confidencialidad y secreto profesional, y solo se comparte con tu autorización o cuando la ley lo exige.',
      },
    ],
    beforeDeciding,
  },
  {
    slug: 'control-prenatal',
    number: '02',
    name: 'Control prenatal',
    short: 'Seguimiento del embarazo, ultrasonido obstétrico y control posparto.',
    seoTitle: 'Control prenatal en Guatemala',
    metaDescription:
      'Control prenatal, ultrasonido obstétrico y control posparto en Ciudad de Guatemala. Acompañamos tu embarazo con cita previa y explicaciones claras.',
    imageAlt: 'Mujer embarazada con vestido negro sostiene sobre su vientre la imagen impresa de un ultrasonido',
    about: {
      title: 'Qué incluye el control prenatal',
      paragraphs: [
        'Es el seguimiento médico del embarazo: revisamos tu salud, la evolución del embarazo y los estudios que corresponden en cada etapa.',
        'Los controles se espacian según la etapa del embarazo y tu caso. La primera consulta conviene hacerla en cuanto sabes que estás embarazada.',
        'El ultrasonido obstétrico sirve para ver la evolución del embarazo. Se indica según la etapa y tu caso, y te explicamos qué se revisa antes de hacerlo.',
        'Después del parto, el control posparto revisa tu recuperación y responde tus dudas sobre lactancia, anticoncepción y cuidados.',
      ],
      sources,
    },
    intro:
      'Acompañamos tu embarazo con controles periódicos y, cuando corresponde, con ultrasonido. Cada control revisa cómo va tu embarazo y resuelve tus preguntas.',
    forWho: [
      'Quienes están embarazadas y quieren un seguimiento médico ordenado.',
      'Quienes tienen antecedentes obstétricos y necesitan un control más cercano.',
      'Quienes ya tuvieron su bebé y necesitan su control posparto.',
    ],
    whatToExpect: [
      { step: 'Historial', text: 'Revisamos tu historia obstétrica, la fecha de tu última regla si la conoces y tu salud general.' },
      {
        step: 'Control',
        text: 'Revisamos signos vitales, la evolución del embarazo y tus preguntas. [pendiente: estudios de laboratorio por trimestre]',
      },
      { step: 'Ultrasonido', text: 'Cuando corresponde, hacemos el ultrasonido obstétrico y te explicamos qué estamos viendo.' },
      { step: 'Seguimiento', text: 'Acordamos la fecha del siguiente control según la etapa de tu embarazo.' },
    ],
    facts: [
      { label: 'Duración', value: '[pendiente: duración de la consulta prenatal]' },
      { label: 'Seguimiento', value: 'Controles periódicos según la etapa del embarazo' },
      { label: 'Posparto', value: '[pendiente: fecha sugerida del primer control posparto]' },
    ],
    faq: [
      {
        q: '¿Desde cuándo debo empezar mis controles?',
        a: 'Lo ideal es consultar en cuanto sabes que estás embarazada, para empezar el control a tiempo. Si tienes dudas sobre el momento, escríbenos por WhatsApp.',
      },
      {
        q: '¿Me harán ultrasonido en todas las consultas?',
        a: 'No necesariamente. Se indica según la etapa del embarazo y tu caso. Te explicamos cuándo y para qué en cada control.',
      },
      {
        q: '¿Qué pasa después del parto?',
        a: 'Programamos el control posparto para revisar tu recuperación y responder tus dudas sobre lactancia, anticoncepción y cuidados. [pendiente: plazo del control posparto]',
      },
    ],
    beforeDeciding,
  },
  {
    slug: 'papanicolaou',
    number: '03',
    name: 'Prevención y detección temprana',
    short: 'Papanicolaou, colposcopía y biopsia de cérvix, cuando el resultado lo indica.',
    seoTitle: 'Papanicolaou y colposcopía en Guatemala',
    metaDescription:
      'Papanicolaou, colposcopía y biopsia de cérvix en Ciudad de Guatemala. Prevención y detección temprana, con cita previa y explicación de cada paso.',
    imageAlt: 'Estetoscopio color vino sobre una superficie blanca',
    about: {
      title: 'Qué es la prevención del cuello uterino',
      paragraphs: [
        'El Papanicolaou, o citología cervical, toma una muestra de células del cuello del útero para revisarlas en laboratorio. Sirve para detectar cambios celulares antes de que den síntomas.',
        'La frecuencia del tamizaje depende de la edad, de los resultados anteriores y del método disponible. Tu médica te indica cuándo repetirlo.',
        'Si el resultado muestra cambios, la colposcopía permite observar el cuello del útero con aumento. En algunos casos se toma una biopsia de cérvix, una pequeña muestra de tejido para estudio.',
        'Estos estudios se interpretan junto con tu historia y tus resultados previos. Por sí solos no son un diagnóstico.',
      ],
      sources,
    },
    intro:
      'Hacemos Papanicolaou y, si el resultado lo indica, colposcopía y biopsia de cérvix. Te explicamos cada estudio antes de hacerlo.',
    forWho: [
      'Quienes deben hacerse su tamizaje periódico de cuello uterino.',
      'Quienes recibieron un resultado que necesita revisión o seguimiento.',
      'Quienes quieren resolver dudas sobre su prevención.',
    ],
    whatToExpect: [
      { step: 'Valoración', text: 'Revisamos tu historial, tus tamizajes anteriores y tus síntomas.' },
      {
        step: 'Toma de muestra',
        text: 'Se toma una muestra del cuello uterino con una espátula y un cepillo. Es breve y puede causar una molestia leve. Puedes pedir una pausa.',
      },
      {
        step: 'Resultado',
        text: 'La muestra va a laboratorio. Te explicamos el resultado y lo que sigue. [pendiente: tiempo de entrega de resultados]',
      },
      {
        step: 'Seguimiento',
        text: 'Si hace falta colposcopía o biopsia, las programamos en una cita aparte. [pendiente: tiempos de cada estudio]',
      },
    ],
    facts: [
      { label: 'Duración', value: '[pendiente: duración del Papanicolaou y de la colposcopía]' },
      { label: 'Sesiones', value: 'Un Papanicolaou; colposcopía y biopsia solo si el resultado lo indica' },
      { label: 'Recuperación', value: 'Sin recuperación en la mayoría de los casos. [pendiente: cuidados posteriores a la biopsia]' },
    ],
    faq: [
      {
        q: '¿Duele el Papanicolaou?',
        a: 'Suele causar una molestia leve o presión. Te explicamos el procedimiento antes de empezar y puedes pedir una pausa. [pendiente: manejo de molestias]',
      },
      {
        q: '¿Con qué frecuencia debo hacerme el Papanicolaou?',
        a: 'Depende de tu edad, de tus resultados previos y de tu historia. Lo definimos contigo en la consulta.',
      },
      {
        q: '¿Puedo hacérmelo durante la menstruación?',
        a: 'Lo ideal es programarlo fuera de la menstruación. Si ya tienes la cita y estás menstruando, avísanos al agendar.',
      },
    ],
    beforeDeciding,
  },
  {
    slug: 'planificacion-familiar',
    number: '04',
    name: 'Planificación familiar',
    short: 'Colocación y retiro de DIU, implante subdérmico y orientación para elegir método.',
    seoTitle: 'Planificación familiar en Guatemala',
    metaDescription:
      'Información y colocación o retiro de DIU e implante subdérmico en Ciudad de Guatemala. Te explicamos cada método con cita previa.',
    imageAlt: 'Mano que sostiene un diente de león contra un fondo verde desenfocado',
    about: {
      title: 'Métodos de planificación familiar',
      paragraphs: [
        'La planificación familiar te permite decidir si quieres embarazarte y cuándo. Hay métodos hormonales, de barrera, de larga duración y definitivos, y cada uno tiene ventajas y contraindicaciones distintas.',
        'El DIU es un dispositivo pequeño que coloca el personal médico dentro del útero. Puede ser hormonal o de cobre, y se retira en consulta cuando tú lo decides.',
        'El implante subdérmico es una varilla pequeña que se coloca bajo la piel del brazo y libera hormona durante varios años. Su duración depende del producto registrado.',
        'Antes de colocar cualquier método revisamos tus contraindicaciones y tu situación de embarazo.',
      ],
      sources,
    },
    intro:
      'Te ayudamos a elegir un método y, si lo decides, lo colocamos o lo retiramos en consulta. No hay una opción correcta para todas.',
    forWho: [
      'Quienes buscan un método de larga duración y quieren revisarlo con su médica.',
      'Quienes necesitan retirar un DIU o un implante.',
      'Quienes quieren información antes de elegir.',
    ],
    whatToExpect: [
      { step: 'Valoración', text: 'Revisamos tu historial, tus contraindicaciones y tus preferencias.' },
      { step: 'Opciones', text: 'Te explicamos los métodos disponibles, cómo funcionan, sus posibles efectos y cuánto duran.' },
      { step: 'Colocación o retiro', text: 'Se hace en consulta, con tu consentimiento. [pendiente: técnica y uso de anestesia local]' },
      { step: 'Seguimiento', text: 'Te indicamos cuándo volver a revisarte y qué señales requieren consulta. [pendiente: fecha de control]' },
    ],
    facts: [
      { label: 'Duración', value: '[pendiente: duración del procedimiento]' },
      { label: 'Sesiones', value: 'Una colocación o un retiro, con control según el método' },
      { label: 'Recuperación', value: '[pendiente: molestias esperables y cuidados posteriores]' },
    ],
    faq: [
      {
        q: '¿Duele la colocación del DIU?',
        a: 'Puede causar molestias de intensidad variable. Te explicamos qué esperar y cómo se maneja antes de empezar. [pendiente: manejo de molestias]',
      },
      {
        q: '¿Cuánto dura el implante?',
        a: 'Depende del producto que se use. Te lo confirmamos antes de la colocación. [pendiente: duración por producto registrado]',
      },
      {
        q: '¿Puedo retirar el método cuando quiera?',
        a: 'Sí. Un DIU o un implante se retiran en consulta cuando tú lo decides. Si quieres embarazarte, te orientamos sobre el momento adecuado.',
      },
    ],
    beforeDeciding,
  },
  {
    slug: 'menopausia',
    number: '05',
    name: 'Consulta de menopausia',
    short: 'Orientación sobre síntomas de la menopausia y opciones de manejo según tu historia.',
    seoTitle: 'Consulta de menopausia en Guatemala',
    metaDescription:
      'Consulta de menopausia en Ciudad de Guatemala, con cita previa. Revisamos tus síntomas, tu historia y las opciones de manejo disponibles.',
    imageAlt: 'Retrato de una mujer de mediana edad que sonríe, con cabello oscuro y blusa clara',
    about: {
      title: 'Qué es la menopausia y cómo la acompañamos',
      paragraphs: [
        'La menopausia es el momento en que se terminan las menstruaciones, después de doce meses seguidos sin regla. Antes suele haber una etapa de transición, la perimenopausia, con cambios en el ciclo y síntomas que varían de una mujer a otra.',
        'Los síntomas más frecuentes incluyen bochornos, cambios en el sueño, sequedad vaginal y cambios de ánimo. Su intensidad es distinta en cada persona, y algunos tienen otras causas que conviene revisar.',
        'Las opciones de manejo van desde cambios de hábitos hasta tratamientos médicos. Algunas personas no necesitan tratamiento. La decisión se toma en consulta, considerando tu historia y tus riesgos.',
      ],
      sources,
    },
    intro: 'Te orientamos sobre los cambios de la menopausia y las opciones para cada síntoma, según tu historia y tus preferencias.',
    forWho: [
      'Quienes notan cambios en el ciclo o síntomas de la transición.',
      'Quienes llevan tiempo sin menstruar y tienen síntomas que les molestan.',
      'Quienes quieren revisar sus opciones antes de decidir.',
    ],
    whatToExpect: [
      { step: 'Historial', text: 'Revisamos tu historia de ciclo, tus síntomas, tus antecedentes familiares y tus medicamentos.' },
      { step: 'Estudios', text: 'Según tu caso, indicamos los estudios que corresponden. [pendiente: estudios de rutina incluidos]' },
      { step: 'Plan', text: 'Te explicamos las opciones de manejo, con sus beneficios, riesgos y alternativas.' },
      { step: 'Seguimiento', text: 'Acordamos cuándo revisar cómo te sientes. [pendiente: intervalo de control]' },
    ],
    facts: [
      { label: 'Duración', value: '[pendiente: duración de la consulta]' },
      { label: 'Sesiones', value: 'Una consulta, con seguimiento según tu plan' },
      { label: 'Recuperación', value: 'No aplica. Las opciones de manejo se ajustan con el tiempo.' },
    ],
    faq: [
      {
        q: '¿Cómo sé que estoy en menopausia?',
        a: 'Se confirma después de doce meses seguidos sin menstruación. Antes, la transición puede ser irregular, por eso conviene consultar si tienes síntomas.',
      },
      {
        q: '¿Hay tratamientos para los bochornos?',
        a: 'Sí. Hay opciones hormonales y no hormonales, y se indican según tu historia, tus riesgos y tus preferencias. Te explicamos cada una en consulta.',
      },
      {
        q: '¿Siempre necesito tratamiento?',
        a: 'No necesariamente. Si los síntomas no te afectan, la decisión puede ser solo de seguimiento. Lo revisamos contigo.',
      },
    ],
    beforeDeciding,
  },
];

export const faq = [
  {
    q: '¿Qué pasa en la primera consulta?',
    a: 'Revisamos tu historia clínica, incluida tu historia de ciclo y, si aplica, tus embarazos anteriores. Escuchamos tus síntomas y tus preguntas, y después decidimos qué estudios o tratamientos conviene hacer.',
  },
  {
    q: '¿Puedo venir acompañada?',
    a: 'Sí. Puedes venir con una persona de tu confianza. Si prefieres hablar a solas en algún momento, también lo respetamos.',
  },
  {
    q: '¿Mi información es confidencial?',
    a: 'Sí. Tu expediente se maneja con confidencialidad y secreto profesional, y solo se comparte con tu autorización o cuando la ley lo exige.',
  },
  {
    q: '¿Los estudios y procedimientos duelen?',
    a: 'Depende del estudio. Algunos causan una molestia leve y pasajera. Te explicamos qué esperar antes de cada estudio y puedes pedir una pausa en cualquier momento.',
  },
  {
    q: '¿Cómo reservo mi cita?',
    a: 'Llena el formulario de reserva o escríbenos por WhatsApp. Confirmamos la fecha y la hora. [pendiente: tiempo de respuesta]',
  },
  {
    q: '¿Cuánto cuesta la consulta?',
    a: 'Los costos se informan antes de cualquier estudio o procedimiento. [pendiente: precio de la consulta ginecológica y de los demás servicios]',
  },
  {
    q: '¿Dónde está la clínica?',
    a: 'En [pendiente: dirección completa], Ciudad de Guatemala. Atendemos con cita previa.',
  },
  {
    q: '¿Qué servicios ofrecen?',
    a: 'Consulta ginecológica, control prenatal y posparto, Papanicolaou (citología), colposcopía, biopsia de cérvix, ultrasonido ginecológico y obstétrico, inserción y retiro de DIU, implante subdérmico y consulta de menopausia.',
  },
  {
    q: '¿Qué hago si tengo una urgencia?',
    a: 'No esperes tu cita. Si tienes sangrado abundante, dolor intenso o fiebre, acude a un servicio de urgencias de inmediato. Si estás embarazada y notas algo que te preocupa, también.',
  },
];

/**
 * Servicios que se pueden reservar en línea, con su nombre exacto en Bichitech: el formulario pide el
 * id a la API (`/services`) por ese nombre. `slug`: el servicio del sitio que lleva a cada uno
 * (`/agendar/?tratamiento=<slug>` lo deja elegido).
 */
export const bookableServices = [
  { name: 'Consulta ginecológica', slug: 'consulta-ginecologica', hint: 'Revisión general, molestias o dudas' },
  { name: 'Control prenatal', slug: 'control-prenatal', hint: 'Seguimiento de tu embarazo' },
  { name: 'Papanicolaou (citología)', slug: 'papanicolaou', hint: 'Tamizaje del cuello uterino' },
];

export const visit = {
  title: 'Visítanos',
  seoTitle: 'Dirección y horario en Ciudad de Guatemala',
  metaDescription:
    'Dirección, horario y cómo llegar a la clínica en Ciudad de Guatemala. Lunes a viernes de 9 a 17 h y sábado de 9 a 13 h. Atención con cita previa.',
  intro: 'Te esperamos con cita previa. Confirma tu horario antes de llegar.',
  // Una línea por renglón en la tarjeta de Visítanos. Sin dato, la línea queda como marcador.
  address: ['[pendiente: dirección completa]', 'Ciudad de Guatemala'],
  mapsQuery: 'Clínica Ginecológica Dra. Andrea, Ciudad de Guatemala',
  hours: [
    { day: 'Lunes a viernes', time: '9:00 a. m. – 5:00 p. m.', opens: '09:00', closes: '17:00', days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] },
    { day: 'Sábado', time: '9:00 a. m. – 1:00 p. m.', opens: '09:00', closes: '13:00', days: ['Saturday'] },
  ],
  contactNote: 'Para cambios de cita, escríbenos por WhatsApp, llámanos o envíanos un correo.',
  // [pendiente: código postal y coordenadas del edificio]. Las coordenadas son provisionales
  // (centro aproximado de la ciudad, no la clínica): reemplazarlas antes de publicar.
  postalCode: '[pendiente: código postal]',
  geo: { latitude: 14.6349, longitude: -90.5069 },
  phone: '[pendiente: teléfono]',
  email: '[pendiente: correo]',
};

export const booking = {
  title: 'Solicita tu cita',
  seoTitle: 'Solicita tu cita en Ciudad de Guatemala',
  metaDescription:
    'Elige día y hora para tu cita en Clínica Ginecológica Dra. Andrea, Ciudad de Guatemala. La clínica revisa tu solicitud y te confirma la cita.',
  intro: 'Elige el servicio, el día y la hora que prefieras y déjanos tus datos. Revisamos tu solicitud y te confirmamos la cita.',
  picker: {
    serviceLegend: 'Elige el servicio',
    serviceMissing: 'Este servicio no está disponible en línea por ahora. Escríbenos por WhatsApp y te ayudamos.',
    dayLegend: 'Elige el día',
    timeLegend: 'Elige la hora',
    detailsLegend: 'Déjanos tus datos',
    timezone: 'Los horarios están en hora de Guatemala.',
    loading: 'Cargando horarios disponibles…',
    noScript: 'Para ver los horarios necesitas JavaScript. También puedes escribirnos por WhatsApp.',
    loadError: 'No pudimos cargar los horarios. Inténtalo de nuevo o escríbenos por WhatsApp.',
    retry: 'Reintentar',
    empty: 'Por ahora no hay horarios disponibles. Escríbenos por WhatsApp y te ayudamos.',
    prevMonth: 'Mes anterior',
    nextMonth: 'Mes siguiente',
    selected: 'Tu solicitud:',
    pendingNote: 'La cita queda confirmada cuando la clínica la acepte.',
    extras: 'Agregar comentario (opcional)',
    stepOf: 'Paso {n} de 4:',
  },
  form: {
    name: 'Nombre completo',
    phone: 'Teléfono o WhatsApp',
    email: 'Correo electrónico (recomendado)',
    emailHint: 'Con tu correo recibes la confirmación, un recordatorio y la opción de cancelar.',
    followup: 'Una semana después de mi cita, recuérdenme agendar mi control.',
    treatment: 'Servicio',
    message: 'Motivo de tu cita (opcional)',
    submit: 'Solicitar mi cita',
    sending: 'Enviando tu solicitud…',
    error: 'No pudimos enviar tu solicitud. Inténtalo de nuevo o escríbenos por WhatsApp.',
    slotTaken: 'Esa hora se acaba de ocupar. Elige otra, por favor.',
    rateLimited: 'Recibimos varias solicitudes con estos datos. Escríbenos por WhatsApp y te ayudamos.',
    offline:
      'Sin conexión. Tu solicitud no se envió. Intenta de nuevo cuando vuelvas a estar en línea o escríbenos por WhatsApp.',
    privacy: 'Usamos tus datos solo para agendar tu cita. La información médica se revisa en consulta, con confidencialidad.',
    verifyTitle: 'Confirma tu teléfono',
    verifySent: 'Te enviamos un código de 6 dígitos por WhatsApp al {phone}. Escríbelo aquí para enviar tu solicitud.',
    verifyLabel: 'Código de WhatsApp',
    verifySubmit: 'Confirmar y enviar solicitud',
    verifyChecking: 'Confirmando…',
    verifyResend: 'Enviar otro código',
    verifyResent: 'Te enviamos un código nuevo.',
    verifyWrong: 'El código no coincide o ya venció. Revísalo o pide otro.',
    verifyFormat: 'Escribe los 6 dígitos del código.',
    verifySendFailed: 'No pudimos enviarte el código por WhatsApp. Escríbenos por WhatsApp y te ayudamos.',
    verifyHuman: 'No pudimos comprobar que la solicitud la haces tú. Inténtalo de nuevo o escríbenos por WhatsApp.',
  },
  confirmation: {
    title: 'Recibimos tu solicitud',
    pending: 'Aún no está confirmada: apartamos la hora mientras la clínica la revisa.',
    nextTitle: 'Qué sigue',
    next: [
      'La clínica revisa tu solicitud.',
      'Te avisamos si la cita queda confirmada o si hace falta otra hora.',
      'Si se confirma, te esperamos en la clínica. Te enviamos la dirección con la confirmación.',
    ],
    contactEmail: 'Te escribiremos a {email}.',
    contactPhone: 'Te escribiremos al {phone}.',
    whatsapp: 'Escribir por WhatsApp',
    whatsappMessage: 'Hola, soy {name}. Acabo de solicitar una cita para el {when}.',
    directions: 'Cómo llegar',
    again: 'Solicitar otra cita',
  },
  validation: {
    required: 'Este campo es obligatorio.',
    slot: 'Elige un día y una hora.',
    email: 'Escribe un correo válido, por ejemplo nombre@correo.com.',
    phone: 'Escribe un número de 8 dígitos, por ejemplo 5555 5555.',
  },
  whatsappAlt: '¿Prefieres hablar primero? Escríbenos por WhatsApp.',
};

export const footer = {
  hours: 'Lunes a viernes, 9:00 a. m. a 5:00 p. m. · Sábado, 9:00 a. m. a 1:00 p. m.',
  note: 'Ginecología y obstetricia, con atención confidencial.',
  legal: '© 2026 Clínica Ginecológica Dra. Andrea.',
  // Cada línea solo se publica completa: sin el número no dice nada.
  credentials: [
    'Médica responsable: colegiado activo n.º [pendiente: número de colegiado].',
    'Licencia sanitaria MSPAS n.º [pendiente: número de licencia sanitaria].',
  ],
  privacyLink: 'Aviso de privacidad',
};

// Borrador de aviso de privacidad. Guatemala no tiene aún ley general de protección de datos;
// este texto debe revisarlo un abogado antes de darlo por final. Incluye datos de salud.
export const privacy = {
  title: 'Aviso de privacidad',
  intro: 'Te explicamos qué datos pedimos, para qué los usamos y cómo puedes pedir que los corrijamos o los borremos.',
  updated: 'Última actualización: noviembre de 2026. [pendiente: revisión legal]',
  sections: [
    {
      title: 'Quién es responsable de tus datos',
      paragraphs: [
        'Clínica Ginecológica Dra. Andrea, con domicilio en [pendiente: dirección completa], Ciudad de Guatemala. Para cualquier asunto sobre tus datos escríbenos a [pendiente: correo], llámanos al [pendiente: teléfono] o contáctanos por WhatsApp.',
      ],
    },
    {
      title: 'Qué datos pedimos',
      paragraphs: [
        'Al reservar tu cita te pedimos nombre, teléfono o WhatsApp y, si quieres, correo electrónico, el servicio y un motivo de consulta. Te recomendamos no escribir información médica detallada en el formulario: la revisamos contigo en consulta.',
        site.analytics.websiteId
          ? 'Contamos visitas y clics con Umami, sin cookies y sin identificarte. Este sitio no usa cookies publicitarias.'
          : 'Este sitio no usa herramientas de analítica ni cookies publicitarias.',
      ],
    },
    {
      title: 'Para qué los usamos',
      paragraphs: [
        'Solo para confirmar, cambiar o recordarte tu cita y preparar tu consulta y, si lo autorizas en el formulario, para recordarte agendar tu control. No vendemos ni cedemos tus datos, y no te enviaremos publicidad sin tu permiso.',
      ],
    },
    {
      title: 'Servicios que nos ayudan',
      paragraphs: [
        'Las solicitudes de cita se guardan en Bichitech, el sistema de gestión de la clínica, cifradas y separadas de las de otras clínicas. Los avisos pueden llegarte por correo o WhatsApp. El proveedor que aloja este sitio puede registrar datos técnicos, como la dirección IP, para su funcionamiento y seguridad.',
      ],
    },
    {
      title: 'Cuánto tiempo los guardamos',
      paragraphs: [
        'Los datos de una solicitud se conservan mientras sean necesarios para atenderte. [pendiente: plazo de conservación]',
        'Tu expediente clínico se maneja aparte, con la confidencialidad y el secreto profesional que exige la práctica médica.',
      ],
    },
    {
      title: 'Tus derechos',
      paragraphs: [
        'Puedes pedirnos en cualquier momento ver, corregir o borrar tus datos de reserva. Respondemos tu solicitud por el mismo medio por el que nos escribas.',
      ],
    },
  ],
};
