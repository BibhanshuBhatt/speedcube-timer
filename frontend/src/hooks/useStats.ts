'use client';

import { useMemo } from 'react';
import { Solve, Stats, SolveComparison } from '@/types';
import { calculateStats, calculateComparison } from '@/lib/stats';

interface UseStatsReturn {
  stats: Stats;
  comparison: SolveComparison | null;
}

export function useStats(solves: Solve[]): UseStatsReturn {
  const stats = useMemo(() => calculateStats(solves), [solves]);

  const comparison = useMemo(() => {
    if (solves.length < 2) return null;
    const lastSolve = solves[solves.length - 1];
    return calculateComparison(lastSolve, solves);
  }, [solves]);

  return { stats, comparison };
}
