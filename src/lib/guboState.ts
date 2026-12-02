import { createClient } from '@supabase/supabase-js';

export type DepartureStatus = 'A Tiempo' | 'Retrasado' | 'Agotado';
export type BookingStatus = 'confirmed' | 'pending';

export interface Departure {
  id: string;
  operator: string;
  mode: 'Autobús' | 'Carro por Puesto';
  time: string;
  route: string;
  destination: string;
  priceUsd: number;
  priceBs: string;
  availableSeats: number;
  capacity: number;
  vehicle: string;
  plate: string;
  status: DepartureStatus;
}

export interface Booking {
  id: string;
  departureId: string;
  status: BookingStatus;
  operator: string;
  mode: 'Autobús' | 'Carro por Puesto';
  route: string;
  date: string;
  time: string;
  seat: string;
  passenger: string;
  document: string;
  amount: string;
}

export interface PaymentReport {
  id: string;
  passenger: string;
  reference: string;
  amount: string;
  bank: string;
  time: string;
  status: 'Pendiente' | 'Aprobado' | 'Rechazado';
}

export interface FleetUnit {
  id: string;
  name: string;
  type: 'Autobús' | 'Carro por Puesto';
  capacity: number;
  plate: string;
  status: 'Operativa' | 'En Ruta' | 'Mantenimiento';
  amenities: string[];
}

export interface AppState {
  departures: Departure[];
  bookings: Booking[];
  payments: PaymentReport[];
  fleet: FleetUnit[];
  boarded: string[];
}

const initialState: AppState = {
  departures: [
    {
      id: 'caroni-1430',
      operator: 'Expresos Caroní',
      mode: 'Autobús',
      time: '02:30 PM',
      route: 'Puerto Ordaz → Ciudad Bolívar',
      destination: 'Ciudad Bolívar',
      priceUsd: 10,
      priceBs: 'Bs. 9.200,00',
      availableSeats: 12,
      capacity: 40,
      vehicle: 'Bus Ejecutivo #14',
      plate: 'AA123BC',
      status: 'A Tiempo',
    },
    {
      id: 'orinoco-1500',
      operator: 'Línea Orinoco Express',
      mode: 'Carro por Puesto',
      time: '03:00 PM',
      route: 'Puerto Ordaz → Ciudad Bolívar',
      destination: 'Ciudad Bolívar',
      priceUsd: 10,
      priceBs: 'Bs. 9.600,00',
      availableSeats: 2,
      capacity: 5,
      vehicle: 'Carro por Puesto #04',
      plate: 'AB456XY',
      status: 'A Tiempo',
    },
    {
      id: 'guayana-1300',
      operator: 'Transporte Guayana',
      mode: 'Autobús',
      time: '01:00 PM',
      route: 'Puerto Ordaz → Ciudad Bolívar',
      destination: 'Ciudad Bolívar',
      priceUsd: 15,
      priceBs: 'Bs. 13.800,00',
      availableSeats: 0,
      capacity: 40,
      vehicle: 'Bus Ejecutivo #09',
      plate: 'AC982KL',
      status: 'Agotado',
    },
    {
      id: 'caroni-caracas',
      operator: 'Expresos Caroní',
      mode: 'Autobús',
      time: '08:00 PM',
      route: 'Puerto Ordaz → Caracas',
      destination: 'Caracas',
      priceUsd: 22,
      priceBs: 'Bs. 20.240,00',
      availableSeats: 8,
      capacity: 40,
      vehicle: 'Bus Ejecutivo #12',
      plate: 'AD447MN',
      status: 'A Tiempo',
    },
  ],
  bookings: [
    {
      id: '#GB-89421',
      departureId: 'caroni-1430',
      status: 'confirmed',
      operator: 'Expresos Caroní',
      mode: 'Autobús',
      route: 'Puerto Ordaz → Ciudad Bolívar',
      date: '16 Nov 2026',
      time: '02:30 PM',
      seat: '14A',
      passenger: 'Carlos Pérez',
      document: 'V-24.567.890',
      amount: '$10 / Bs. 9.200,00',
    },
    {
      id: '#482910',
      departureId: 'caroni-caracas',
      status: 'pending',
      operator: 'Expresos Caroní',
      mode: 'Autobús',
      route: 'Puerto Ordaz → Caracas',
      date: '21 Nov 2026',
      time: '08:00 PM',
      seat: '2B',
      passenger: 'Carlos Pérez',
      document: 'V-24.567.890',
      amount: '$22 / Bs. 20.240,00',
    },
  ],
  payments: [
    { id: '0049281', passenger: 'María Rodríguez', reference: '0049281', amount: 'Bs. 680', bank: 'Banco de Venezuela', time: '10:42 AM', status: 'Pendiente' },
    { id: '0049304', passenger: 'José Gregorio Silva', reference: '0049304', amount: 'Bs. 1.500', bank: 'Banesco', time: '10:28 AM', status: 'Pendiente' },
    { id: '0049319', passenger: 'Luisana Mendoza', reference: '0049319', amount: 'Bs. 680', bank: 'Banco Mercantil', time: '09:56 AM', status: 'Pendiente' },
  ],
  fleet: [
    { id: '14', name: 'Bus Ejecutivo #14', type: 'Autobús', capacity: 40, plate: 'AA123BC', status: 'En Ruta', amenities: ['Aire Acondicionado', 'WiFi'] },
    { id: '04', name: 'Carro por Puesto #04', type: 'Carro por Puesto', capacity: 5, plate: 'AB456XY', status: 'Operativa', amenities: ['Aire Acondicionado'] },
    { id: '09', name: 'Bus Ejecutivo #09', type: 'Autobús', capacity: 40, plate: 'AC982KL', status: 'Mantenimiento', amenities: ['Aire Acondicionado', 'WiFi'] },
  ],
  boarded: ['María Rodríguez'],
};

const storageKey = 'gubo-demo-state';
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL ?? import.meta.env.SUPABASE_URL ?? '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY ?? import.meta.env.SUPABASE_ANON_KEY ?? '';
const supabase = supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;

export function getInitialState(): AppState {
  const stored = window.localStorage.getItem(storageKey);
  if (!stored) return initialState;
  try {
    return JSON.parse(stored) as AppState;
  } catch {
    return initialState;
  }
}

export async function hydrateState(): Promise<AppState> {
  const localState = getInitialState();
  if (!supabase) return localState;
  const { data, error } = await supabase.from('gubo_app_state').select('payload').eq('id', 'demo').maybeSingle();
  if (error || !data?.payload) return localState;
  const remoteState = data.payload as AppState;
  window.localStorage.setItem(storageKey, JSON.stringify(remoteState));
  return remoteState;
}

export async function persistState(state: AppState): Promise<void> {
  window.localStorage.setItem(storageKey, JSON.stringify(state));
  if (!supabase) return;
  await supabase.from('gubo_app_state').upsert({ id: 'demo', payload: state, updated_at: new Date().toISOString() });
}
