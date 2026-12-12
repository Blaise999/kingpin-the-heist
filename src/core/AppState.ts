export type Phase = 'idle' | 'initializing' | 'loading' | 'ready' | 'previewing' | 'failed' | 'disposed';
export type Snapshot = Readonly<{ phase: Phase; attempt: number; progress: number; detail: string }>;
export type AppEvent =
  | { type: 'boot' }
  | { type: 'dispose' }
  | { type: 'renderer-ready'; attempt: number }
  | { type: 'progress'; attempt: number; percent: number; detail: string }
  | { type: 'ready'; attempt: number }
  | { type: 'preview'; attempt: number }
  | { type: 'preview-done'; attempt: number }
  | { type: 'fail'; attempt: number; detail: string };

export const INITIAL: Snapshot = Object.freeze({ phase: 'idle', attempt: 0, progress: 0, detail: 'Waiting to initialize' });

export function transition(state: Snapshot, event: AppEvent): Snapshot {
  if (state.phase === 'disposed') return state;
  if (event.type === 'dispose') return { ...state, phase: 'disposed', detail: 'Disposed' };
  if (event.type === 'boot') {
    if (state.phase !== 'idle' && state.phase !== 'failed') return state;
    return { phase: 'initializing', attempt: state.attempt + 1, progress: 0, detail: 'Initializing renderer…' };
  }
  if (event.attempt !== state.attempt) return state;
  switch (event.type) {
    case 'renderer-ready':
      return state.phase === 'initializing' ? { ...state, phase: 'loading', progress: 15, detail: 'Loading visual assets…' } : state;
    case 'progress':
      return state.phase === 'loading' && Number.isFinite(event.percent)
        ? { ...state, progress: Math.max(state.progress, Math.min(95, event.percent)), detail: event.detail } : state;
    case 'ready':
      return state.phase === 'loading' ? { ...state, phase: 'ready', progress: 100, detail: 'Ready' } : state;
    case 'preview':
      return state.phase === 'ready' ? { ...state, phase: 'previewing', detail: 'Previewing' } : state;
    case 'preview-done':
      return state.phase === 'previewing' ? { ...state, phase: 'ready', detail: 'Ready' } : state;
    case 'fail':
      return ['initializing', 'loading', 'ready', 'previewing'].includes(state.phase)
        ? { ...state, phase: 'failed', detail: event.detail } : state;
  }
}

export class AppState {
  private current: Snapshot = INITIAL;
  private readonly listeners = new Set<(state: Snapshot) => void>();
  get snapshot(): Snapshot { return this.current; }
  dispatch(event: AppEvent): boolean {
    const next = transition(this.current, event);
    if (next === this.current) return false;
    this.current = Object.freeze(next);
    for (const listener of [...this.listeners]) listener(this.current);
    return true;
  }
  subscribe(listener: (state: Snapshot) => void): () => void {
    this.listeners.add(listener);
    listener(this.current);
    return () => { this.listeners.delete(listener); };
  }
}
