export interface Destination {
  id: string;
  name: string;
  description: string;
  image: string;
  highlights: string[];
}

export interface BiodiversityFeature {
  icon: string;
  label: string;
}

export interface CultureFeature {
  icon: string;
  title: string;
  description: string;
}

export interface ImpactStat {
  value: string;
  label: string;
  icon: string;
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
