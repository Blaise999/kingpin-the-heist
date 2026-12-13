export const CELL_W = 176;
export const CELL_H = 164;
export const GAP = 12;
export function gridExtent(count: number, cell: number): number {
  if (!Number.isSafeInteger(count) || count < 1 || !Number.isFinite(cell) || cell <= 0) throw new Error('Invalid grid geometry');
  return count * cell + (count - 1) * GAP;
}
