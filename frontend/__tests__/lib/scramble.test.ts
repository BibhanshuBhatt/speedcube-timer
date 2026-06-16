import { generateCube2x2Scramble } from '@/lib/scramble/cube2x2';
import { generateCube3x3Scramble } from '@/lib/scramble/cube3x3';
import { generateCube4x4Scramble } from '@/lib/scramble/cube4x4';
import { generateCube5x5Scramble } from '@/lib/scramble/cube5x5';
import { generatePyraminxScramble } from '@/lib/scramble/pyraminx';
import { generateSkewbScramble } from '@/lib/scramble/skewb';
import { generateMegaminxScramble } from '@/lib/scramble/megaminx';

describe('2x2 scramble', () => {
  it('generates correct length', () => {
    const scramble = generateCube2x2Scramble();
    const moves = scramble.split(' ');
    expect(moves.length).toBe(11);
  });

  it('has no consecutive same-face moves', () => {
    const scramble = generateCube2x2Scramble();
    const moves = scramble.split(' ');
    for (let i = 1; i < moves.length; i++) {
      const prevFace = moves[i - 1].replace(/['2]/g, '');
      const currFace = moves[i].replace(/['2]/g, '');
      expect(currFace).not.toBe(prevFace);
    }
  });
});

describe('3x3 scramble', () => {
  it('generates 20 moves', () => {
    const scramble = generateCube3x3Scramble();
    const moves = scramble.split(' ');
    expect(moves.length).toBe(20);
  });

  it('has no consecutive same-face moves', () => {
    const scramble = generateCube3x3Scramble();
    const moves = scramble.split(' ');
    for (let i = 1; i < moves.length; i++) {
      const prevFace = moves[i - 1].replace(/['2]/g, '');
      const currFace = moves[i].replace(/['2]/g, '');
      expect(currFace).not.toBe(prevFace);
    }
  });

  it('uses valid faces', () => {
    const scramble = generateCube3x3Scramble();
    const moves = scramble.split(' ');
    const validFaces = ['R', 'L', 'U', 'D', 'F', 'B'];
    moves.forEach((move) => {
      const face = move.replace(/['2]/g, '');
      expect(validFaces).toContain(face);
    });
  });
});

describe('4x4 scramble', () => {
  it('generates 40 moves', () => {
    const scramble = generateCube4x4Scramble();
    const moves = scramble.split(' ');
    expect(moves.length).toBe(40);
  });
});

describe('5x5 scramble', () => {
  it('generates 60 moves', () => {
    const scramble = generateCube5x5Scramble();
    const moves = scramble.split(' ');
    expect(moves.length).toBe(60);
  });
});

describe('Pyraminx scramble', () => {
  it('generates at least 11 moves', () => {
    const scramble = generatePyraminxScramble();
    const moves = scramble.split(' ');
    expect(moves.length).toBeGreaterThanOrEqual(11);
  });
});

describe('Skewb scramble', () => {
  it('generates 11 moves', () => {
    const scramble = generateSkewbScramble();
    const moves = scramble.split(' ');
    expect(moves.length).toBe(11);
  });
});

describe('Megaminx scramble', () => {
  it('generates 7 lines', () => {
    const scramble = generateMegaminxScramble();
    const lines = scramble.split('\n');
    expect(lines.length).toBe(7);
  });

  it('each line has 11 moves (10 R/D + 1 U)', () => {
    const scramble = generateMegaminxScramble();
    const lines = scramble.split('\n');
    lines.forEach((line) => {
      const moves = line.split(' ');
      expect(moves.length).toBe(11);
    });
  });
});
