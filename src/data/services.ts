export type ServiceFaq = { question: string; answer: string };
export type ServiceFeature = { title: string; text: string };
export type ServiceFact = { label: string; value: string };

export type ServiceContent = {
  slug: string;
  icon: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  intro: string;
  cardText: string;
  quickFacts: ServiceFact[];
  includesTitle: string;
  includes: ServiceFeature[];
  processTitle: string;
  process: ServiceFeature[];
  useCasesTitle: string;
  useCases: string[];
  pricingTitle: string;
  pricing: string[];
  faqTitle: string;
  faqs: ServiceFaq[];
  relatedTitle: string;
  related: string[];
  ctaTitle: string;
  ctaText: string;
  message: string;
};

export type Service = {
  id: string;
  /** Ruta de la página del servicio. */
  path: string;
  content: ServiceContent;
};

export const serviceHub = {
  path: '/servicios/',
  altPath: '/en/services/',
  title: 'Servicios | SEO, GEO, automatizaciones, webs y software a medida — Windytech',
  description:
    'Servicios de Windytech: SEO, GEO, automatizaciones, páginas web, landing pages y software a medida. Cotiza por WhatsApp con alcance y precio claros.',
  eyebrow: 'SERVICIOS',
  h1: 'Servicios para vender más y trabajar mejor',
  intro:
    'Seis líneas de trabajo que se combinan según lo que necesite tu negocio. Puedes contratar una sola o unirlas en un mismo proyecto: visibilidad en buscadores y en IA, automatizaciones, webs y software a medida. Cada servicio tiene su página con alcance, proceso y preguntas frecuentes.',
  cta: 'Pedir cotización',
  ctaTitle: '¿No sabes por dónde empezar?',
  ctaText:
    'Cuéntanos qué hace tu negocio y qué te está frenando. Te decimos qué servicio encaja y qué se puede resolver primero.',
  labels: {
    includes: 'Qué incluye',
    process: 'Cómo trabajamos',
    useCases: 'Casos de uso',
    pricing: 'Cómo se cotiza',
    faq: 'Preguntas frecuentes',
    related: 'Otros servicios',
    breadcrumb: 'Ruta de navegación',
    home: 'Inicio',
  },
} as const;

