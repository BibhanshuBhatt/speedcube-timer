'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { TimerState } from '@/types';
import { formatTime } from '@/lib/formatTime';

interface TimerProps {
  time: number;
  timerState: TimerState;
  inspectionCountdown: number;
}

const stateColors: Record<TimerState, string> = {
  idle: 'text-white',
  inspecting: 'text-yellow-400',
  ready: 'text-accent',
  running: 'text-white',
  stopped: 'text-white',
};

export function Timer({ time, timerState, inspectionCountdown }: TimerProps) {
  const displayText = useMemo(() => {
    if (timerState === 'inspecting') {
      if (inspectionCountdown <= 0) return '+2';
      return String(inspectionCountdown);
    }
    if (timerState === 'ready') return '0.000';
    return formatTime(time);
  }, [time, timerState, inspectionCountdown]);

  return (
    <div className="flex flex-col items-center justify-center select-none" role="timer" aria-live="polite" aria-label="Solve timer">
      <motion.div
        key={timerState}
        initial={{ scale: 0.98, opacity: 0.8 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.15 }}
        className={`font-mono font-bold tracking-tight tabular-nums ${stateColors[timerState]}`}
        style={{ fontSize: 'clamp(3rem, 15vw, 8rem)', lineHeight: 1 }}
      >
        {displayText}
      </motion.div>
      <p className="text-text-tertiary text-sm mt-3 h-5">
        {timerState === 'idle' && 'Hold Space to start'}
        {timerState === 'inspecting' && 'Inspecting... Hold Space when ready'}
        {timerState === 'ready' && 'Release to start!'}
        {timerState === 'running' && 'Press Space to stop'}
        {timerState === 'stopped' && 'Press Space for next solve'}
      </p>
    </div>
  );
}
