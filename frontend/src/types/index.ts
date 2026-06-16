export type CubeType = '2x2' | '3x3' | '4x4' | '5x5' | 'pyraminx' | 'skewb' | 'megaminx';
export type SolveStatus = 'OK' | '+2' | 'DNF';
export type TimerState = 'idle' | 'inspecting' | 'ready' | 'running' | 'stopped';
export type InspectionTime = 0 | 3 | 5 | 10 | 15;

export interface Solve {
  id: string;
  playerName: string;
  cubeType: CubeType;
  solveTime: number;
  effectiveTime: number;
  scramble: string;
  dateTime: string;
  inspectionTime: number;
  session: string;
  status: SolveStatus;
  notes: string;
  favorite: boolean;
  serialNumber: number;
}

export interface Session {
  id: string;
  name: string;
  cubeType: CubeType;
  createdAt: string;
  solveCount: number;
}

export interface Stats {
  current: number | null;
  best: number | null;
  worst: number | null;
  mean: number | null;
  average: number | null;
  ao5: number | null;
  ao12: number | null;
  ao50: number | null;
  ao100: number | null;
  sessionAverage: number | null;
  solveCount: number;
}

export interface SolveComparison {
  vsPrevious: number | null;
  vsAverage: number | null;
  vsBest: number | null;
}

export interface ApiError {
  message: string;
  status: number;
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  page: number;
  size: number;
}
