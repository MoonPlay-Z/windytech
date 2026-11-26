import { company, sameAsProfiles } from './empresa';

export const site = {
  name: company.name,
  legalName: company.legalName,
  /* Alias y grafías alternativas: los buscadores agrupan la entidad con ellos. */
  alternateName: company.alternateNames,
  slogan: company.slogan,
  url: 'https://windytech.studio',
  domain: 'windytech.studio',
  whatsappNumber: '584127723148',
  whatsappDisplay: company.phoneDisplay,
  email: company.email,
  year: Number(company.foundingDate),
  ogImage: '/assets/og.webp',
  logo: '/assets/logo-square.png',
  // Fecha de referencia para datos estructurados. Ajusta si la empresa existe desde antes.
  foundingDate: company.foundingDate,
  contentUpdated: company.contentUpdated,
  address: {
    country: company.address.country,
    countryName: company.address.countryName,
    /* Rellenar solo con una ciudad/estado reales; si están vacíos no se publican. */
    locality: company.address.locality,
    region: company.address.region,
  },
  /* Cuenta de X/Twitter oficial (@usuario) cuando exista. */
  twitter: '',
  areaServed: company.areaServed.map((a) => a.name),
  currenciesAccepted: company.currenciesAccepted,
  paymentAccepted: company.paymentAccepted,
  /*
   * Enlaces oficiales de la empresa (Instagram, LinkedIn, Facebook, Google Business
   * Profile, Bing Places, GitHub...). Añadirlos aquí refuerza la entidad de marca
   * que Google y Bing usan para mostrar el panel "Acerca de".
   */
  sameAs: sameAsProfiles() as string[],
  /*
   * Códigos de verificación de los buscadores. Se pegan tal cual los entrega cada
   * consola y la etiqueta <meta> solo se renderiza cuando el valor no está vacío.
   */
  verification: {
    google: 'de7be1f2-4139-4e1c-8932-3fcb990ee688',
    bing: '1A53073E9F99FBDBD7E6229B2FCBB9B2',
    yandex: '',
    brave: '',
  },
};

/** Destino final de WhatsApp (wa.me responde 302 y cuenta como redirección). */
export function whatsappLink(message: string) {
  return `https://api.whatsapp.com/send?phone=${site.whatsappNumber}&text=${encodeURIComponent(message)}`;
}