export const services: Service[] = [
  {
    id: 'seo',
    path: '/servicios/seo/',

    content: {
      slug: 'seo',
      icon: 'chart',
      title: 'SEO y posicionamiento en buscadores',
      metaTitle: 'SEO y posicionamiento en Google | Windytech',
      metaDescription:
        'Auditoría SEO, contenido y SEO técnico para aparecer cuando tus clientes buscan lo que vendes. Reportes claros y trabajo medible con Windytech.',
      eyebrow: 'SEO',
      intro:
        'Trabajamos para que tu negocio aparezca cuando alguien busca lo que vendes. Empezamos por una auditoría honesta: revisamos indexación, velocidad, contenido y enlaces, ordenamos las acciones por impacto y medimos cada mes lo que cambia. Sin promesas de primera página en una semana.',
      cardText:
        'Aparece cuando tus clientes te buscan: auditoría, SEO técnico, contenido y medición real.',
      quickFacts: [
        { label: 'Enfoque', value: 'SEO técnico + contenido' },
        { label: 'Revisión', value: 'Reporte mensual' },
        { label: 'Alcance', value: 'Local, nacional e internacional' },
      ],
      includesTitle: 'Qué incluye',
      includes: [
        {
          title: 'Auditoría SEO',
          text: 'Revisamos indexación, velocidad, estructura, contenido, enlaces y datos estructurados para detectar lo que frena el crecimiento.',
        },
        {
          title: 'Palabras clave e intención',
          text: 'Elegimos búsquedas con intención real y planificamos páginas o artículos que respondan lo que tu cliente escribe.',
        },
        {
          title: 'SEO técnico',
          text: 'Corregimos metadatos, encabezados, sitemap, robots, canonical, rastreo y rendimiento para que los buscadores entiendan tu sitio.',
        },
        {
          title: 'Contenido y medición',
          text: 'Publicamos contenido útil y conectamos analítica para saber cuántas visitas, consultas y cotizaciones genera cada página.',
        },
      ],
      processTitle: 'Cómo trabajamos',
      process: [
        {
          title: 'Diagnóstico',
          text: 'Revisamos el sitio, la competencia y las búsquedas que importan para tu negocio.',
        },
        {
          title: 'Plan priorizado',
          text: 'Ordenamos las acciones por impacto y esfuerzo, con objetivos y fechas realistas.',
        },
        {
          title: 'Ejecución',
          text: 'Corregimos la base técnica, publicamos contenido y medimos con herramientas de analítica.',
        },
        {
          title: 'Revisión mensual',
          text: 'Cada mes revisamos posiciones, clics, impresiones y consultas recibidas para ajustar el plan.',
        },
      ],
      useCasesTitle: 'Casos de uso',
      useCases: [
        'Negocios locales que quieren aparecer en Google y Maps.',
        'Sitios que ya reciben tráfico pero no convierten consultas.',
        'Empresas nuevas que necesitan construir autoridad desde cero.',
        'Marcas que migran de plataforma y quieren conservar su posicionamiento.',
      ],
      pricingTitle: 'Cómo se cotiza',
      pricing: [
        'La auditoría inicial se cotiza como proyecto cerrado.',
        'El trabajo continuo se cotiza por cuota mensual de contenido, técnica y enlaces.',
        'El precio sube con el número de páginas, idiomas y mercados objetivo.',
      ],
      faqTitle: 'Preguntas frecuentes',
      faqs: [
        {
          question: '¿En cuánto tiempo veré resultados?',
          answer:
            'Las correcciones técnicas pueden reflejarse en días. El posicionamiento orgánico por palabras competidas suele tomar de tres a seis meses, y depende de la competencia, el contenido y los enlaces.',
        },
        {
          question: '¿Garantizan la primera posición?',
          answer:
            'No. Nadie que trabaje de forma legítima puede garantizar el primer puesto: Google no lo vende ni lo promete. Lo que sí garantizamos es trabajo medible y reportes honestos.',
        },
        {
          question: '¿Necesito una web nueva para hacer SEO?',
          answer:
            'No siempre. Si tu sitio actual tiene una base sana, trabajamos sobre él. Si la estructura o la velocidad lo frenan, te proponemos una página web o landing nueva antes de invertir en contenido.',
        },
        {
          question: '¿Incluye publicidad?',
          answer:
            'El SEO es orgánico. La publicidad es una línea aparte que se puede combinar cuando necesites resultados inmediatos mientras el posicionamiento madura.',
        },
        {
          question: '¿Trabajan con negocios fuera de Venezuela?',
          answer:
            'Sí. El SEO se ejecuta de forma remota y adaptamos la estrategia al país y al idioma de tu mercado.',
        },
      ],
      relatedTitle: 'Otros servicios',
      related: ['geo', 'paginas-web', 'landing-pages'],
      ctaTitle: 'Deja de depender de la suerte para conseguir clientes',
      ctaText:
        'Si tu negocio no aparece cuando buscan lo que vendes, empezamos con una auditoría honesta y un plan priorizado.',
      message: 'Hola Windytech, quiero cotizar un servicio de SEO y posicionamiento.',
    },
  },
  {
    id: 'geo',
    path: '/servicios/geo/',

    content: {
      slug: 'geo',
      icon: 'sparkles',
      title: 'GEO — visibilidad en motores generativos',
      metaTitle: 'GEO y visibilidad en ChatGPT, Gemini y Perplexity | Windytech',
      metaDescription:
        'Optimizamos tu marca para que los motores generativos de IA la encuentren, la entiendan y la recomienden. Contenido, datos estructurados y autoridad.',
      eyebrow: 'GEO · GENERATIVE ENGINE OPTIMIZATION',
      intro:
        'Cada vez más personas preguntan a ChatGPT, Gemini, Perplexity o Copilot antes de decidir qué comprar. El GEO (Generative Engine Optimization) trabaja para que tu negocio aparezca en esas respuestas: contenido claro, datos estructurados, autoridad verificable y señales que los rastreadores de IA pueden interpretar.',
      cardText:
        'Que tu negocio aparezca también cuando tus clientes preguntan a la inteligencia artificial.',
      quickFacts: [
        { label: 'Canales', value: 'ChatGPT, Gemini, Perplexity, Copilot' },
        { label: 'Base', value: 'Contenido + datos estructurados' },
        { label: 'Medición', value: 'Presencia y menciones' },
      ],
      includesTitle: 'Qué incluye',
      includes: [
        {
          title: 'Diagnóstico de visibilidad en IA',
          text: 'Comprobamos cómo responden los motores generativos sobre tu sector y si tu marca aparece, cómo se describe y qué fuentes citan.',
        },
        {
          title: 'Contenido respondible',
          text: 'Reescribimos y ampliamos páginas con respuestas directas, preguntas frecuentes y lenguaje que los modelos puedan citar con contexto.',
        },
        {
          title: 'Datos estructurados y entidad',
          text: 'Implementamos schema.org, llms.txt y señales de entidad coherentes para que la IA identifique quién eres y qué ofreces.',
        },
        {
          title: 'Autoridad y mediciones',
          text: 'Reforzamos perfiles oficiales y medimos menciones, citas y cambios en las respuestas de los asistentes.',
        },
      ],
      processTitle: 'Cómo trabajamos',
      process: [
        {
          title: 'Medición inicial',
          text: 'Probamos preguntas reales de tu sector en varios asistentes y registramos qué marcas recomiendan.',
        },
        {
          title: 'Plan de entidad y contenido',
          text: 'Definimos las páginas y señales que hay que reforzar para que tu negocio sea una respuesta natural.',
        },
        {
          title: 'Implementación',
          text: 'Ajustamos contenido, metadatos, datos estructurados y archivos de instrucciones para rastreadores de IA.',
        },
        {
          title: 'Seguimiento',
          text: 'Repetimos las mismas preguntas cada mes y comparamos cómo cambió la presencia de tu marca.',
        },
      ],
      useCasesTitle: 'Casos de uso',
      useCases: [
        'Empresas B2B que necesitan ser citadas cuando un cliente pregunta por Proveedores.',
        'Marcas que quieren aparecer en recomendaciones de herramientas y servicios.',
        'Negocios con presencia en Google pero invisibles en asistentes de IA.',
        'Sitios que quieren prepararse para un tráfico que ya no empieza en un buscador clásico.',
      ],
      pricingTitle: 'Cómo se cotiza',
      pricing: [
        'El diagnóstico inicial se cotiza como proyecto cerrado.',
        'El acompañamiento mensual incluye contenido, ajustes técnicos y medición de menciones.',
        'Se puede contratar junto con SEO: ambos comparten base técnica y contenido.',
      ],
      faqTitle: 'Preguntas frecuentes',
      faqs: [
        {
          question: '¿Qué es GEO?',
          answer:
            'Es la optimización para motores generativos: el objetivo es que los asistentes de IA encuentren, entiendan y citen tu marca cuando responden a preguntas de tus clientes potenciales.',
        },
        {
          question: '¿Es lo mismo que SEO?',
          answer:
            'No. El SEO busca posiciones en buscadores; el GEO busca que tu marca sea parte de la respuesta en un modelo de lenguaje. Comparten técnica y contenido, pero se miden de forma distinta.',
        },
        {
          question: '¿Puedo aparecer en ChatGPT o Gemini?',
          answer:
            'Los modelos citan fuentes públicas y buscan señales de autoridad. No se puede comprar una respuesta, pero sí construir el contenido y la estructura que facilitan que tu marca sea citada.',
        },
        {
          question: '¿Cómo se mide el GEO?',
          answer:
            'Con un conjunto fijo de preguntas que se repiten en cada asistente. Registramos si apareces, cómo se describe tu marca y qué páginas se citan.',
        },
        {
          question: '¿Necesito cambiar mi sitio web?',
          answer:
            'No necesariamente. En muchos casos basta con reforzar contenido, añadir preguntas frecuentes y publicar datos estructurados y un archivo llms.txt.',
        },
      ],
      relatedTitle: 'Otros servicios',
      related: ['seo', 'paginas-web', 'desarrollo-de-software'],
      ctaTitle: 'Aparece también donde empiezan las decisiones',
      ctaText:
        'Si tus clientes ya le preguntan a una IA qué servicio contratar, tu negocio debería estar en esa respuesta.',
      message: 'Hola Windytech, quiero cotizar un servicio de GEO para aparecer en motores de IA.',
    },
  },
  {
    id: 'automatizaciones',
    path: '/servicios/automatizaciones/',

    content: {
      slug: 'automatizaciones',
      icon: 'bot',
      title: 'Automatizaciones y WhatsApp Business',
      metaTitle: 'Automatizaciones y bots de WhatsApp Business | Windytech',
      metaDescription:
        'Bots de WhatsApp, flujos automáticos e integraciones para atender clientes, tomar pedidos y agendar citas sin estar pegado al teléfono.',
      eyebrow: 'AUTOMATIZACIONES',
      intro:
        'Configuramos un asistente de WhatsApp que responde preguntas frecuentes, toma pedidos y agenda citas sin que tu equipo esté pegado al teléfono. Y cuando el proceso va más allá del chat, conectamos herramientas para que los datos viajen solos entre WhatsApp, formularios, hojas y sistemas internos.',
      cardText:
        'Responde, toma pedidos y agenda citas las 24 horas. Tus clientes escriben; tu sistema contesta.',
      quickFacts: [
        { label: 'Canal', value: 'WhatsApp Business' },
        { label: 'Configuración', value: '2 a 4 semanas' },
        { label: 'Idiomas', value: 'Español e inglés' },
      ],
      includesTitle: 'Qué incluye',
      includes: [
        {
          title: 'Flujos de conversación',
          text: 'Diseñamos respuestas para las preguntas reales de tus clientes: precios, horarios, stock, envíos y formas de pago.',
        },
        {
          title: 'Toma de pedidos y citas',
          text: 'El cliente elige productos o reserva un horario, confirma sus datos y recibe recordatorios automáticos.',
        },
        {
          title: 'Integraciones',
          text: 'Conectamos el chat con tus formularios, base de datos, hojas de cálculo y herramientas internas para no copiar datos a mano.',
        },
        {
          title: 'Atención humana cuando importa',
          text: 'El bot transfiere la conversación a una persona en reclamos, casos complejos o cuando el cliente lo pide.',
        },
      ],
      processTitle: 'Cómo trabajamos',
      process: [
        {
          title: 'Mapa de conversaciones',
          text: 'Revisamos tus mensajes actuales y definimos qué se responde solo y qué pasa a una persona.',
        },
        {
          title: 'Diseño del flujo',
          text: 'Escribimos las respuestas, menús y reglas con tu tono de marca y validamos contigo.',
        },
        {
          title: 'Implementación',
          text: 'Conectamos el número y las herramientas, probamos casos reales y ajustamos antes de abrirlo a clientes.',
        },
        {
          title: 'Medición y mejora',
          text: 'Revisamos conversaciones y preguntas sin responder para ampliar el flujo cada mes.',
        },
      ],
      useCasesTitle: 'Casos de uso',
      useCases: [
        'Tiendas que reciben pedidos y consultas de precio por WhatsApp.',
        'Clínicas, salones y talleres que agendan citas por chat.',
        'Equipos que pasan datos del chat a hojas, formularios o su sistema interno.',
        'Negocios que quieren responder fuera del horario de oficina.',
      ],
      pricingTitle: 'Cómo se cotiza',
      pricing: [
        'El precio depende de la cantidad de flujos, productos y sistemas conectados.',
        'La configuración se cobra una vez; el mantenimiento mensual es opcional.',
        'Los costos de la API oficial de WhatsApp los asume la empresa y se cotizan aparte.',
      ],
      faqTitle: 'Preguntas frecuentes',
      faqs: [
        {
          question: '¿Es legal automatizar WhatsApp?',
          answer:
            'Sí, cuando usas la API oficial de WhatsApp Business y tus clientes inician o aceptan la conversación. No trabajamos con envíos masivos ni con números personales no autorizados.',
        },
        {
          question: '¿El bot reemplaza a mi equipo?',
          answer:
            'No. Resuelve preguntas repetitivas y toma pedidos simples; cuando el caso es delicado o el cliente lo pide, pasa la conversación a una persona.',
        },
        {
          question: '¿Puedo usar mi número actual?',
          answer:
            'Sí, si migramos el número a la API oficial. Te explicamos qué cambia y cómo mantener el historial de conversaciones.',
        },
        {
          question: '¿Se puede automatizar algo más además del chat?',
          answer:
            'Sí. Podemos conectar formularios, correos, bases de datos y sistemas internos para que las tareas repetitivas se ejecuten solas y con registro.',
        },
        {
          question: '¿Qué pasa si el bot no entiende?',
          answer:
            'El flujo incluye una salida clara: pide aclaración una vez y luego deriva a una persona para no dejar al cliente atrapado.',
        },
      ],
      relatedTitle: 'Otros servicios',
      related: ['desarrollo-de-software', 'paginas-web', 'seo'],
      ctaTitle: 'Deja de responder lo mismo todo el día',
      ctaText:
        'Si tu WhatsApp recibe las mismas preguntas, pedidos y citas cada día, un asistente bien diseñado te libera horas de trabajo.',
      message: 'Hola Windytech, quiero cotizar automatizaciones y un bot de WhatsApp Business.',
    },
  },
  {
    id: 'web',
    path: '/servicios/paginas-web/',

    content: {
      slug: 'paginas-web',
      icon: 'layout',
      title: 'Creación de páginas web y sitios web',
      metaTitle: 'Creación de páginas web y sitios web a medida | Windytech',
      metaDescription:
        'Diseñamos y desarrollamos páginas web y sitios web a medida, rápidos, claros y listos para móvil, con SEO técnico y publicación.',
      eyebrow: 'CREACIÓN DE PÁGINAS WEB',
      intro:
        'Creamos páginas web y sitios completos a medida: rápidos, claros y adaptados a celular, pensados para que el visitante entienda qué vendes y te escriba o te compre. No entregamos plantillas sin criterio: definimos estructura, textos, velocidad y botones de contacto antes de diseñar.',
      cardText:
        'Sitios web y páginas a medida, rápidas y claras, pensadas para que el visitante te escriba o te compre.',
      quickFacts: [
        { label: 'Tipo', value: 'Sitio web o página a medida' },
        { label: 'Entrega', value: '3 a 6 semanas' },
        { label: 'Incluye', value: 'Dominio y correo' },
      ],
      includesTitle: 'Qué incluye',
      includes: [
        {
          title: 'Estructura y textos',
          text: 'Definimos secciones, mensajes y llamadas a la acción a partir de lo que busca tu cliente.',
        },
        {
          title: 'Diseño a medida',
          text: 'Interfaz alineada con tu marca, legible en móvil y sin elementos que distraigan del contacto.',
        },
        {
          title: 'Velocidad y SEO técnico',
          text: 'Imágenes optimizadas, HTML semántico, metadatos, sitemap y datos estructurados.',
        },
        {
          title: 'Publicación y correo',
          text: 'Configuramos dominio, hosting, certificado SSL y correo profesional si lo necesitas.',
        },
      ],
      processTitle: 'Cómo trabajamos',
      process: [
        {
          title: 'Briefing',
          text: 'Entendemos el negocio, el público y la acción que quieres que ocurra en la página.',
        },
        {
          title: 'Propuesta visual',
          text: 'Presentamos estructura y diseño antes de programar para ajustar sin retrabajos.',
        },
        {
          title: 'Desarrollo',
          text: 'Construimos la página, la probamos en móvil y escritorio y medimos su velocidad.',
        },
        {
          title: 'Publicación y formación',
          text: 'Salimos a producción, conectamos el formulario o WhatsApp y te enseñamos a editarla.',
        },
      ],
      useCasesTitle: 'Casos de uso',
      useCases: [
        'Sitio corporativo con servicios, equipo, proyectos y contacto.',
        'Páginas a medida con secciones y funciones específicas para tu operación.',
        'Página de reservas o pedidos conectada a WhatsApp.',
        'Portafolio profesional para consultores y estudios.',
      ],
      pricingTitle: 'Cómo se cotiza',
      pricing: [
        'El precio depende del número de páginas, las secciones a medida y las integraciones.',
        'Incluye diseño, desarrollo, publicación y una ronda de ajustes.',
        'Dominio, hosting y correo se cotizan según el proveedor que elijas.',
      ],
      faqTitle: 'Preguntas frecuentes',
      faqs: [
        {
          question: '¿Cuánto tarda un sitio web?',
          answer:
            'Un sitio sencillo suele tomar de tres a cuatro semanas; uno con varias páginas y funciones a medida, entre cuatro y seis. El plazo empieza cuando tenemos textos y materiales.',
        },
        {
          question: '¿Los textos los escriben ustedes?',
          answer:
            'Sí. Podemos redactarlos a partir de una entrevista, o adaptar los que ya tengas para que sean claros y útiles para buscadores.',
        },
        {
          question: '¿La página será mía?',
          answer:
            'Sí. El dominio, el hosting y el código quedan a tu nombre, con accesos documentados.',
        },
        {
          question: '¿Incluye posicionamiento en Google?',
          answer:
            'Incluye la base técnica: velocidad, metadatos, sitemap y datos estructurados. El posicionamiento sostenido se trabaja con los servicios de SEO y GEO.',
        },
        {
          question: '¿Puedo actualizar la página yo mismo?',
          answer:
            'Sí. Si necesitas editar textos y precios con frecuencia, dejamos una sección administrable y te capacitamos.',
        },
      ],
      relatedTitle: 'Otros servicios',
      related: ['landing-pages', 'seo', 'geo'],
      ctaTitle: 'Tu página debe vender, no solo existir',
      ctaText:
        'Si ya tienes una web que no genera consultas, la revisamos y proponemos una estructura que sí convierta.',
      message: 'Hola Windytech, quiero cotizar la creación de un sitio web o páginas a medida.',
    },
  },
  {
    id: 'landing',
    path: '/servicios/landing-pages/',

    content: {
      slug: 'landing-pages',
      icon: 'zap',
      title: 'Landing pages que convierten',
      metaTitle: 'Landing pages para campañas y lanzamientos | Windytech',
      metaDescription:
        'Diseñamos landing pages rápidas, claras y listas para celular, con una sola acción en mente: que el visitante te escriba o te compre.',
      eyebrow: 'LANDING PAGES',
      intro:
        'Una landing page no es una web pequeña: es una página construida para una sola acción. Diseñamos cada sección para resolver una duda y llevar al visitante al botón de contacto o de compra. La conectamos con tu WhatsApp o formulario y la preparamos para campañas de publicidad.',
      cardText:
        'Una página enfocada en una sola acción: que el visitante te escriba o te compre.',
      quickFacts: [
        { label: 'Tipo', value: 'Una sola página' },
        { label: 'Entrega', value: '2 a 3 semanas' },
        { label: 'Ideal para', value: 'Campañas y lanzamientos' },
      ],
      includesTitle: 'Qué incluye',
      includes: [
        {
          title: 'Mensaje único',
          text: 'Definimos una promesa clara y una sola llamada a la acción para que el visitante no tenga que decidir entre muchas opciones.',
        },
        {
          title: 'Diseño a medida',
          text: 'Estructura visual pensada para móvil, con pruebas sociales, beneficios y objeciones respondidas en el orden correcto.',
        },
        {
          title: 'Conexión con WhatsApp o formulario',
          text: 'El botón lleva al destino que prefieras y guarda la consulta para que no se pierda ningún contacto.',
        },
        {
          title: 'Base técnica y seguimiento',
          text: 'Velocidad, metadatos, eventos de conversión y publicación con dominio y certificado SSL.',
        },
      ],
      processTitle: 'Cómo trabajamos',
      process: [
        {
          title: 'Objetivo y audiencia',
          text: 'Definimos qué acción quieres y a quién va dirigida la campaña.',
        },
        {
          title: 'Copy y estructura',
          text: 'Escribimos el mensaje y ordenamos las secciones antes de diseñar.',
        },
        {
          title: 'Diseño y desarrollo',
          text: 'Construimos la página, la probamos en móvil y conectamos el destino de contacto.',
        },
        {
          title: 'Publicación y ajuste',
          text: 'Salimos a producción y ajustamos según los primeros clics y consultas.',
        },
      ],
      useCasesTitle: 'Casos de uso',
      useCases: [
        'Campaña de publicidad que necesita un destino claro.',
        'Lanzamiento de un producto o servicio nuevo.',
        'Promoción por tiempo limitado con un formulario de inscripción.',
        'Captación de clientes para un servicio específico.',
      ],
      pricingTitle: 'Cómo se cotiza',
      pricing: [
        'Es el formato más económico: una sola página con una sola acción.',
        'Incluye diseño, desarrollo, publicación y una ronda de ajustes.',
        'El tráfico de campañas se gestiona de forma aparte.',
      ],
      faqTitle: 'Preguntas frecuentes',
      faqs: [
        {
          question: '¿Cuánto tarda una landing page?',
          answer:
            'Entre dos y tres semanas, siempre que tengamos el mensaje y los materiales. Es más rápida que un sitio completo porque trabajamos una sola página.',
        },
        {
          question: '¿Sirve para publicidad?',
          answer:
            'Sí. Es el destino ideal para campañas: el visitante llega a una página hecha para ese mensaje, no a una home con muchas distracciones.',
        },
        {
          question: '¿Puedo tener varias landing pages?',
          answer:
            'Sí. Cada campaña puede tener su propia página con un mensaje distinto, manteniendo la misma identidad visual.',
        },
        {
          question: '¿Incluye SEO?',
          answer:
            'Incluye la base técnica y los metadatos. Para posicionar de forma sostenida, recomendamos combinarla con el servicio de SEO.',
        },
        {
          question: '¿La puedo editar yo?',
          answer:
            'Sí. Te dejamos los accesos y, si lo necesitas, una sección administrable para cambiar textos sin depender de nosotros.',
        },
      ],
      relatedTitle: 'Otros servicios',
      related: ['paginas-web', 'seo', 'automatizaciones'],
      ctaTitle: 'Una página, una acción, más consultas',
      ctaText:
        'Si vas a invertir en tráfico, envíalo a una página diseñada para convertirlo en cliente.',
      message: 'Hola Windytech, quiero cotizar una landing page para mi negocio.',
    },
  },
  {
    id: 'software',
    path: '/servicios/desarrollo-de-software/',

    content: {
      slug: 'desarrollo-de-software',
      icon: 'code',
      title: 'Software a medida',
      metaTitle: 'Desarrollo de software a medida | Windytech',
      metaDescription:
        'Creamos sistemas, paneles e integraciones a medida para ordenar ventas, inventario y procesos. Cotización por WhatsApp con alcance, etapas y tiempos claros.',
      eyebrow: 'SOFTWARE A MEDIDA',
      intro:
        'Desarrollamos sistemas web, paneles internos e integraciones para empresas que ya no pueden operar con hojas de cálculo, chats sueltos y programas que no se comunican entre sí. Empezamos por tu operación real y entregamos por etapas, con una versión usable desde las primeras semanas.',
      cardText:
        'Aplicaciones web, paneles, integraciones y herramientas internas diseñadas para tu forma de trabajar.',
      quickFacts: [
        { label: 'Modalidad', value: 'Proyecto por etapas' },
        { label: 'Entrega', value: 'Remota, con demos' },
        { label: 'Alcance', value: 'Definido antes de empezar' },
      ],
      includesTitle: 'Qué incluye',
      includes: [
        {
          title: 'Análisis de procesos',
          text: 'Revisamos cómo vendes, cobras, inventarías y atiendes para detectar dónde se pierde tiempo o dinero.',
        },
        {
          title: 'Aplicación web a medida',
          text: 'Paneles, formularios, reportes y permisos por rol, accesibles desde computadora y celular.',
        },
        {
          title: 'Integraciones',
          text: 'Conexión con WhatsApp, pasarelas de pago, bancos, facturación, correo y sistemas que ya uses.',
        },
        {
          title: 'Migración y soporte',
          text: 'Pasamos tus datos actuales, capacitamos al equipo y acompañamos las primeras semanas de uso.',
        },
      ],
      processTitle: 'Cómo trabajamos',
      process: [
        {
          title: 'Diagnóstico',
          text: 'Una sesión para entender el negocio, los roles y el resultado que necesitas.',
        },
        {
          title: 'Propuesta y alcance',
          text: 'Entregamos módulos, tiempos, responsables y costo antes de escribir código.',
        },
        {
          title: 'Desarrollo por etapas',
          text: 'Cada etapa termina en una versión que puedes probar y usar, no en una demo vacía.',
        },
        {
          title: 'Puesta en marcha',
          text: 'Migración de datos, capacitación, ajustes y soporte para estabilizar la operación.',
        },
      ],
      useCasesTitle: 'Casos de uso',
      useCases: [
        'Sistema de ventas, inventario y caja para tiendas y ferreterías.',
        'Panel de pedidos, despachos y clientes para distribuidores.',
        'Control de citas, servicios y pagos para clínicas y talleres.',
        'Herramientas internas para equipos que hoy trabajan con Excel y WhatsApp.',
      ],
      pricingTitle: 'Cómo se cotiza',
      pricing: [
        'El costo depende del número de módulos, usuarios y sistemas que haya que integrar.',
        'Dividimos el proyecto en etapas para que puedas invertir y validar por partes.',
        'La cotización incluye alcance, entregables, tiempos y forma de pago por escrito.',
      ],
      faqTitle: 'Preguntas frecuentes',
      faqs: [
        {
          question: '¿Cuánto cuesta un software a medida?',
          answer:
            'Depende del alcance. Un módulo puntual es distinto de un sistema completo con inventario, facturación y reportes. Después del diagnóstico entregamos una cotización cerrada por etapas, sin costos sorpresa.',
        },
        {
          question: '¿Cuánto tarda el desarrollo?',
          answer:
            'Un módulo pequeño puede estar listo en pocas semanas; un sistema completo suele trabajarse por etapas durante varios meses. Preferimos entregas parciales antes que un lanzamiento único al final.',
        },
        {
          question: '¿Puedo usar mi sistema actual y agregar módulos?',
          answer:
            'Sí, si el sistema permite integraciones o acceso a su base de datos. Si no, evaluamos reemplazarlo por partes para no detener la operación.',
        },
        {
          question: '¿El software queda a mi nombre?',
          answer:
            'Sí. El código y los datos del proyecto quedan a nombre de tu empresa, con documentación de acceso y respaldo.',
        },
        {
          question: '¿Ofrecen mantenimiento después de entregar?',
          answer:
            'Sí. Ofrecemos soporte y mantenimiento mensual para corregir fallas, actualizar dependencias y añadir mejoras.',
        },
      ],
      relatedTitle: 'Otros servicios',
      related: ['automatizaciones', 'paginas-web', 'geo'],
      ctaTitle: 'Cuéntanos qué necesitas automatizar',
      ctaText:
        'Si tu operación depende de Excel, papel o mensajes sueltos, podemos ayudarte a ordenarla con un sistema a medida.',
      message: 'Hola Windytech, quiero cotizar desarrollo de software a medida.',
    },
  },
];

/** Ruta de la página del servicio (el sitio es solo en español). */
export function servicePath(service: Service): string {
  return service.path;
}

export function serviceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.content.slug === slug);
}
