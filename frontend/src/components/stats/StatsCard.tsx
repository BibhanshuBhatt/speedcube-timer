'use client';

import { formatTime } from '@/lib/formatTime';

interface StatsCardProps {
  label: string;
  value: number | null;
  highlight?: boolean;
}

export function StatsCard({ label, value, highlight = false }: StatsCardProps) {
  return (
    <div className="flex flex-col items-center gap-0.5 px-3 py-2">
      <span className="text-text-tertiary text-[10px] uppercase tracking-wider font-medium">{label}</span>
      <span
        className={`font-mono text-sm tabular-nums ${
          highlight ? 'text-accent' : value === null ? 'text-text-tertiary' : 'text-white'
        }`}
      >
        {formatTime(value)}
      </span>
    </div>
  );
}
