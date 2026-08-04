import type {
  Destination,
  BiodiversityFeature,
  CultureFeature,
  AgroCultureFeature,
  ImpactStat,
  NavItem,
  SeasonalEvent,
} from '../types';
import { photos } from './images';

/**
 * Datos del sitio — Guática (Risaralda) y su área de influencia en el Paisaje
 * Cultural Cafetero (PCC).
 *
 * Leyenda:
 *  - Los datos marcados provienen de fuentes públicas (PCC/UNESCO, Gobernación
 *    de Risaralda, DANE, UPRA, prensa regional). Ver referencias en el PR.
 *  - Los marcados con `// TODO: verificar` deben validarse con la Alcaldía de
 *    Guática o el Comité de Cafeteros de Risaralda antes de publicarse.
 */

export const navItems: NavItem[] = [
  { label: 'Destinos', href: '#destinations' },
  { label: 'Cultura', href: '#experiences' },
  { label: 'El Campo', href: '#agro' },
  { label: 'Biodiversidad', href: '#biodiversity' },
  { label: 'Reservas', href: '#booking' },
];

export const destinations: Destination[] = [
  {
    id: 'guatica',
    name: 'Guática',
    municipio: 'Guática',
    description:
      'El pueblo más antiguo de Risaralda, cuna de la colonización antioqueña y hogar de la Reserva Natural La Cristalina, ideal para el senderismo y el aviturismo.',
    image: photos.guatica.src,
    highlights: ['Reserva La Cristalina', 'Jardín Botánico Gamonrá', 'Cascadas Las Diosas', 'Avistamiento de aves'],
    coordenadas: { lat: 5.3164, lng: -75.7983 },
  },
  {
    id: 'quinchia',
    name: 'Quinchía',
    municipio: 'Quinchía',
    description:
      'Tradición étnica viva: las tribus Guaqueramaes, Tapascos e Irras dieron nombre a estas montañas, hoy reconocidas por sus cafés de especialidad.',
    image: photos.quinchia.src,
    highlights: ['Cafés de especialidad', 'Fiestas de la aloja', 'Miradores', 'Cultura ancestral'],
    // TODO: verificar coordenadas con fuente oficial
    coordenadas: { lat: 5.34, lng: -75.73 },
  },
  {
    id: 'belen-de-umbria',
    name: 'Belén de Umbría',
    municipio: 'Belén de Umbría',
    description:
      'Ejemplo de mestizaje cultural y una de las mayores fronteras agrícolas de Risaralda, entre cafetales, trapiches y veredas ganaderas.',
    image: photos['belen-de-umbria'].src,
    highlights: ['Frontera agrícola', 'Trapiches paneleros', 'Arquitectura de bahareque', 'Café de montaña'],
    // TODO: verificar coordenadas con fuente oficial
    coordenadas: { lat: 5.201, lng: -75.869 },
  },
  {
    id: 'mistrato',
    name: 'Mistrató',
    municipio: 'Mistrató',
    description:
      'Puerta de entrada a los resguardos indígenas Embera Chamí del occidente de Risaralda. Visítalo con respeto por su cultura y territorio.',
    image: photos.mistrato.src,
    highlights: ['Resguardos Embera Chamí', 'Río Mistrató', 'Bosques nativos', 'Turismo comunitario'],
    // TODO: verificar coordenadas con fuente oficial
    coordenadas: { lat: 5.296, lng: -75.884 },
  },
  {
    id: 'apia',
    name: 'Apía',
    municipio: 'Apía',
    description:
      'Fundada en 1883 por colonos llegados de Marmato, es reconocida por su café de especialidad, sus casonas de bahareque y su cocina tradicional.',
    image: photos.apia.src,
    highlights: ['Café de especialidad', 'Casonas de bahareque', 'Gallina enterrada', 'Vinos artesanales'],
    // TODO: verificar coordenadas con fuente oficial
    coordenadas: { lat: 5.106, lng: -75.943 },
  },
];

// TODO: verificar con fuentes oficiales el detalle de veredas y atractivos de
// cada municipio antes de publicar.

export const cultureFeatures: CultureFeature[] = [
  {
    icon: 'coffee',
    title: 'Caficultura de montaña',
    description:
      'Técnica heredada de los colonos antioqueños: café cultivado a 1.600–2.000 m en laderas, bajo sombrío y cosechado a mano grano a grano.',
  },
  {
    icon: 'house',
    title: 'Arquitectura de bahareque',
    description:
      'Casonas de guadua, tierra y madera que definen el paisaje construido del PCC y se conservan vivas en Guática, Apía y Quinchía.',
  },
  {
    icon: 'tale',
    title: 'Tradición oral y arriería',
    description:
      'Historias de arrieros, mulas y trochas que tejieron el territorio antes de las carreteras, y que hoy se cuentan en fondas y veredas.',
  },
  {
    icon: 'festival',
    title: 'Fiestas y comunidad',
    description:
      'Fiestas patronales y cafeteras que reúnen a familias enteras en torno a la cosecha, la música de cuerda y la gastronomía local.',
  },
];

