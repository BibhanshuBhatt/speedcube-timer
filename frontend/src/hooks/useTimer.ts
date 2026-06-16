'use client';

import { useState, useRef, useCallback } from 'react';
import { TimerState, InspectionTime, SolveStatus } from '@/types';
import { TIMER_ARM_DELAY } from '@/lib/constants';

interface UseTimerOptions {
  inspectionTime: InspectionTime;
  onSolveComplete: (time: number, status: SolveStatus) => void;
}

interface UseTimerReturn {
  time: number;
  timerState: TimerState;
  inspectionCountdown: number;
  handleKeyDown: () => void;
  handleKeyUp: () => void;
  reset: () => void;
}

export function useTimer({ inspectionTime, onSolveComplete }: UseTimerOptions): UseTimerReturn {
  const [time, setTime] = useState(0);
  const [timerState, setTimerState] = useState<TimerState>('idle');
  const [inspectionCountdown, setInspectionCountdown] = useState(0);

  const startTimeRef = useRef<number>(0);
  const animationFrameRef = useRef<number>(0);
  const armTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const inspectionIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const isArmedRef = useRef(false);
  const timerStateRef = useRef<TimerState>('idle');
  const inspectionCountdownRef = useRef(0);

  const updateTimerState = useCallback((state: TimerState) => {
    timerStateRef.current = state;
    setTimerState(state);
  }, []);

  const stopTimer = useCallback(() => {
    const elapsed = performance.now() - startTimeRef.current;
    const finalTime = Math.round(elapsed);
    cancelAnimationFrame(animationFrameRef.current);
    setTime(finalTime);
    updateTimerState('stopped');

    let status: SolveStatus = 'OK';
    if (inspectionTime > 0) {
      const countdown = inspectionCountdownRef.current;
      if (countdown <= -2) status = 'DNF';
      else if (countdown <= 0) status = '+2';
    }

    onSolveComplete(finalTime, status);
  }, [inspectionTime, onSolveComplete, updateTimerState]);

  const tick = useCallback(() => {
    if (timerStateRef.current !== 'running') return;
    const elapsed = performance.now() - startTimeRef.current;
    setTime(Math.round(elapsed));
    animationFrameRef.current = requestAnimationFrame(tick);
  }, []);

  const startTimer = useCallback(() => {
    if (inspectionIntervalRef.current) {
      clearInterval(inspectionIntervalRef.current);
      inspectionIntervalRef.current = null;
    }
    startTimeRef.current = performance.now();
    updateTimerState('running');
    setTime(0);
    animationFrameRef.current = requestAnimationFrame(tick);
  }, [tick, updateTimerState]);

  const startInspection = useCallback(() => {
    inspectionCountdownRef.current = inspectionTime;
    setInspectionCountdown(inspectionTime);
    updateTimerState('inspecting');

    inspectionIntervalRef.current = setInterval(() => {
      inspectionCountdownRef.current -= 1;
      setInspectionCountdown(inspectionCountdownRef.current);
      if (inspectionCountdownRef.current <= -2) {
        if (inspectionIntervalRef.current) clearInterval(inspectionIntervalRef.current);
        onSolveComplete(0, 'DNF');
        updateTimerState('idle');
      }
    }, 1000);
  }, [inspectionTime, onSolveComplete, updateTimerState]);

  const handleKeyDown = useCallback(() => {
    const state = timerStateRef.current;

    if (state === 'running') {
      stopTimer();
      return;
    }

    if (state === 'idle' || state === 'stopped' || state === 'inspecting') {
      if (armTimeoutRef.current) return;

      armTimeoutRef.current = setTimeout(() => {
        isArmedRef.current = true;
        updateTimerState('ready');
      }, TIMER_ARM_DELAY);
    }
  }, [stopTimer, updateTimerState]);

  const handleKeyUp = useCallback(() => {
    if (armTimeoutRef.current) {
      clearTimeout(armTimeoutRef.current);
      armTimeoutRef.current = null;
    }

    const state = timerStateRef.current;

    if (state === 'ready' && isArmedRef.current) {
      isArmedRef.current = false;
      if (inspectionTime > 0 && timerStateRef.current !== 'inspecting') {
        startInspection();
      } else {
        startTimer();
      }
      return;
    }

    if (state === 'inspecting' && isArmedRef.current) {
      isArmedRef.current = false;
      startTimer();
      return;
    }

    isArmedRef.current = false;
    if (state !== 'running' && state !== 'inspecting') {
      updateTimerState('idle');
    }
  }, [inspectionTime, startInspection, startTimer, updateTimerState]);

  const reset = useCallback(() => {
    cancelAnimationFrame(animationFrameRef.current);
    if (armTimeoutRef.current) clearTimeout(armTimeoutRef.current);
    if (inspectionIntervalRef.current) clearInterval(inspectionIntervalRef.current);
    armTimeoutRef.current = null;
    inspectionIntervalRef.current = null;
    isArmedRef.current = false;
    setTime(0);
    setInspectionCountdown(0);
    updateTimerState('idle');
  }, [updateTimerState]);

  return { time, timerState, inspectionCountdown, handleKeyDown, handleKeyUp, reset };
}
