'use client';

import { useState, useCallback } from 'react';
import { Solve, SolveStatus, CubeType } from '@/types';
import { DEFAULT_PLAYER_NAME } from '@/lib/constants';

interface UseSolvesReturn {
  solves: Solve[];
  addSolve: (time: number, scramble: string, cubeType: CubeType, status: SolveStatus, sessionId: string) => Solve;
  updateSolve: (id: string, updates: Partial<Solve>) => void;
  deleteSolve: (id: string) => void;
  toggleFavorite: (id: string) => void;
  clearSession: () => void;
}

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

export function useSolves(): UseSolvesReturn {
  const [solves, setSolves] = useState<Solve[]>([]);

  const addSolve = useCallback(
    (time: number, scramble: string, cubeType: CubeType, status: SolveStatus, sessionId: string): Solve => {
      const effectiveTime = status === 'DNF' ? Infinity : status === '+2' ? time + 2000 : time;
      const newSolve: Solve = {
        id: generateId(),
        playerName: DEFAULT_PLAYER_NAME,
        cubeType,
        solveTime: time,
        effectiveTime,
        scramble,
        dateTime: new Date().toISOString(),
        inspectionTime: 0,
        session: sessionId,
        status,
        notes: '',
        favorite: false,
        serialNumber: 0,
      };

      setSolves((prev) => {
        const updated = [...prev, { ...newSolve, serialNumber: prev.length + 1 }];
        return updated;
      });

      return newSolve;
    },
    []
  );

  const updateSolve = useCallback((id: string, updates: Partial<Solve>) => {
    setSolves((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s;
        const updated = { ...s, ...updates };
        if (updates.status) {
          updated.effectiveTime =
            updates.status === 'DNF'
              ? Infinity
              : updates.status === '+2'
              ? updated.solveTime + 2000
              : updated.solveTime;
        }
        return updated;
      })
    );
  }, []);

  const deleteSolve = useCallback((id: string) => {
    setSolves((prev) =>
      prev.filter((s) => s.id !== id).map((s, i) => ({ ...s, serialNumber: i + 1 }))
    );
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setSolves((prev) =>
      prev.map((s) => (s.id === id ? { ...s, favorite: !s.favorite } : s))
    );
  }, []);

  const clearSession = useCallback(() => {
    setSolves([]);
  }, []);

  return { solves, addSolve, updateSolve, deleteSolve, toggleFavorite, clearSession };
}
