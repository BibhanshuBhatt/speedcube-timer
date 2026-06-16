import { calculateAoN, calculateMean, calculateBest, calculateWorst, calculateStats } from '@/lib/stats';
import { Solve } from '@/types';

function makeSolve(time: number, status: 'OK' | '+2' | 'DNF' = 'OK', id?: string): Solve {
  return {
    id: id || `solve-${time}`,
    playerName: 'Test',
    cubeType: '3x3',
    solveTime: time,
    effectiveTime: status === 'DNF' ? Infinity : status === '+2' ? time + 2000 : time,
    scramble: 'R U',
    dateTime: new Date().toISOString(),
    inspectionTime: 0,
    session: 'test',
    status,
    notes: '',
    favorite: false,
    serialNumber: 1,
  };
}

describe('calculateAoN', () => {
  it('returns null when not enough solves', () => {
    const solves = [makeSolve(10000), makeSolve(11000)];
    expect(calculateAoN(solves, 5)).toBeNull();
  });

  it('calculates ao5 correctly (trims best and worst)', () => {
    const solves = [
      makeSolve(10000), makeSolve(12000), makeSolve(11000),
      makeSolve(13000), makeSolve(9000),
    ];
    // Sorted: 9000, 10000, 11000, 12000, 13000
    // Trim best (9000) and worst (13000): avg of 10000, 11000, 12000 = 11000
    expect(calculateAoN(solves, 5)).toBe(11000);
  });

  it('returns Infinity (DNF) when more than 1 DNF in window', () => {
    const solves = [
      makeSolve(10000), makeSolve(12000, 'DNF'),
      makeSolve(11000, 'DNF'), makeSolve(13000), makeSolve(9000),
    ];
    expect(calculateAoN(solves, 5)).toBe(Infinity);
  });

  it('handles single DNF in ao5 (DNF becomes worst, gets trimmed)', () => {
    const solves = [
      makeSolve(10000), makeSolve(12000), makeSolve(11000),
      makeSolve(13000), makeSolve(9000, 'DNF'),
    ];
    // Sorted: 10000, 11000, 12000, 13000, Infinity
    // Trim best (10000) and worst (Infinity): avg of 11000, 12000, 13000 = 12000
    expect(calculateAoN(solves, 5)).toBe(12000);
  });

  it('handles +2 penalty', () => {
    const solves = [
      makeSolve(10000), makeSolve(12000), makeSolve(11000, '+2'),
      makeSolve(13000), makeSolve(9000),
    ];
    // 11000 +2 = 13000 effective
    // Sorted: 9000, 10000, 12000, 13000, 13000
    // Trim: avg of 10000, 12000, 13000 = 11667
    expect(calculateAoN(solves, 5)).toBe(11667);
  });
});

describe('calculateMean', () => {
  it('returns null for empty array', () => {
    expect(calculateMean([])).toBeNull();
  });

  it('calculates mean excluding DNFs', () => {
    const solves = [makeSolve(10000), makeSolve(20000), makeSolve(15000, 'DNF')];
    expect(calculateMean(solves)).toBe(15000);
  });

  it('returns null when all DNF', () => {
    const solves = [makeSolve(10000, 'DNF'), makeSolve(20000, 'DNF')];
    expect(calculateMean(solves)).toBeNull();
  });
});

describe('calculateBest', () => {
  it('returns null for empty array', () => {
    expect(calculateBest([])).toBeNull();
  });

  it('returns best time excluding DNFs', () => {
    const solves = [makeSolve(15000), makeSolve(10000), makeSolve(5000, 'DNF')];
    expect(calculateBest(solves)).toBe(10000);
  });
});

describe('calculateWorst', () => {
  it('returns Infinity when any DNF exists', () => {
    const solves = [makeSolve(10000), makeSolve(20000, 'DNF')];
    expect(calculateWorst(solves)).toBe(Infinity);
  });

  it('returns worst time', () => {
    const solves = [makeSolve(10000), makeSolve(20000), makeSolve(15000)];
    expect(calculateWorst(solves)).toBe(20000);
  });
});

describe('calculateStats', () => {
  it('returns default stats for empty array', () => {
    const stats = calculateStats([]);
    expect(stats.solveCount).toBe(0);
    expect(stats.current).toBeNull();
    expect(stats.best).toBeNull();
    expect(stats.ao5).toBeNull();
  });

  it('calculates all stats for sufficient solves', () => {
    const solves = Array.from({ length: 12 }, (_, i) =>
      makeSolve(10000 + i * 500, 'OK', `s-${i}`)
    );
    const stats = calculateStats(solves);
    expect(stats.solveCount).toBe(12);
    expect(stats.current).toBe(15500);
    expect(stats.best).toBe(10000);
    expect(stats.ao5).not.toBeNull();
    expect(stats.ao12).not.toBeNull();
  });
});
