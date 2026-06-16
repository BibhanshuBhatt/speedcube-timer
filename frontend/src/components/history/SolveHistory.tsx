'use client';

import { Solve, SolveStatus } from '@/types';
import { SolveRow } from './SolveRow';
import { calculateAoN } from '@/lib/stats';

interface SolveHistoryProps {
  solves: Solve[];
  onUpdateStatus: (id: string, status: SolveStatus) => void;
  onToggleFavorite: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdateNotes: (id: string, notes: string) => void;
  onReplayScramble: (scramble: string) => void;
}

export function SolveHistory({
  solves, onUpdateStatus, onToggleFavorite, onDelete, onUpdateNotes, onReplayScramble,
}: SolveHistoryProps) {
  if (solves.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-text-tertiary">
        <p className="text-sm">No solves yet</p>
        <p className="text-xs mt-1">Press Space to start solving</p>
      </div>
    );
  }

  const reversed = [...solves].reverse();

  return (
    <div>
      <div className="flex items-center gap-3 px-3 py-2 border-b border-border text-text-tertiary text-[10px] uppercase tracking-wider">
        <span className="w-8 text-right">#</span>
        <span className="flex-1">Time</span>
        <span className="w-16 text-right">ao5</span>
        <span className="w-16 text-right">ao12</span>
        <span className="w-5"></span>
      </div>
      <div className="max-h-[60vh] overflow-y-auto">
        {reversed.map((solve) => {
          const idx = solves.indexOf(solve);
          const ao5 = idx >= 4 ? calculateAoN(solves.slice(0, idx + 1), 5) : null;
          const ao12 = idx >= 11 ? calculateAoN(solves.slice(0, idx + 1), 12) : null;
          return (
            <SolveRow
              key={solve.id}
              solve={solve}
              ao5={ao5}
              ao12={ao12}
              onUpdateStatus={onUpdateStatus}
              onToggleFavorite={onToggleFavorite}
              onDelete={onDelete}
              onUpdateNotes={onUpdateNotes}
              onReplayScramble={onReplayScramble}
            />
          );
        })}
      </div>
    </div>
  );
}