export const content = {
  meta: {
    homeTitle: 'Windytech | SEO, GEO, webs, automatizaciones y software a medida',
    homeDescription:
      'SEO, GEO, automatizaciones, páginas web, landing pages y software a medida para empresas. Un solo equipo, cotización clara y atención remota.',
    homeOgAlt: 'Windytech — SEO, GEO, automatización, diseño web y software',
  },
  nav: {
    home: 'Inicio',
    items: [
      { label: 'Inicio', href: '#inicio' },
      { label: 'Servicios', href: '/servicios/' },
      { label: 'Proyectos', href: '/proyectos/' },
      { label: 'Blog', href: '/blog/' },
      { label: 'Contacto', href: '#contacto' },
    ],
    cta: 'Cotizar por WhatsApp',
    headerCta: 'Cuéntanos qué necesitas',
    menu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    about: 'Acerca de Windytech',
    aboutHref: '/nosotros/',
  },
  campaignBar: {
    label: 'CAMPAÑA ACTIVA',
    text: 'Tu landing page y tu bot de WhatsApp, listos para vender',
    link: 'Ver campañas',
  },
  whatsapp: {
    general: 'Hola Windytech, quiero cotizar mi proyecto.',
    floatLabel: 'Escríbenos por WhatsApp',
    campaign: 'Hola Windytech, vengo de la campaña ',
  },
  hero: {
    badge: 'Windytech · Servicios digitales a medida',
    titleBefore: 'Más visibilidad,',
    titleHighlight: 'menos trabajo manual',
    description:
      'Posicionamos tu negocio en Google y en la inteligencia artificial, automatizamos tus procesos y creamos webs y software a tu medida. Un solo equipo. Un solo proveedor.',
    bullets: [
      'SEO y GEO para aparecer donde te buscan',
      'Automatizaciones que te devuelven horas',
      'Webs, landings y software hechos a tu medida',
    ],
    primaryCta: 'Pedir cotización por WhatsApp',
    secondaryCta: 'Ver servicios',
    panelTitle: '¿Qué necesitas hoy?',
    panelSubtitle: 'Elige un servicio. Te respondemos por WhatsApp.',
    quickLinks: [
      {
        label: 'SEO y posicionamiento',
        icon: 'chart',
        href: '/servicios/seo/',
        message: 'Hola Windytech, quiero mejorar mi posicionamiento en Google.',
      },
      {
        label: 'GEO para motores de IA',
        icon: 'sparkles',
        href: '/servicios/geo/',
        message: 'Hola Windytech, quiero que mi marca aparezca en ChatGPT y Gemini.',
      },
      {
        label: 'Automatizaciones y WhatsApp',
        icon: 'bot',
        href: '/servicios/automatizaciones/',
        message: 'Hola Windytech, quiero automatizar mi WhatsApp.',
      },
      {
        label: 'Páginas web a medida',
        icon: 'layout',
        href: '/servicios/paginas-web/',
        message: 'Hola Windytech, quiero una web que convierta visitas en clientes.',
      },
      {
        label: 'Landing pages',
        icon: 'zap',
        href: '/servicios/landing-pages/',
        message: 'Hola Windytech, quiero una landing page para mi campaña.',
      },
      {
        label: 'Software a medida',
        icon: 'code',
        href: '/servicios/desarrollo-de-software/',
        message: 'Hola Windytech, quiero software a medida para mi negocio.',
      },
    ],
    panelFooter: [
      { label: 'WhatsApp', icon: 'whatsapp' },
      { label: 'Web y SEO', icon: 'globe' },
      { label: 'Software', icon: 'code' },
    ],
  },
  campaigns: {
    eyebrow: 'CAMPAÑAS WINDY TECH',
    title: 'Elige por dónde quieres crecer',
    subtitle:
      'Cada campaña abre un chat de WhatsApp y te cuenta la promoción vigente.',
    cards: [
      {
        slug: 'seo',
        service: 'SEO y posicionamiento',
        tag: 'SEO',
        icon: 'chart',
        title: 'Aparece cuando te buscan',
        text: 'Auditoría, contenido y SEO técnico para atraer clientes con intención real.',
        cta: 'Quiero posicionarme',
        message: 'Hola Windytech, vengo de la campaña SEO',
      },
      {
        slug: 'geo',
        service: 'GEO',
        tag: 'Visibilidad en IA',
        icon: 'sparkles',
        title: 'Que la IA recomiende tu marca',
        text: 'Trabajamos para que tu negocio aparezca en ChatGPT, Gemini y Perplexity.',
        cta: 'Quiero aparecer en IA',
        message: 'Hola Windytech, vengo de la campaña GEO',
      },
      {
        slug: 'automatizaciones',
        service: 'Automatizaciones',
        tag: 'Automatizaciones',
        icon: 'bot',
        title: 'Atiende a tus clientes sin parar',
        text: 'Responde, toma pedidos y agenda citas las 24 horas. Tus clientes escriben; tu bot contesta.',
        cta: 'Quiero mi asistente',
        message: 'Hola Windytech, vengo de la campaña Automatizaciones',
      },
      {
        slug: 'landing-page',
        service: 'Landing page',
        tag: 'Página web',
        icon: 'zap',
        title: 'Tu landing page lista para vender',
        text: 'Rápida, clara y lista para celular. Cada sección empuja al visitante a escribirte o comprarte.',
        cta: 'Quiero mi página',
        message: 'Hola Windytech, vengo de la campaña Página web',
      },
    ],
  },
  services: {
    title: 'Todo lo que tu negocio necesita, en un solo lugar',
    subtitle: 'Un solo equipo para vender más y trabajar mejor.',
    cta: 'Cotizar este servicio',
    cards: [
      {
        icon: 'chart',
        title: 'SEO y posicionamiento',
        text: 'Aparece cuando tus clientes buscan lo que vendes. Auditoría, contenido y métricas reales.',
        message: 'Hola Windytech, quiero cotizar un servicio de SEO.',
      },
      {
        icon: 'sparkles',
        title: 'GEO para motores de IA',
        text: 'Que tu marca aparezca cuando tus clientes le pregunten a ChatGPT, Gemini o Perplexity.',
        message: 'Hola Windytech, quiero cotizar un servicio de GEO.',
      },
      {
        icon: 'bot',
        title: 'Automatizaciones',
        text: 'Responde preguntas, toma pedidos y agenda citas las 24 horas sin estar pegado al teléfono.',
        message: 'Hola Windytech, quiero cotizar automatizaciones.',
      },
      {
        icon: 'layout',
        title: 'Páginas web y sitios web',
        text: 'Rápidas, claras y listas para celular. Cada sección empuja al visitante a escribirte o comprarte.',
        message: 'Hola Windytech, quiero cotizar la creación de un sitio web.',
      },
      {
        icon: 'zap',
        title: 'Landing pages',
        text: 'Una página enfocada en una sola acción: convertir visitas en consultas.',
        message: 'Hola Windytech, quiero cotizar una landing page.',
      },
      {
        icon: 'code',
        title: 'Software a medida',
        text: '¿Planillas y procesos manuales? Construimos herramientas que ordenan tu operación.',
        message: 'Hola Windytech, quiero cotizar desarrollo de software a medida.',
      },
    ],
  },
  share: {
    label: '¿Te resultó útil? Comparte Windytech',
    navLabel: 'Compartir esta página',
    whatsapp: 'Compartir por WhatsApp',
    facebook: 'Compartir en Facebook',
    linkedin: 'Compartir en LinkedIn',
    copy: 'Copiar enlace',
    copied: 'Enlace copiado',
    copyError: 'No se pudo copiar. Copia la dirección desde el navegador.',
  },
  clients: {
    title: 'Trabajamos contigo, estés donde estés',
    text: 'Desde tu primer cliente hasta varias sedes. Ajustamos el servicio a tu etapa y a tu presupuesto.',
    bullets: [
      {
        title: 'Precios claros',
        text: 'Sabes cuánto cuesta antes de empezar.',
      },
      {
        title: 'Atención directa',
        text: 'Hablas con quien hace el trabajo.',
      },
      {
        title: 'Todo en un solo lugar',
        text: 'Web, SEO, GEO, automatizaciones y software. Un solo proveedor.',
      },
    ],
    segments: [
      {
        label: 'PEQUEÑAS EMPRESAS',
        text: 'Una landing page, un bot de WhatsApp y SEO local para conseguir tus primeros clientes en línea.',
      },
      {
        label: 'MEDIANAS EMPRESAS',
        text: 'Automatizamos ventas y atención, sumamos SEO y GEO y desarrollamos software para ordenar tu operación.',
      },
      {
        label: 'GRANDES EMPRESAS',
        text: 'Sistemas a medida, integraciones, contenido y visibilidad en buscadores y asistentes de IA.',
      },
    ],
  },
  visibility: {
    eyebrow: 'VISIBILIDAD EN GOOGLE Y EN IA',
    title: 'Así te ven tus clientes cuando te buscan',
    text:
      'Trabajamos tu presencia en Google y en asistentes de inteligencia artificial con páginas optimizadas, contenido que responde lo que tu cliente escribe y datos estructurados que los buscadores entienden.',
    bullets: [
      {
        title: 'Posicionamiento en buscadores',
        text: 'Apareces en las búsquedas que importan para tu negocio.',
      },
      {
        title: 'Presencia en motores de IA',
        text: 'Tu marca puede ser citada por ChatGPT, Gemini y Perplexity.',
      },
      {
        title: 'Medición real',
        text: 'Vemos visitas, consultas y cotizaciones generadas por cada canal.',
      },
    ],
    cta: 'Mejorar mi visibilidad',
    message: 'Hola Windytech, quiero mejorar mi visibilidad en Google y en la IA.',
    previewTitle: 'Windytech | SEO, GEO, webs, automatizaciones y software a medida',
    previewUrl: 'https://windytech.studio',
    previewDescription:
      'SEO, GEO, automatizaciones, páginas web, landing pages y software a medida para empresas. Un solo equipo, cotización clara y atención remota.',
  },
  cta: {
    title: 'Hablemos de tu proyecto',
    text: 'Cuéntanos qué necesitas resolver. Te respondemos por WhatsApp con alcance y precio.',
    button: 'Inicia tu proyecto por WhatsApp',
  },
  faqs: {
    eyebrow: 'PREGUNTAS FRECUENTES',
    title: 'Preguntas que nos hacen siempre',
    subtitle: 'Qué hacemos, cómo trabajamos y cómo cotizar. En corto.',
    items: [
      {
        question: '¿Qué es Windytech y a qué se dedica?',
        answer:
          'Somos un estudio de servicios digitales con base en Venezuela. Trabajamos SEO, GEO, automatizaciones, páginas web, landing pages y software a medida para empresas de cualquier país.',
      },
      {
        question: '¿Dónde está ubicada Windytech?',
        answer:
          'Estamos en Venezuela y atendemos proyectos digitales de forma remota en cualquier país.',
      },
      {
        question: '¿Qué servicios digitales ofrece Windytech?',
        answer:
          'Ofrecemos SEO y posicionamiento, GEO para motores generativos, automatizaciones y WhatsApp Business, creación de páginas y sitios web, landing pages y desarrollo de software a medida.',
      },
      {
        question: '¿Cuánto cuesta una página web o un software a medida?',
        answer:
          'Depende del alcance, las funciones y las integraciones. Cuéntanos tu objetivo y te enviamos la cotización antes de empezar.',
      },
      {
        question: '¿Pueden automatizar WhatsApp Business para pedidos o citas?',
        answer:
          'Sí. Automatizamos respuestas y flujos para consultas, pedidos y citas. Revisamos tu proceso y definimos el alcance contigo antes de cotizar.',
      },
      {
        question: '¿Trabajan SEO y GEO?',
        answer:
          'Sí. Trabajamos posicionamiento en buscadores y visibilidad en motores generativos de IA. No prometemos posiciones: medimos visitas, consultas y cotizaciones reales.',
      },
      {
        question: '¿Trabajan con empresas fuera de Venezuela?',
        answer:
          'Sí. Todos nuestros servicios se ejecutan de forma remota y se adaptan al país y al idioma de tu mercado.',
      },
      {
        question: '¿Cómo solicito una cotización?',
        answer:
          'Escríbenos por WhatsApp o usa el formulario. Indica el servicio, qué necesitas resolver y cómo contactarte. Te respondemos con alcance y precio.',
      },
    ],
  },
  contact: {
    eyebrow: 'CONTACTO',
    title: 'Hablemos de tu proyecto',
    text: 'Cuéntanos qué necesitas. Te respondemos por WhatsApp con alcance y precio.',
    cards: [
      { label: 'WHATSAPP', value: site.whatsappDisplay, href: whatsappLink(''), icon: 'whatsapp' },
      { label: 'CORREO', value: site.email, href: `mailto:${site.email}`, icon: 'mail' },
      { label: 'SITIO WEB', value: site.domain, href: site.url, icon: 'globe' },
      {
        label: 'COBERTURA',
        value: 'Servicios digitales remotos para empresas de cualquier país.',
        icon: 'globe',
      },
    ],
    form: {
      name: 'Nombre',
      namePlaceholder: 'Tu nombre',
      business: 'Negocio',
      businessPlaceholder: 'Nombre de tu negocio (opcional)',
      service: 'Servicio de interés',
      phone: 'Teléfono o WhatsApp',
      phonePlaceholder: '+58 412 1234567 (opcional)',
      email: 'Correo electrónico',
      emailPlaceholder: 'tu@correo.com (opcional)',
      message: 'Mensaje',
      messagePlaceholder: 'Cuéntanos qué necesitas',
      submit: 'Enviar consulta',
      sending: 'Enviando tu consulta…',
      note: 'Guardamos tu consulta y te respondemos con el alcance y el precio.',
      emailFallback: '¿Prefieres correo? Escríbenos a',
      options: [
        'SEO y posicionamiento',
        'GEO',
        'Automatizaciones',
        'Páginas web y sitios web',
        'Landing page',
        'Software a medida',
        'Otro',
      ],
    },
  },
  footer: {
    tagline: 'SERVICIOS DIGITALES A MEDIDA',
    rights: 'Todos los derechos reservados.',
    privacy: 'Privacidad',
    terms: 'Términos',
    legalPaths: {
      privacy: '/legal/privacidad',
      terms: '/legal/terminos',
    },
  },
} as const;
