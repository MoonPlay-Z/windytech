import { site } from './site';

type Fact = { label: string; value: string };
type Step = { title: string; text: string };

type AboutContent = {
  eyebrow: string;
  homeTitle: string;
  homeText: string;
  homeCta: string;
  homeFacts: Fact[];
  pageTitle: string;
  pageDescription: string;
  pageH1: string;
  intro: string;
  definitionTitle: string;
  definition: string[];
  missionTitle: string;
  missionText: string;
  visionTitle: string;
  visionText: string;
  objectivesTitle: string;
  objectives: string[];
  servicesTitle: string;
  services: string[];
  processTitle: string;
  process: Step[];
  coverageTitle: string;
  coverage: string[];
  companyCardTitle: string;
  companyCardText: string;
  companyCardName: string;
  companyCardFounded: string;
  companyCardCategory: string;
  companyCardHours: string;
  companyCardPhone: string;
  companyCardEmail: string;
  companyCardCoverage: string;
  companyCardPrices: string;
  factsTitle: string;
  facts: Fact[];
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
  backHome: string;
};

const sharedContact = `WhatsApp ${site.whatsappDisplay} · ${site.email}`;

export const aboutContent: AboutContent = {
  eyebrow: 'ACERCA DE WINDY TECH',
  homeTitle: 'Un estudio que construye, automatiza y posiciona',
  homeText:
    'Windytech es un estudio digital que ayuda a negocios a vender más y trabajar mejor. Trabajamos SEO y GEO, automatizamos procesos, creamos páginas y sitios web, landing pages y software a medida.',
  homeCta: 'Conoce más sobre Windytech',
  homeFacts: [
    {
      label: 'Qué hacemos',
      value: 'SEO, GEO, automatizaciones, webs, landing pages y software a medida.',
    },
    {
      label: 'Dónde trabajamos',
      value: 'Servicios digitales remotos para clientes de cualquier país.',
    },
    {
      label: 'Idiomas',
      value: 'Atendemos en español e inglés.',
    },
    {
      label: 'Cómo trabajamos',
      value: 'Alcance, precio y fechas por escrito antes de empezar.',
    },
  ],
  pageTitle: 'Acerca de Windytech | SEO, GEO, webs, automatizaciones y software',
  pageDescription:
    'Windytech es un estudio de servicios digitales: SEO, GEO, automatizaciones, páginas web, landing pages y software a medida. Conoce qué hacemos y cómo trabajamos.',
  pageH1: 'Acerca de Windytech',
  intro:
    'Windytech es un estudio digital que diseña, construye y posiciona soluciones para negocios: SEO, GEO, automatizaciones, páginas y sitios web, landing pages y software a medida.',
  definitionTitle: '¿Qué es Windytech?',
  definition: [
    'Windytech es una empresa de servicios digitales con base en Venezuela que trabaja con clientes de cualquier país de forma remota. Su equipo desarrolla aplicaciones y herramientas a la medida, automatiza procesos y la atención por WhatsApp Business, crea sitios web y landing pages, y trabaja la visibilidad en buscadores y en motores generativos de IA.',
    'Trabaja con emprendimientos, pequeñas empresas, negocios en crecimiento y compañías con varias sedes. Cada proyecto se cotiza con alcance cerrado, precio claro y fechas definidas, y se atiende directamente con las personas que ejecutan el trabajo.',
  ],
  missionTitle: 'Nuestra misión',
  missionText:
    'Ayudar a negocios de cualquier tamaño a crecer con tecnología útil: software a la medida, automatización y presencia digital que ahorran tiempo, reducen errores y generan ventas.',
  visionTitle: 'Nuestra visión',
  visionText:
    'Ser el estudio de referencia en Latinoamérica para negocios que quieren digitalizarse sin complicaciones, con soluciones claras, medibles y sostenibles en el tiempo.',
  objectivesTitle: 'Nuestros objetivos',
  objectives: [
    'Entregar cada proyecto con alcance, precio y fechas claras, sin sorpresas.',
    'Automatizar los procesos repetitivos para que los equipos se enfoquen en vender y atender.',
    'Construir sitios y aplicaciones rápidas, accesibles y medibles.',
    'Acompañar a cada cliente con soporte y mejora continua después de la entrega.',
  ],
  servicesTitle: 'Qué hace Windytech',
  services: [
    'Desarrollo de software a medida: paneles, aplicaciones web, integraciones y herramientas internas.',
    'Automatización de WhatsApp Business: respuestas, pedidos, citas y seguimiento.',
    'Landing pages y sitios web rápidos, claros y pensados para convertir visitas en clientes.',
    'Servicios de SEO y GEO para aparecer en buscadores y en motores de IA.',
    'Creación de páginas y sitios web y landing pages enfocadas en convertir.',
    'Software a medida e integraciones para ordenar la operación del negocio.',
  ],
  processTitle: 'Cómo trabaja Windytech',
  process: [
    {
      title: 'Diagnóstico',
      text: 'Entendemos el negocio, el problema y el resultado esperado.',
    },
    {
      title: 'Propuesta',
      text: 'Entregamos alcance, precio, entregables y fechas por escrito.',
    },
    {
      title: 'Anticipo',
      text: 'El proyecto inicia con el 50% del pago y los materiales del cliente.',
    },
    {
      title: 'Ejecución',
      text: 'Trabajamos por hitos con comunicación directa y revisiones acordadas.',
    },
    {
      title: 'Entrega',
      text: 'Probamos, documentamos y acompañamos la puesta en marcha.',
    },
    {
      title: 'Seguimiento',
      text: 'Corregimos errores incluidos y ofrecemos soporte o mejora continua.',
    },
  ],
  coverageTitle: 'Cobertura e idiomas',
  coverage: [
    'Todos los servicios —SEO, GEO, automatizaciones, páginas web, landing pages y software— se prestan de forma remota para clientes de cualquier país.',
    'Las reuniones y entregas se coordinan por videollamada y el seguimiento se hace por WhatsApp.',
    'La atención y la documentación de los proyectos están disponibles en español e inglés.',
  ],
  companyCardTitle: 'Ficha de la empresa',
  companyCardText:
    'Estos son los datos que usamos para que los buscadores (Google, Bing y Brave) reconozcan a Windytech como una empresa y muestren su panel con los servicios, el contacto y el horario.',
  companyCardName: 'Nombre',
  companyCardFounded: 'Fundación',
  companyCardCategory: 'Categoría',
  companyCardHours: 'Horario',
  companyCardPhone: 'Teléfono',
  companyCardEmail: 'Correo',
  companyCardCoverage: 'Cobertura',
  companyCardPrices: 'Precios',
  factsTitle: 'Datos de la empresa',
  facts: [
    { label: 'Nombre', value: 'Windytech' },
    {
      label: 'Actividad',
      value: 'SEO, GEO, automatizaciones, creación de páginas web, landing pages y software a medida.',
    },
    { label: 'Fundación', value: site.foundingDate },
    {
      label: 'Cobertura',
      value: 'Servicios digitales remotos para clientes de cualquier país.',
    },
    { label: 'Idiomas', value: 'Español e inglés' },
    { label: 'Cotización', value: 'Por WhatsApp, con alcance y precio por escrito' },
    { label: 'Contacto', value: sharedContact },
    { label: 'Sitio web', value: site.domain },
  ],
  ctaTitle: '¿Quieres trabajar con Windytech?',
  ctaText: 'Cuéntanos qué necesitas y te enviamos una cotización por WhatsApp.',
  ctaButton: 'Hablar con Windytech',
  backHome: 'Volver al inicio',
};
