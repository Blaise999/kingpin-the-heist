export interface PreviewController { preview(): Promise<void>; }

export function bindControls(scene: PreviewController): () => void {
  const button = document.querySelector<HTMLButtonElement>('#preview');
  const status = document.querySelector<HTMLElement>('#status');
  if (!button || !status) throw new Error('Missing controls');
  let active = true;
  button.disabled = false;
  status.textContent = 'READY';
  const click = async () => {
    if (!active || button.disabled) return;
    button.disabled = true;
    status.textContent = 'PREVIEWING';
    try {
      await scene.preview();
      if (active) status.textContent = 'READY';
    } catch (error) {
      console.error(error);
      if (active) status.textContent = 'PREVIEW ERROR';
    } finally {
      if (active) button.disabled = false;
    }
  };
  button.addEventListener('click', click);
  return () => {
    active = false;
    button.removeEventListener('click', click);
    button.disabled = true;
  };
}
