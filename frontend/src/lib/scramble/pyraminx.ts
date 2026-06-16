const FACES = ['U', 'L', 'R', 'B'] as const;
const TIPS = ['u', 'l', 'r', 'b'] as const;
const MODIFIERS = ['', "'"] as const;
const SCRAMBLE_LENGTH = 11;

export function generatePyraminxScramble(): string {
  const moves: string[] = [];
  let lastFace = '';
  for (let i = 0; i < SCRAMBLE_LENGTH; i++) {
    let face: string;
    do { face = FACES[Math.floor(Math.random() * FACES.length)]; } while (face === lastFace);
    moves.push(`${face}${MODIFIERS[Math.floor(Math.random() * MODIFIERS.length)]}`);
    lastFace = face;
  }
  for (const tip of TIPS) {
    if (Math.random() > 0.5) {
      moves.push(`${tip}${MODIFIERS[Math.floor(Math.random() * MODIFIERS.length)]}`);
    }
  }
  return moves.join(' ');
}
