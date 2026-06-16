'use client';

import { useEffect, useCallback } from 'react';

interface UseKeyboardOptions {
  onKeyDown: () => void;
  onKeyUp: () => void;
  enabled?: boolean;
}

export function useKeyboard({ onKeyDown, onKeyUp, enabled = true }: UseKeyboardOptions): void {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!enabled) return;
      if (e.code !== 'Space') return;
      if (e.repeat) return;
      e.preventDefault();
      onKeyDown();
    },
    [enabled, onKeyDown]
  );

  const handleKeyUp = useCallback(
    (e: KeyboardEvent) => {
      if (!enabled) return;
      if (e.code !== 'Space') return;
      e.preventDefault();
      onKeyUp();
    },
    [enabled, onKeyUp]
  );

  useEffect(() => {
    if (!enabled) return;
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [enabled, handleKeyDown, handleKeyUp]);
}
