const FACES = ['R', 'L', 'U', 'B'] as const;
const MODIFIERS = ['', "'"] as const;
const SCRAMBLE_LENGTH = 11;

export function generateSkewbScramble(): string {
  const moves: string[] = [];
  let lastFace = '';
  for (let i = 0; i < SCRAMBLE_LENGTH; i++) {
    let face: string;
    do { face = FACES[Math.floor(Math.random() * FACES.length)]; } while (face === lastFace);
    moves.push(`${face}${MODIFIERS[Math.floor(Math.random() * MODIFIERS.length)]}`);
    lastFace = face;
  }
  return moves.join(' ');
}
