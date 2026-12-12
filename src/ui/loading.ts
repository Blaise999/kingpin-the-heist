export class LoadingView {
  private readonly panel = document.querySelector<HTMLElement>('#loader')!;
  private readonly title = document.querySelector<HTMLElement>('#loader-title')!;
  private readonly detail = document.querySelector<HTMLElement>('#loader-detail')!;
  private readonly progress = document.querySelector<HTMLProgressElement>('#asset-progress')!;
  private readonly retry = document.querySelector<HTMLButtonElement>('#retry')!;
  private readonly onRetry: () => void;

  constructor(onRetry: () => void) {
    this.onRetry = onRetry;
    this.retry.addEventListener('click', this.onRetry);
  }
  start(): void {
    this.panel.hidden = false;
    this.title.textContent = 'Opening the vault';
    this.detail.textContent = 'Initializing renderer…';
    this.progress.value = 0;
    this.retry.hidden = true;
  }
  update(percent: number, message: string): void {
    this.progress.value = Math.max(0, Math.min(100, percent));
    this.detail.textContent = message;
  }
  ready(): void { this.update(100, 'Ready'); this.panel.hidden = true; }
  fail(): void {
    this.panel.hidden = false;
    this.title.textContent = 'Unable to open the vault';
    this.detail.textContent = 'Check your browser connection and graphics support, then retry.';
    this.retry.hidden = false;
  }
  dispose(): void { this.retry.removeEventListener('click', this.onRetry); }
}
