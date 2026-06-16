import { CubeType } from '@/types';
import { generateCube2x2Scramble } from './cube2x2';
import { generateCube3x3Scramble } from './cube3x3';
import { generateCube4x4Scramble } from './cube4x4';
import { generateCube5x5Scramble } from './cube5x5';
import { generatePyraminxScramble } from './pyraminx';
import { generateSkewbScramble } from './skewb';
import { generateMegaminxScramble } from './megaminx';

const generators: Record<CubeType, () => string> = {
  '2x2': generateCube2x2Scramble,
  '3x3': generateCube3x3Scramble,
  '4x4': generateCube4x4Scramble,
  '5x5': generateCube5x5Scramble,
  pyraminx: generatePyraminxScramble,
  skewb: generateSkewbScramble,
  megaminx: generateMegaminxScramble,
};

export function generateScramble(cubeType: CubeType): string {
  const generator = generators[cubeType];
  if (!generator) throw new Error(`Unknown cube type: ${cubeType}`);
  return generator();
}

export { generateCube2x2Scramble, generateCube3x3Scramble, generateCube4x4Scramble, generateCube5x5Scramble, generatePyraminxScramble, generateSkewbScramble, generateMegaminxScramble };
