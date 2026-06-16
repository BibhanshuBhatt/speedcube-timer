'use client';

import { useRef, useCallback } from 'react';
import { TIMER_ARM_DELAY } from '@/lib/constants';

interface TimerControlsProps {
  onKeyDown: () => void;
  onKeyUp: () => void;
  children: React.ReactNode;
}

export function TimerControls({ onKeyDown, onKeyUp, children }: TimerControlsProps) {
  const touchStartRef = useRef<number>(0);
  const isHoldingRef = useRef(false);

  const handleTouchStart = useCallback(
    (e: React.TouchEvent) => {
      e.preventDefault();
      touchStartRef.current = Date.now();
      isHoldingRef.current = true;
      onKeyDown();
    },
    [onKeyDown]
  );

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      e.preventDefault();
      isHoldingRef.current = false;
      onKeyUp();
    },
    [onKeyUp]
  );

  return (
    <div
      className="flex-1 flex items-center justify-center cursor-pointer touch-none"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      role="button"
      tabIndex={0}
      aria-label="Timer touch area. Tap and hold to arm timer, release to start."
    >
      {children}
    </div>
  );
}
