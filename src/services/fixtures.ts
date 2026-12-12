export const SYMBOLS = ['GOLD','VAULT','KEY','WATCH','GEM','CROWN','CASE','MASK','SEAL','ACE'] as const;
export type SymbolId = typeof SYMBOLS[number];
export const ROWS = 4;
export const COLS = 5;
// Authored display fixtures, not random or financial outcomes.
export function previewFrame(frame: number): SymbolId[][] {
  return Array.from({length:COLS},(_,col)=>Array.from({length:ROWS},(_,row)=>SYMBOLS[(frame+col*3+row*7)%SYMBOLS.length]!));
}
