/** Place a position on a repeating strip in the interval centered on zero. */
export function centeredOffset(position: number, loop: number) {
  const half = loop / 2;
  return ((position + half) % loop + loop) % loop - half;
}
