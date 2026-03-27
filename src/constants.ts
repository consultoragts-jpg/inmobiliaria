import { Property, Agent, Sale, Appointment, MonthlyPerformance } from './types';

export const PROPERTIES: Property[] = [
  {
    id: '1',
    address: 'Calle de Alcalá, 124, 4º Izq',
    price: 420000,
    agent: 'Carlos Ruiz',
    rooms: 3,
    area: 120,
    status: 'available',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '2',
    address: 'Paseo de la Castellana, 89',
    price: 850000,
    agent: 'Elena Martínez',
    rooms: 4,
    area: 210,
    status: 'reserved',
    imageUrl: 'https://images.unsplash.com/photo-1600607687940-4e2a09695d51?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '3',
    address: 'Calle Mayor, 15, 2ºB',
    price: 315000,
    agent: 'Carlos Ruiz',
    rooms: 2,
    area: 85,
    status: 'available',
    imageUrl: 'https://images.unsplash.com/photo-1600566753190-17f0bb2a6c3e?auto=format&fit=crop&w=800&q=80',
  },
];

export const AGENTS: Agent[] = [
  {
    id: '1',
    name: 'Carlos Rodríguez',
    role: 'Director Comercial',
    rating: 4.9,
    sales: 12,
    imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80',
    status: 'online',
    isTopTier: true,
  },
  {
    id: '2',
    name: 'Lucía Méndez',
    role: 'Agente Senior · Madrid Centro',
    rating: 4.8,
    sales: 8,
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    status: 'offline',
  },
  {
    id: '3',
    name: 'Javier Santos',
    role: 'Agente Asociado · Norte',
    rating: 4.6,
    sales: 5,
    imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
    status: 'offline',
  },
  {
    id: '4',
    name: 'Elena Vázquez',
    role: 'Especialista en Lujo',
    rating: 5.0,
    sales: 3,
    imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
    status: 'online',
  },
  {
    id: '5',
    name: 'Marcos Rubio',
    role: 'Consultor Inmobiliario',
    rating: 4.7,
    sales: 6,
    imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80',
    status: 'offline',
  },
];

export const SALES: Sale[] = [
  {
    id: '1',
    title: 'Penthouse en Av. Diagonal',
    price: 850000,
    date: '12 Oct, 2023',
    agent: 'Carlos Ruiz',
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: '2',
    title: 'Loft Industrial Poblenou',
    price: 425000,
    date: '08 Oct, 2023',
    agent: 'Elena Sanz',
    imageUrl: 'https://images.unsplash.com/photo-1536376074432-a228d0677e4f?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: '3',
    title: 'Piso Reformado Eixample',
    price: 610000,
    date: '05 Oct, 2023',
    agent: 'Carlos Ruiz',
    imageUrl: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: '4',
    title: 'Estudio Gràcia Center',
    price: 280000,
    date: '02 Oct, 2023',
    agent: 'Marina Gomez',
    imageUrl: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=200&q=80',
  },
];

export const APPOINTMENTS: Appointment[] = [
  {
    id: '1',
    title: 'Apartamento Zona Norte',
    time: '09:00',
    period: 'AM',
    agent: 'Elena Gómez',
    client: 'Carlos Ruiz',
  },
  {
    id: '2',
    title: 'Chalet San Lorenzo',
    time: '11:30',
    period: 'AM',
    agent: 'Javier Martín',
    client: 'Marta Soler',
  },
  {
    id: '3',
    title: 'Local Comercial Centro',
    time: '04:45',
    period: 'PM',
    agent: 'Ana Belén',
    client: 'Carlos Ruiz',
  },
];

export const PERFORMANCE: MonthlyPerformance[] = [
  { month: 'ENE', value: 40 },
  { month: 'FEB', value: 60 },
  { month: 'MAR', value: 35 },
  { month: 'ABR', value: 85 },
  { month: 'MAY', value: 95 },
  { month: 'JUN', value: 55 },
];
