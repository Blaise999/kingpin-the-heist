import type { AppState } from '../core/AppState';

export function bindLoading(state: AppState, onRetry: () => void): () => void {
  const panel = document.querySelector<HTMLElement>('#loader');
  const title = document.querySelector<HTMLElement>('#loader-title');
  const detail = document.querySelector<HTMLElement>('#loader-detail');
  const progress = document.querySelector<HTMLProgressElement>('#asset-progress');
  const retry = document.querySelector<HTMLButtonElement>('#retry');
  if (!panel || !title || !detail || !progress || !retry) throw new Error('Missing loading interface');
  const unsubscribe = state.subscribe(snapshot => {
    panel.hidden = ['ready', 'previewing', 'disposed'].includes(snapshot.phase);
    title.textContent = snapshot.phase === 'failed' ? 'Unable to open the vault' : 'Opening the vault';
    detail.textContent = snapshot.detail;
    progress.value = snapshot.progress;
    retry.hidden = snapshot.phase !== 'failed';
  });
  const click = () => { if (state.snapshot.phase === 'failed') onRetry(); };
  retry.addEventListener('click', click);
  return () => { unsubscribe(); retry.removeEventListener('click', click); };
}
