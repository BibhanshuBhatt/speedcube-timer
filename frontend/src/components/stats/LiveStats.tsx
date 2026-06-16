'use client';

import { Stats } from '@/types';
import { StatsCard } from './StatsCard';

interface LiveStatsProps {
  stats: Stats;
}

export function LiveStats({ stats }: LiveStatsProps) {
  return (
    <section className="w-full max-w-3xl mx-auto" aria-label="Live statistics">
      <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-2">
        <StatsCard label="Current" value={stats.current} />
        <StatsCard label="Best" value={stats.best} highlight />
        <StatsCard label="Worst" value={stats.worst} />
        <StatsCard label="Mean" value={stats.mean} />
        <StatsCard label="ao5" value={stats.ao5} />
        <StatsCard label="ao12" value={stats.ao12} />
        <StatsCard label="ao50" value={stats.ao50} />
        <StatsCard label="ao100" value={stats.ao100} />
        <StatsCard label="Avg" value={stats.sessionAverage} />
        <div className="flex flex-col items-center gap-0.5 px-3 py-2">
          <span className="text-text-tertiary text-[10px] uppercase tracking-wider font-medium">Solves</span>
          <span className="font-mono text-sm tabular-nums text-white">{stats.solveCount}</span>
        </div>
      </div>
    </section>
  );
}
