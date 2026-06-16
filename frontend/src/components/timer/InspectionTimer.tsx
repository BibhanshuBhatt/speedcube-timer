'use client';

import { motion } from 'framer-motion';

interface InspectionTimerProps {
  countdown: number;
  total: number;
}

export function InspectionTimer({ countdown, total }: InspectionTimerProps) {
  const progress = total > 0 ? Math.max(0, countdown / total) : 0;
  const isWarning = countdown <= 3 && countdown > 0;
  const isDanger = countdown <= 0;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="w-48 h-1.5 bg-border rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${
            isDanger ? 'bg-warning' : isWarning ? 'bg-yellow-400' : 'bg-accent'
          }`}
          initial={{ width: '100%' }}
          animate={{ width: `${progress * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>
      {isDanger && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-warning text-xs font-medium"
        >
          {countdown <= -2 ? 'DNF' : '+2 penalty'}
        </motion.p>
      )}
    </div>
  );
}
