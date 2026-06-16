'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { SolveComparison as SolveComparisonType } from '@/types';
import { formatComparison } from '@/lib/formatTime';

interface SolveComparisonProps {
  comparison: SolveComparisonType | null;
}

function Badge({ label, value }: { label: string; value: number | null }) {
  if (value === null) return null;
  const isPositive = value >= 0;
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-mono ${
        isPositive
          ? 'bg-warning/10 text-warning'
          : 'bg-accent/10 text-accent'
      }`}
    >
      <span className="text-[10px] text-text-secondary">{label}</span>
      {formatComparison(value)}
    </span>
  );
}

export function SolveComparisonDisplay({ comparison }: SolveComparisonProps) {
  return (
    <AnimatePresence mode="wait">
      {comparison && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="flex flex-wrap items-center justify-center gap-2 mt-2"
          aria-label="Solve comparison"
        >
          <Badge label="vs prev" value={comparison.vsPrevious} />
          <Badge label="vs avg" value={comparison.vsAverage} />
          <Badge label="vs best" value={comparison.vsBest} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
