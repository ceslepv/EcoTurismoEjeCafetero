import type { Destination, BiodiversityFeature, CultureFeature, ImpactStat, NavItem, SeasonalEvent } from '../types';

export const navItems: NavItem[] = [
  { label: 'Experiencias', href: '#experiences' },
  { label: 'Biodiversidad', href: '#biodiversity' },
  { label: 'Sostenibilidad', href: '#impact' },
  { label: 'Reservas', href: '#booking' },
];

export const destinations: Destination[] = [
  {
    id: 'salento',
    name: 'Salento',
    description: 'Puerta de entrada al Valle de Cocora y joya de la arquitectura tradicional.',
    image: 'https://images.unsplash.com/photo-1588413949674-6c6e54ab6ea0?w=600&h=400&fit=crop',
    highlights: ['Valle de Cocora', 'Trout Fishing', 'Colorful Streets', 'Coffee Tours'],
  },
  {
    id: 'filandia',
    name: 'Filandia',
    description: 'El pueblo de los miradores y artesanos del bejuco y la cestería.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
    highlights: ['Miradores', 'Artesanías', 'Cestería', 'Bird Watching'],
  },
  {
    id: 'manizales',
    name: 'Manizales',
    description: 'La ciudad de las puertas abiertas, entre volcanes y termales rejuvenecedores.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&h=400&fit=crop',
    highlights: ['Volcán Nevado', 'Termales', 'Cathedral', 'Coffee Park'],
  },
];

export const biodiversityFeatures: BiodiversityFeature[] = [
  { icon: 'tree', label: 'Bosque Andino' },
  { icon: 'flower', label: 'Orquídeas' },
];

export const cultureFeatures: CultureFeature[] = [
  {
    icon: 'coffee',
    title: 'Cata Sensorial',
    description: 'Aprende los secretos del barismo y la tostión artesanal con caficultores locales.',
  },
  {
    icon: 'house',
    title: 'Arquitectura Viva',
    description: 'Hospédete en auténticas casonas de bahareque y madera tallada.',
  },
];

export const impactStats: ImpactStat[] = [
  {
    value: '15,000+',
    label: 'Hectáreas Conservadas',
    icon: 'trees',
  },
  {
    value: '450+',
    label: 'Familias Cafeteras Apoyadas',
    icon: 'people',
  },
  {
    value: '100%',
    label: 'Turismo Carbono Neutral',
    icon: 'co2',
  },
];

export const seasonalEvent: SeasonalEvent = {
  tag: 'Próxima Temporada',
  title: 'Semana de Cosecha: Reserva tu lugar',
  description:
    'Vive el momento más sagrado del año. Únete a nosotros en la recolección artesanal y conoce el corazón de nuestra cultura.',
  cta: 'Reserva tu experiencia',
};
