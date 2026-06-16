type BaseFace = 'R' | 'L' | 'U' | 'D' | 'F' | 'B';
type Move = BaseFace | `${BaseFace}w`;
const MOVES: Move[] = ['R','L','U','D','F','B','Rw','Lw','Uw','Dw','Fw','Bw'];
const MODIFIERS = ['', "'", '2'] as const;
const SCRAMBLE_LENGTH = 40;
const AXIS: Record<string, string> = { R:'x',L:'x',Rw:'x',Lw:'x',U:'y',D:'y',Uw:'y',Dw:'y',F:'z',B:'z',Fw:'z',Bw:'z' };
function base(m: Move): string { return m.replace('w', ''); }

export function generateCube4x4Scramble(): string {
  const moves: string[] = [];
  let last: Move | null = null;
  let secondLast: Move | null = null;
  for (let i = 0; i < SCRAMBLE_LENGTH; i++) {
    let m: Move;
    do {
      m = MOVES[Math.floor(Math.random() * MOVES.length)];
    } while (
      (last !== null && base(m) === base(last)) ||
      (last !== null && secondLast !== null && AXIS[m] === AXIS[last] && AXIS[last] === AXIS[secondLast])
    );
    moves.push(`${m}${MODIFIERS[Math.floor(Math.random() * MODIFIERS.length)]}`);
    secondLast = last;
    last = m;
  }
  return moves.join(' ');
}
