import { Solve, Stats, SolveComparison } from '@/types';

function getEffectiveTime(solve: Solve): number {
  if (solve.status === 'DNF') return Infinity;
  if (solve.status === '+2') return solve.solveTime + 2000;
  return solve.solveTime;
}

export function calculateAoN(solves: Solve[], n: number): number | null {
  if (solves.length < n) return null;
  const recent = solves.slice(-n);
  const times = recent.map(getEffectiveTime);
  const dnfCount = times.filter((t) => t === Infinity).length;
  if (dnfCount > 1) return Infinity;
  const sorted = [...times].sort((a, b) => a - b);
  const trimmed = sorted.slice(1, -1);
  const sum = trimmed.reduce((acc, t) => acc + t, 0);
  return Math.round(sum / trimmed.length);
}

export function calculateMean(solves: Solve[]): number | null {
  if (solves.length === 0) return null;
  const validTimes = solves.map(getEffectiveTime).filter((t) => t !== Infinity);
  if (validTimes.length === 0) return null;
  const sum = validTimes.reduce((acc, t) => acc + t, 0);
  return Math.round(sum / validTimes.length);
}

export function calculateBest(solves: Solve[]): number | null {
  if (solves.length === 0) return null;
  const times = solves.map(getEffectiveTime).filter((t) => t !== Infinity);
  if (times.length === 0) return null;
  return Math.min(...times);
}

export function calculateWorst(solves: Solve[]): number | null {
  if (solves.length === 0) return null;
  const times = solves.map(getEffectiveTime);
  if (times.some((t) => t === Infinity)) return Infinity;
  return Math.max(...times);
}

export function calculateSessionAverage(solves: Solve[]): number | null {
  if (solves.length < 3) return null;
  return calculateAoN(solves, solves.length);
}

export function calculateStats(solves: Solve[]): Stats {
  const lastSolve = solves.length > 0 ? solves[solves.length - 1] : null;
  return {
    current: lastSolve ? getEffectiveTime(lastSolve) : null,
    best: calculateBest(solves),
    worst: calculateWorst(solves),
    mean: calculateMean(solves),
    average: solves.length >= 3 ? calculateAoN(solves, solves.length) : null,
    ao5: calculateAoN(solves, 5),
    ao12: calculateAoN(solves, 12),
    ao50: calculateAoN(solves, 50),
    ao100: calculateAoN(solves, 100),
    sessionAverage: calculateSessionAverage(solves),
    solveCount: solves.length,
  };
}

export function calculateComparison(current: Solve, solves: Solve[]): SolveComparison {
  const currentTime = getEffectiveTime(current);
  if (currentTime === Infinity) return { vsPrevious: null, vsAverage: null, vsBest: null };
  const previousSolves = solves.filter((s) => s.id !== current.id);
  let vsPrevious: number | null = null;
  if (previousSolves.length > 0) {
    const prevTime = getEffectiveTime(previousSolves[previousSolves.length - 1]);
    if (prevTime !== Infinity) vsPrevious = currentTime - prevTime;
  }
  const mean = calculateMean(previousSolves);
  const vsAverage = mean !== null ? currentTime - mean : null;
  const best = calculateBest(previousSolves);
  const vsBest = best !== null ? currentTime - best : null;
  return { vsPrevious, vsAverage, vsBest };
}

export function calculateRollingAoN(solves: Solve[], n: number): (number | null)[] {
  return solves.map((_, index) => {
    if (index + 1 < n) return null;
    const window = solves.slice(index + 1 - n, index + 1);
    return calculateAoN(window, n);
  });
}
