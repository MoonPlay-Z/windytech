/**
 * Ciudades donde trabajamos y referencia político-administrativa de Venezuela.
 *
 * Cada ciudad tiene contenido propio (cobertura, zonas, plazos y notas), para
 * que las páginas locales sean útiles de verdad y no contenido duplicado.
 *
 * Fuente de los estados: Anexo:Entidades federales de Venezuela (23 estados,
 * Distrito Capital y Dependencias Federales). Fuente de municipios: artículos
 * de cada estado. Ver `documentacion/ESTADOS-VENEZUELA.md`.
 */

export type City = {
  slug: string;
  name: string;
  state: string;
  /** Frase corta para el título y la descripción. */
  claim: string;
  /** Zonas o municipios donde llega el equipo. */
  zones: string[];
  /** Plazo típico de respuesta y entrega del proyecto. */
  delivery: string;
  /** Nota local. Solo si es distinto de la nota general. */
  note: string;
  /** Centro aproximado de la zona, para el área de servicio del schema. */
  latitude: number;
  longitude: number;
  /** Radio del área de servicio en metros (por defecto 50 km). */
  radiusKm?: number;
  /** Datos de contacto de la zona (opcional). */
  phone?: string;
};

export type StateEntity = {
  name: string;
  capital: string;
  type: 'state' | 'district' | 'federal';
  /** Cinco ciudades o localidades principales de la entidad. */
  cities: string[];
};

/**
 * Entidades federales de Venezuela: capital y cinco ciudades principales.
 *
 * Esta lista es referencia geográfica y validación de datos; NO declara
 * cobertura de servicio. Las fichas con página propia están en `CITIES`.
 */
export const VENEZUELA_STATES: StateEntity[] = [
  {
    name: 'Amazonas',
    capital: 'Puerto Ayacucho',
    type: 'state',
    cities: ['Puerto Ayacucho', 'San Fernando de Atabapo', 'La Esmeralda', 'Maroa', 'Alto Orinoco'],
  },
  {
    name: 'Anzoátegui',
    capital: 'Barcelona',
    type: 'state',
    cities: ['Barcelona', 'Puerto La Cruz', 'El Tigre', 'Lechería', 'Anaco'],
  },
  {
    name: 'Apure',
    capital: 'San Fernando',
    type: 'state',
    cities: ['San Fernando', 'Guasdualito', 'Achaguas', 'Biruaca', 'El Amparo'],
  },
  {
    name: 'Aragua',
    capital: 'Maracay',
    type: 'state',
    cities: ['Maracay', 'Turmero', 'La Victoria', 'Villa de Cura', 'Cagua'],
  },
  {
    name: 'Barinas',
    capital: 'Barinas',
    type: 'state',
    cities: ['Barinas', 'Barinitas', 'Sabaneta', 'Santa Bárbara', 'Ciudad Bolivia'],
  },
  {
    name: 'Bolívar',
    capital: 'Ciudad Bolívar',
    type: 'state',
    cities: ['Ciudad Bolívar', 'Ciudad Guayana', 'Upata', 'El Callao', 'Caicara del Orinoco'],
  },
  {
    name: 'Carabobo',
    capital: 'Valencia',
    type: 'state',
    cities: ['Valencia', 'Naguanagua', 'San Diego', 'Puerto Cabello', 'Guacara'],
  },
  {
    name: 'Cojedes',
    capital: 'San Carlos',
    type: 'state',
    cities: ['San Carlos', 'Tinaquillo', 'Tinaco', 'El Baúl', 'Las Vegas'],
  },
  {
    name: 'Delta Amacuro',
    capital: 'Tucupita',
    type: 'state',
    cities: ['Tucupita', 'Pedernales', 'Curiapo', 'Casacoima', 'San José de Amacuro'],
  },
  {
    name: 'Falcón',
    capital: 'Coro',
    type: 'state',
    cities: ['Coro', 'Punto Fijo', 'Puerto Cumarebo', 'Churuguara', 'Tucacas'],
  },
  {
    name: 'Guárico',
    capital: 'San Juan de los Morros',
    type: 'state',
    cities: ['San Juan de los Morros', 'Calabozo', 'Valle de la Pascua', 'Zaraza', 'El Sombrero'],
  },
  {
    name: 'La Guaira',
    capital: 'La Guaira',
    type: 'state',
    cities: ['La Guaira', 'Maiquetía', 'Catia La Mar', 'Macuto', 'Carayaca'],
  },
  {
    name: 'Lara',
    capital: 'Barquisimeto',
    type: 'state',
    cities: ['Barquisimeto', 'Cabudare', 'El Tocuyo', 'Quíbor', 'Carora'],
  },
  {
    name: 'Mérida',
    capital: 'Mérida',
    type: 'state',
    cities: ['Mérida', 'Ejido', 'Tovar', 'Santa Cruz de Mora', 'Mucuchíes'],
  },
  {
    name: 'Miranda',
    capital: 'Los Teques',
    type: 'state',
    cities: ['Los Teques', 'Guarenas', 'Guatire', 'Cúa', 'Chacao'],
  },
  {
    name: 'Monagas',
    capital: 'Maturín',
    type: 'state',
    cities: ['Maturín', 'Punta de Mata', 'Temer', 'Aguasay', 'Quiriquire'],
  },
  {
    name: 'Nueva Esparta',
    capital: 'La Asunción',
    type: 'state',
    cities: ['La Asunción', 'Porlamar', 'Pampatar', 'Juan Griego', 'Las Nieves'],
  },
  {
    name: 'Portuguesa',
    capital: 'Guanare',
    type: 'state',
    cities: ['Guanare', 'Acarigua', 'Agua Blanca', 'Araure', 'Ospino'],
  },
  {
    name: 'Sucre',
    capital: 'Cumaná',
    type: 'state',
    cities: ['Cumaná', 'Carúpano', 'Güiria', 'Cumanacoa', 'Irapa'],
  },
  {
    name: 'Táchira',
    capital: 'San Cristóbal',
    type: 'state',
    cities: ['San Cristóbal', 'San Antonio del Táchira', 'Rubio', 'La Grita', 'Táriba'],
  },
  {
    name: 'Trujillo',
    capital: 'Trujillo',
    type: 'state',
    cities: ['Trujillo', 'Valera', 'Boconó', 'Betijoque', 'Escuque'],
  },
  {
    name: 'Yaracuy',
    capital: 'San Felipe',
    type: 'state',
    cities: ['San Felipe', 'Yaritagua', 'Nirgua', 'Chivacoa', 'Cocorote'],
  },
  {
    name: 'Zulia',
    capital: 'Maracaibo',
    type: 'state',
    cities: ['Maracaibo', 'Cabimas', 'Ciudad Ojeda', 'Machiques', 'Santa Rita'],
  },
  {
    name: 'Distrito Capital',
    capital: 'Caracas',
    type: 'district',
    cities: ['Caracas', 'Libertador', 'Santa Rosalía', 'El Valle', 'La Vega'],
  },
  {
    name: 'Dependencias Federales',
    capital: 'Gran Roque',
    type: 'federal',
    cities: ['Gran Roque', 'Cayo de Agua', 'Dos Mosquises', 'Crasquí', 'Francisquí'],
  },
];

