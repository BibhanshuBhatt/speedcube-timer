const R_MOVES = ['R++', 'R--'] as const;
const D_MOVES = ['D++', 'D--'] as const;
const U_MOVES = ['U', "U'"] as const;
const LINES = 7;
const MOVES_PER_LINE = 10;

export function generateMegaminxScramble(): string {
  const lines: string[] = [];
  for (let line = 0; line < LINES; line++) {
    const moves: string[] = [];
    for (let i = 0; i < MOVES_PER_LINE; i++) {
      if (i % 2 === 0) moves.push(R_MOVES[Math.floor(Math.random() * R_MOVES.length)]);
      else moves.push(D_MOVES[Math.floor(Math.random() * D_MOVES.length)]);
    }
    moves.push(U_MOVES[Math.floor(Math.random() * U_MOVES.length)]);
    lines.push(moves.join(' '));
  }
  return lines.join('\n');
}
