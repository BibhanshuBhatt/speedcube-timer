type Face = 'R' | 'L' | 'U' | 'D' | 'F' | 'B';
const FACES: Face[] = ['R', 'L', 'U', 'D', 'F', 'B'];
const MODIFIERS = ['', "'", '2'] as const;
const SCRAMBLE_LENGTH = 20;
const AXIS_MAP: Record<Face, string> = { R: 'x', L: 'x', U: 'y', D: 'y', F: 'z', B: 'z' };

export function generateCube3x3Scramble(): string {
  const moves: string[] = [];
  let lastFace: Face | null = null;
  let secondLastFace: Face | null = null;
  for (let i = 0; i < SCRAMBLE_LENGTH; i++) {
    let face: Face;
    do {
      face = FACES[Math.floor(Math.random() * FACES.length)];
    } while (
      face === lastFace ||
      (lastFace !== null && secondLastFace !== null &&
        AXIS_MAP[face] === AXIS_MAP[lastFace] && AXIS_MAP[lastFace] === AXIS_MAP[secondLastFace])
    );
    const modifier = MODIFIERS[Math.floor(Math.random() * MODIFIERS.length)];
    moves.push(`${face}${modifier}`);
    secondLastFace = lastFace;
    lastFace = face;
  }
  return moves.join(' ');
}