/** Las cinco ciudades de referencia de una entidad. */
export function citiesOfState(name: string): string[] {
  return VENEZUELA_STATES.find((item) => item.name === name)?.cities ?? [];
}

/** Tipo de esquema correcto para una entidad (Distrito Capital no es un estado). */
export function stateEntityType(name: string): 'State' | 'AdministrativeArea' {
  const entity = VENEZUELA_STATES.find((item) => item.name === name);
  return entity?.type === 'state' ? 'State' : 'AdministrativeArea';
}

export const CITIES: City[] = [
  {
    slug: 'caracas',
    name: 'Caracas',
    state: 'Distrito Capital',
    claim: 'SEO, GEO y software a medida para negocios de la capital',
    zones: ['Libertador', 'Chacao', 'El Hatillo', 'Baruta', 'Sucre', 'Las Mercedes'],
    delivery: 'Diagnóstico en 1 a 3 días; proyectos por etapas',
    note: 'Atención 100% remota con reuniones por videollamada y seguimiento por WhatsApp.',
    latitude: 10.4806,
    longitude: -66.9036,
    radiusKm: 40,
  },
  {
    slug: 'valencia',
    name: 'Valencia',
    state: 'Carabobo',
    claim: 'Automatizaciones y sitios web para empresas de Carabobo',
    zones: ['Valencia centro', 'Naguanagua', 'San Diego', 'Los Guayos', 'Guacara', 'Bejuma'],
    delivery: 'Diagnóstico en 2 a 5 días; entregas parciales cada semana',
    note: 'Trabajamos con tu equipo de forma remota y documentamos cada entrega.',
    latitude: 10.1838,
    longitude: -68.0039,
  },
  {
    slug: 'maracay',
    name: 'Maracay',
    state: 'Aragua',
    claim: 'Visibilidad y páginas web para comercios de Aragua',
    zones: ['Maracay centro', 'Girardot', 'Turmero', 'Cagua', 'Santa Rita', 'Choroní'],
    delivery: 'Diagnóstico en 2 a 5 días; publicación en 2 a 6 semanas',
    note: 'Incluye SEO local para que tus clientes te encuentren en la zona.',
    latitude: 10.2469,
    longitude: -67.6066,
  },
  {
    slug: 'barquisimeto',
    name: 'Barquisimeto',
    state: 'Lara',
    claim: 'Webs y software a medida para negocios de Lara',
    zones: ['Barquisimeto centro', 'Iribarren', 'Palo Verde', 'Jiménez', 'Torres', 'El Tocuyo'],
    delivery: 'Propuesta en 3 a 7 días según el alcance',
    note: 'Cada proyecto incluye alcance por escrito, hitos y una versión usable desde el inicio.',
    latitude: 10.1011,
    longitude: -69.3294,
  },
  {
    slug: 'maracaibo',
    name: 'Maracaibo',
    state: 'Zulia',
    claim: 'Automatización y páginas web en el occidente',
    zones: [
      'Maracaibo centro',
      'La Guajira',
      'Santa Rita',
      'Machiques',
      'Los Puertos de Altagracia',
      'Catatumbo',
    ],
    delivery: 'Atención remota inmediata; proyectos en 2 a 8 semanas',
    note: 'El acompañamiento remoto cubre toda la región, con reuniones por cita previa.',
    latitude: 10.6448,
    longitude: -71.6275,
  },
  {
    slug: 'puerto-cabello',
    name: 'Puerto Cabello',
    state: 'Carabobo',
    claim: 'SEO y software para la zona portuaria',
    zones: ['Puerto Cabello centro', 'San Esteban', 'Borburata', 'Morón', 'Güigüe', 'Naguanagua'],
    delivery: 'Diagnóstico en 3 a 6 días; entrega por etapas',
    note: 'Sistemas de gestión e integraciones con atención en horario de oficina.',
    latitude: 10.4725,
    longitude: -68.0081,
  },
  {
    slug: 'la-victoria',
    name: 'La Victoria',
    state: 'Aragua',
    claim: 'Soporte y mantenimiento digital en el centro del país',
    zones: ['La Victoria centro', 'San Casimiro', 'San Sebastián', 'Villa de Cura', 'Zamora', 'El Limón'],
    delivery: 'Atención remota el mismo día; ajustes en 2 a 4 días',
    note: 'Plan de mantenimiento mensual para empresas con varias sedes en el estado.',
    latitude: 10.2306,
    longitude: -67.3333,
  },
  {
    slug: 'merida',
    name: 'Mérida',
    state: 'Mérida',
    claim: 'Software y automatización para negocios de los Andes',
    zones: ['Mérida centro', 'Ejido', 'Tovar', 'Santa Cruz de Mora', 'Cardenal Quintero', 'Rangel'],
    delivery: 'Propuesta en 4 a 8 días; desarrollo por etapas',
    note: 'Proyectos de software y automatización con alcance cerrado por etapas.',
    latitude: 8.0932,
    longitude: -71.3093,
  },
  {
    slug: 'barinas',
    name: 'Barinas',
    state: 'Barinas',
    claim: 'Automatización y páginas web para negocios de los llanos',
    zones: ['Barinas centro', 'Barinitas', 'Sabaneta', 'Santa Bárbara', 'Ciudad Bolivia', 'Obispos'],
    delivery: 'Atención remota inmediata; publicación en 2 a 6 semanas',
    note: 'El acompañamiento remoto cubre todo el estado, con reuniones por cita previa.',
    latitude: 8.6221,
    longitude: -70.2215,
  },
  {
    slug: 'guanare',
    name: 'Guanare',
    state: 'Portuguesa',
    claim: 'Webs y GEO para negocios de Portuguesa',
    zones: ['Guanare centro', 'Araure', 'Ospino', 'Guanarito', 'Píritu', 'Agua Blanca'],
    delivery: 'Propuesta en 3 a 7 días según el alcance',
    note: 'Trabajamos tu presencia en buscadores y asistentes de IA de forma remota.',
    latitude: 9.0606,
    longitude: -69.7466,
  },
];

/**
 * Estados donde se presta el servicio, sin repetir.
 *
 * Cada estado agrupa las ciudades de su zona. Se usa en el pie de página y
 * en el schema para que los buscadores entiendan la cobertura real.
 */
export const STATES = Array.from(
  new Map(CITIES.map((city) => [city.state, { name: city.state, cities: [] as string[] }])).values(),
);

for (const city of CITIES) {
  const state = STATES.find((item) => item.name === city.state);
  if (state) state.cities.push(city.name);
}

export function cityBySlug(slug: string): City | undefined {
  return CITIES.find((city) => city.slug === slug);
}
