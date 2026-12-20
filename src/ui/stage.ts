import type { AppState } from '../core/AppState';

export function bindStage(state: AppState, stage: HTMLElement | null): () => void {
  if (!stage) return () => {};
  const unsubscribe = state.subscribe(({ phase }) => {
    stage.dataset.stagePhase = phase;
  });
  return () => {
    unsubscribe();
    delete stage.dataset.stagePhase;
  };
}
