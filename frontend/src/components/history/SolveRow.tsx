'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Solve, SolveStatus } from '@/types';
import { formatTimeWithStatus } from '@/lib/formatTime';
import { Button } from '@/components/ui/Button';

interface SolveRowProps {
  solve: Solve;
  ao5: number | null;
  ao12: number | null;
  onUpdateStatus: (id: string, status: SolveStatus) => void;
  onToggleFavorite: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdateNotes: (id: string, notes: string) => void;
  onReplayScramble: (scramble: string) => void;
}

export function SolveRow({
  solve, ao5, ao12, onUpdateStatus, onToggleFavorite, onDelete, onUpdateNotes, onReplayScramble,
}: SolveRowProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [editNotes, setEditNotes] = useState(solve.notes);

  const statusOptions: SolveStatus[] = ['OK', '+2', 'DNF'];

  return (
    <div className="border-b border-border/50 last:border-0">
      <div
        className="flex items-center gap-3 px-3 py-2.5 hover:bg-surface-hover transition-colors cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
        role="button"
        tabIndex={0}
        aria-expanded={isExpanded}
        aria-label={`Solve ${solve.serialNumber}: ${formatTimeWithStatus(solve.solveTime, solve.status)}`}
      >
        <span className="text-text-tertiary text-xs w-8 text-right font-mono">{solve.serialNumber}</span>
        <span className={`font-mono text-sm flex-1 tabular-nums ${solve.status === 'DNF' ? 'text-warning' : 'text-white'}`}>
          {formatTimeWithStatus(solve.solveTime, solve.status)}
        </span>
        <span className="font-mono text-xs text-text-secondary w-16 text-right tabular-nums">
          {ao5 !== null ? (ao5 === Infinity ? 'DNF' : (ao5 / 1000).toFixed(2)) : '-'}
        </span>
        <span className="font-mono text-xs text-text-secondary w-16 text-right tabular-nums">
          {ao12 !== null ? (ao12 === Infinity ? 'DNF' : (ao12 / 1000).toFixed(2)) : '-'}
        </span>
        <button
          onClick={(e) => { e.stopPropagation(); onToggleFavorite(solve.id); }}
          className={`text-sm transition-colors ${solve.favorite ? 'text-favorite' : 'text-text-tertiary hover:text-favorite'}`}
          aria-label={solve.favorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          {solve.favorite ? '★' : '☆'}
        </button>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-3 pb-3 space-y-3">
              <div>
                <p className="text-text-tertiary text-[10px] uppercase tracking-wider mb-1">Scramble</p>
                <p className="font-mono text-xs text-text-secondary break-all">{solve.scramble}</p>
              </div>
              <div>
                <p className="text-text-tertiary text-[10px] uppercase tracking-wider mb-1">Status</p>
                <div className="flex gap-1.5">
                  {statusOptions.map((s) => (
                    <Button
                      key={s}
                      size="sm"
                      variant={solve.status === s ? 'primary' : 'secondary'}
                      onClick={() => onUpdateStatus(solve.id, s)}
                    >
                      {s}
                    </Button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-text-tertiary text-[10px] uppercase tracking-wider mb-1">Notes</p>
                <input
                  type="text"
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  onBlur={() => onUpdateNotes(solve.id, editNotes)}
                  placeholder="Add a note..."
                  className="w-full bg-black border border-border rounded-btn px-2.5 py-1.5 text-xs text-white placeholder:text-text-tertiary focus:outline-none focus:ring-1 focus:ring-white/20"
                />
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="secondary" onClick={() => onReplayScramble(solve.scramble)}>
                  Replay Scramble
                </Button>
                <Button size="sm" variant="danger" onClick={() => onDelete(solve.id)}>
                  Delete
                </Button>
              </div>
              <p className="text-text-tertiary text-[10px]">
                {new Date(solve.dateTime).toLocaleString()}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
