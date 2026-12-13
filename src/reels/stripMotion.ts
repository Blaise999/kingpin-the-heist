import type { SymbolId } from '../services/fixtures';

export type StripPlan = Readonly<{ symbols: readonly SymbolId[]; rows: number; steps: number }>;
export type StripSample = Readonly<{ symbols: readonly SymbolId[]; fraction: number; complete: boolean }>;

// Finite authored visual sequence. No random outcomes or reward logic.
export function makeStrip(start: readonly SymbolId[], bridge: readonly SymbolId[], end: readonly SymbolId[]): StripPlan {
  if (!start.length || start.length !== end.length) throw new Error('Mismatched strip endpoints');
  return Object.freeze({symbols:Object.freeze([...start,...bridge,...end]),rows:start.length,steps:start.length+bridge.length});
}
export function sampleStrip(plan: StripPlan, progress: number): StripSample {
  if (!Number.isFinite(progress)) throw new Error('Invalid strip progress');
  const clamped=Math.max(0,Math.min(1,progress));
  const position=clamped*plan.steps;
  if (position >= plan.steps) return {symbols:plan.symbols.slice(plan.steps),fraction:0,complete:true};
  const first=Math.floor(position);
  return {symbols:plan.symbols.slice(first,first+plan.rows+1),fraction:position-first,complete:false};
}
