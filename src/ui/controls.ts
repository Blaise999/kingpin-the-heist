import type { AppState } from '../core/AppState';

export function bindControls(state: AppState, onPreview: () => void): () => void {
  const button = document.querySelector<HTMLButtonElement>('#preview');
  const status = document.querySelector<HTMLElement>('#status');
  if (!button || !status) throw new Error('Missing controls');
  const unsubscribe = state.subscribe(snapshot => {
    button.disabled = snapshot.phase !== 'ready';
    status.textContent = ({
      idle: 'INITIALIZING', initializing: 'INITIALIZING', loading: 'LOADING',
      ready: 'READY', previewing: 'PREVIEWING', failed: 'UNAVAILABLE', disposed: 'CLOSED',
    })[snapshot.phase];
  });
  const click = () => { if (state.snapshot.phase === 'ready') onPreview(); };
  button.addEventListener('click', click);
  return () => {
    unsubscribe();
    button.removeEventListener('click', click);
    button.disabled = true;
  };
}
