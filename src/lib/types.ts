export interface Destination {
  id: string;
  name: string;
  municipio: string;
  description: string;
  image: string;
  highlights: string[];
  coordenadas?: { lat: number; lng: number };
}

export type BiodiversityCategory = 'ave' | 'flora' | 'fauna' | 'ecosistema';

export interface BiodiversityFeature {
  icon: string;
  label: string;
  nombreCientifico?: string;
  categoria?: BiodiversityCategory;
}

export interface CultureFeature {
  icon: string;
  title: string;
  description: string;
}

export type AgroProduct = 'cafe' | 'panela' | 'platano' | 'citricos' | 'ganaderia' | 'piscicultura' | 'otro';

export interface AgroCultureFeature {
  icon: string;
  title: string;
  description: string;
  producto: AgroProduct;
}

export interface ImpactStat {
  value: string;
  label: string;
  icon: string;
  verified?: boolean;
}

export interface SeasonalEvent {
  tag: string;
  title: string;
  description: string;
  cta: string;
}

export type NavItem = {
  label: string;
  href: string;
};
