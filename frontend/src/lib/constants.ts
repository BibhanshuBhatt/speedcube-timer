import { CubeType, InspectionTime } from '@/types';

export const CUBE_TYPES: { value: CubeType; label: string }[] = [
  { value: '2x2', label: '2x2x2' },
  { value: '3x3', label: '3x3x3' },
  { value: '4x4', label: '4x4x4' },
  { value: '5x5', label: '5x5x5' },
  { value: 'pyraminx', label: 'Pyraminx' },
  { value: 'skewb', label: 'Skewb' },
  { value: 'megaminx', label: 'Megaminx' },
];

export const INSPECTION_TIMES: { value: InspectionTime; label: string }[] = [
  { value: 0, label: 'Off' },
  { value: 3, label: '3s' },
  { value: 5, label: '5s' },
  { value: 10, label: '10s' },
  { value: 15, label: '15s (WCA)' },
];

export const TIMER_ARM_DELAY = 300;

export const COLORS = {
  background: '#000000',
  surface: '#111111',
  surfaceHover: '#1a1a1a',
  border: '#222222',
  textPrimary: '#ffffff',
  textSecondary: '#888888',
  textTertiary: '#555555',
  accent: '#00ff88',
  warning: '#ff4444',
  info: '#4488ff',
  favorite: '#ffaa00',
} as const;

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';
export const DEFAULT_SESSION_NAME = 'Session 1';
export const DEFAULT_PLAYER_NAME = 'Cuber';
