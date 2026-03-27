export type Screen = 'dashboard' | 'properties' | 'agents' | 'sales' | 'calendar';

export interface Property {
  id: string;
  address: string;
  price: number;
  agent: string;
  rooms: number;
  area: number;
  status: 'available' | 'reserved' | 'sold';
  imageUrl: string;
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  rating: number;
  sales: number;
  imageUrl: string;
  status: 'online' | 'offline';
  isTopTier?: boolean;
}

export interface Sale {
  id: string;
  title: string;
  price: number;
  date: string;
  agent: string;
  imageUrl: string;
}

export interface Appointment {
  id: string;
  title: string;
  time: string;
  period: 'AM' | 'PM';
  agent: string;
  client: string;
}

export interface MonthlyPerformance {
  month: string;
  value: number;
}
