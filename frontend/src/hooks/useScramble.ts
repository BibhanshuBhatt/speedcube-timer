'use client';

import { useState, useCallback, useEffect } from 'react';
import { CubeType } from '@/types';
import { generateScramble } from '@/lib/scramble';

interface UseScrambleReturn {
  scramble: string;
  nextScramble: () => void;
  cubeType: CubeType;
  setCubeType: (type: CubeType) => void;
}

export function useScramble(initialCubeType: CubeType = '3x3'): UseScrambleReturn {
  const [cubeType, setCubeType] = useState<CubeType>(initialCubeType);
  const [scramble, setScramble] = useState<string>('');

  const nextScramble = useCallback(() => {
    setScramble(generateScramble(cubeType));
  }, [cubeType]);

  useEffect(() => {
    nextScramble();
  }, [nextScramble]);

  const handleSetCubeType = useCallback((type: CubeType) => {
    setCubeType(type);
  }, []);

  return { scramble, nextScramble, cubeType, setCubeType: handleSetCubeType };
}
