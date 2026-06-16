const FACES = ['R', 'U', 'F'] as const;
const MODIFIERS = ['', "'", '2'] as const;
const SCRAMBLE_LENGTH = 11;

export function generateCube2x2Scramble(): string {
  const moves: string[] = [];
  let lastFace = '';
  for (let i = 0; i < SCRAMBLE_LENGTH; i++) {
    let face: string;
    do {
      face = FACES[Math.floor(Math.random() * FACES.length)];
    } while (face === lastFace);
    const modifier = MODIFIERS[Math.floor(Math.random() * MODIFIERS.length)];
    moves.push(`${face}${modifier}`);
    lastFace = face;
  }
  return moves.join(' ');
}
