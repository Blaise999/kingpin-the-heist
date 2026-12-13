export const SYMBOLS = ['GOLD','VAULT','KEY','WATCH','GEM','CROWN','CASE','MASK','SEAL','ACE'] as const;
export type SymbolId = typeof SYMBOLS[number];
export const ROWS = 4;
export const COLS = 5;
export type DisplayFrame = readonly (readonly SymbolId[])[];
export function isSymbol(value: unknown): value is SymbolId {
  return typeof value === 'string' && (SYMBOLS as readonly string[]).includes(value);
}
export function assertColumn(value: unknown): asserts value is readonly SymbolId[] {
  if (!Array.isArray(value) || value.length !== ROWS || !Array.from(value).every(isSymbol)) throw new Error('Invalid visual column');
}
export function assertFrame(value: unknown): asserts value is DisplayFrame {
  if (!Array.isArray(value) || value.length !== COLS) throw new Error('Invalid visual frame');
  for (const column of value) assertColumn(column);
}
// Authored display fixtures, not randomized or evaluated as financial outcomes.
export function previewFrame(frame: number): SymbolId[][] {
  if (!Number.isSafeInteger(frame)) throw new Error('Invalid fixture index');
  const index = ((frame % SYMBOLS.length) + SYMBOLS.length) % SYMBOLS.length;
  return Array.from({length:COLS},(_,col)=>Array.from({length:ROWS},(_,row)=>SYMBOLS[(index+col*3+row*7)%SYMBOLS.length]!));
}
