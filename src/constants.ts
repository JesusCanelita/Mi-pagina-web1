import type { Habit, Rank } from './types';

export const HABITS: Habit[] = [
  {
    id: 'wake6am',
    label: 'Despertar 6AM',
    weight: 15,
    icon: '⏰',
    description: 'Levantarse antes de las 6:00 AM',
  },
  {
    id: 'coldShower',
    label: 'Ducha de Agua Fría',
    weight: 10,
    icon: '🧊',
    description: 'Ducha fría completa, sin escapes',
  },
  {
    id: 'gym',
    label: 'Gimnasio',
    weight: 20,
    icon: '🏋️',
    description: 'Sesión de entrenamiento completa — exento con #lesion',
  },
  {
    id: 'study',
    label: '1h Estudio Mínimo',
    weight: 20,
    icon: '📚',
    description: 'Al menos 60 minutos de estudio profundo',
  },
  {
    id: 'project',
    label: 'Trabajo en Proyectos',
    weight: 15,
    icon: '💻',
    description: 'Avance concreto en proyectos personales o profesionales',
  },
  {
    id: 'reading',
    label: 'Leer / Podcast',
    weight: 10,
    icon: '🎧',
    description: 'Consumo de contenido que entrena la mente',
  },
  {
    id: 'noAlcohol',
    label: 'Sin Alcohol',
    weight: 10,
    icon: '🚫',
    description: 'Cero alcohol durante el día',
  },
];

const BASE_URL =
  'https://media.valorant-api.com/competitivetiers/03621da0-449a-2ef4-8c89-55bd84aa57fa';

export const RANKS: Rank[] = [
  {
    name: 'Hierro',
    minXP: 0,
    iconUrl: `${BASE_URL}/5/largeicon.png`,
    color: '#8a7a6a',
    tier: 0,
  },
  {
    name: 'Bronce',
    minXP: 2000,
    iconUrl: `${BASE_URL}/8/largeicon.png`,
    color: '#cd7f32',
    tier: 1,
  },
  {
    name: 'Plata',
    minXP: 4000,
    iconUrl: `${BASE_URL}/11/largeicon.png`,
    color: '#c0c0c0',
    tier: 2,
  },
  {
    name: 'Oro',
    minXP: 7000,
    iconUrl: `${BASE_URL}/14/largeicon.png`,
    color: '#ffd700',
    tier: 3,
  },
  {
    name: 'Platino',
    minXP: 11000,
    iconUrl: `${BASE_URL}/17/largeicon.png`,
    color: '#00c8d4',
    tier: 4,
  },
  {
    name: 'Diamante',
    minXP: 16000,
    iconUrl: `${BASE_URL}/20/largeicon.png`,
    color: '#b44fff',
    tier: 5,
  },
  {
    name: 'Inmortal',
    minXP: 22000,
    iconUrl: `${BASE_URL}/23/largeicon.png`,
    color: '#ff4655',
    tier: 6,
  },
  {
    name: 'Radiante',
    minXP: 30000,
    iconUrl: `${BASE_URL}/24/largeicon.png`,
    color: '#ffe580',
    tier: 7,
  },
];

export const INJURY_TAG = '#lesion';

export const PENALTY_LOW_PROGRESS = -100;   // < 40% and no #lesion
export const PENALTY_INACTIVITY   = -150;   // no activity in 24h
export const XP_PER_FULL_DAY      = 100;

export const GRACE_WINDOW_START = 0;  // 00:00
export const GRACE_WINDOW_END   = 4;  // 04:00 (exclusive)

export const LS_KEY = 'radiant_path_v1';
