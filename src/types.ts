export type ActiveView = 'landing' | 'dashboard';
export type DashboardTab = 'overview' | 'resources' | 'territory' | 'army' | 'settings';

export interface DecreesItem {
  id: string;
  date: string;
  title: string;
  summary: string;
  urgent?: boolean;
}

export interface ResourceItem {
  id: string;
  name: string;
  subName: string;
  amount: number;
  unit: string;
  maxAmount?: number;
  changeRate: string;
  isPositive: boolean;
  statusText: string;
  alert?: boolean;
}

export interface ArmyUnit {
  id: string;
  name: string;
  subName: string;
  englishTitle: string;
  strength: number;
  unitLocation: string;
  morale: number; // 1-5
  moraleText: string;
  trainingPercent: number;
  trainingText: string;
  isElite?: boolean;
}

export interface TerritoryRegion {
  id: string;
  name: string;
  code: string;
  category: 'capital' | 'grain' | 'border' | 'coastal';
  categoryLabel: string;
  description: string;
  stabilityPercent: number;
  statusLabel: string;
  isUrgent: boolean;
  governorTitle: string;
  governorName: string;
  governorImage: string;
  bgImage: string;
}

export interface DramaCharacter {
  id: string;
  name: string;
  role: string;
  actor: string;
  description: string;
  quote: string;
  image: string;
}