// TODO: verificar cada receta y su origen con guías y cocineras locales antes de publicar.
export const gastronomyFeatures: CultureFeature[] = [
  {
    icon: 'plate',
    title: 'Bandeja paisa y típico montañero',
    description:
      'Herencia de la colonización antioqueña: frijoles de carga, arroz, carne, chicharrón, plátano maduro, huevo y arepa, servidos en las fondas de las cabeceras y veredas.',
  },
  {
    icon: 'fish',
    title: 'Trucha arcoíris y pescado de río',
    description:
      'En las partes altas, la trucha criada en estanques de agua fría se sirve al ajillo, a la plancha o sobre patacón, acompañada de aguacate y ají.',
  },
  {
    icon: 'flame',
    title: 'Cocina de fogón y sancochos',
    description:
      'El fogón de leña sigue siendo el corazón de la cocina campesina: sancochos de gallina criolla, mazamorra de maíz con panela y quesos de la región.',
  },
];

// TODO: verificar fechas y programas de las festividades con la Alcaldía de Guática.
export const musicFeatures: CultureFeature[] = [
  {
    icon: 'music',
    title: 'Ritmos andinos',
    description:
      'Bambuco, guabina y pasillo, junto con la música guasca y carrilera, narran la vida del campesino andino entre cuerdas y versos.',
  },
  {
    icon: 'guitar',
    title: 'Tiples, bandolas y duetos',
    description:
      'Duetos, estudiantinas y agrupaciones de cuerda pulsada con tiple, bandola y guitarra animan las fiestas patronales y las fondas de la región.',
  },
  {
    icon: 'festival',
    title: 'Fiestas de la cosecha y patronales',
    description:
      'Las veredas celebran la cosecha del café con música, gastronomía y encuentros de arriería y trova, manteniendo viva la memoria del territorio.',
  },
];

export const agroCultureFeatures: AgroCultureFeature[] = [
  {
    icon: 'sugarcane',
    title: 'Trapiches paneleros',
    description:
      'La caña panelera alimenta moliendas donde se extrae la panela, producto insignia del campo guatiqueño y de más de 200 trapiches en Risaralda.',
    producto: 'panela',
  },
  {
    icon: 'trees',
    title: 'Policultivo y sombrío',
    description:
      'Fincas donde el café convive con plátano, cítricos y árboles nativos: diversidad que protege el suelo y da frutos durante todo el año.',
    producto: 'cafe',
  },
  {
    icon: 'cow',
    title: 'Ganadería de ladera',
    description:
      'Pequeños hatos en pendientes moderadas, pastoreo rotacional y leche para queso campesino, otra vocación del paisaje agropecuario.',
    producto: 'ganaderia',
  },
  {
    icon: 'fish',
    title: 'Piscicultura de trucha',
    description:
      'En las zonas altas, aguas frías y limpias alimentan estanques de trucha arcoíris, una actividad creciente en la economía rural.',
    producto: 'piscicultura',
  },
];

// TODO: ampliar listado y verificar especies con eBird/ornitología local.
export const biodiversityFeatures: BiodiversityFeature[] = [
  {
    icon: 'bird',
    label: 'Colibríes',
    nombreCientifico: 'Trochilidae',
    categoria: 'ave',
  },
  {
    icon: 'tanager',
    label: 'Tángaras de cafetal',
    nombreCientifico: 'Thraupidae',
    categoria: 'ave',
  },
  {
    icon: 'water',
    label: 'Río Guática y cuencas',
    categoria: 'ecosistema',
  },
  {
    icon: 'tree',
    label: 'Bosque andino y subandino',
    categoria: 'ecosistema',
  },
  {
    icon: 'flower',
    label: 'Orquídeas de montaña',
    categoria: 'flora',
  },
  {
    icon: 'leaf',
    label: 'Fauna del cafetal sombreado',
    categoria: 'fauna',
  },
];

export const impactStats: ImpactStat[] = [
  {
    value: '32,537',
    label: 'Hectáreas del PCC en Risaralda',
    icon: 'trees',
    verified: true,
  },
  {
    value: '108',
    label: 'Veredas cafeteras del PCC',
    icon: 'map',
    verified: true,
  },
  {
    value: '1,491',
    label: 'Ha con aptitud cafetera en Guática',
    icon: 'coffee',
    verified: true,
  },
];

// TODO: verificar fechas de la festividad municipal con la Alcaldía de Guática.
export const seasonalEvent: SeasonalEvent = {
  tag: 'Cosecha de café',
  title: 'Cosecha principal: septiembre a octubre',
  description:
    'Cuando la montaña se llena de cereza madura, las veredas de Guática viven su mes más vivo: recolección, molienda y fiesta en las fincas.',
  cta: 'Agenda tu visita',
};
