import type { Application } from 'pixi.js';
import { VIEW } from './config';
import { fitViewport, type ViewportFit } from './viewportMath';

export class ViewportController {
  private readonly observer: ResizeObserver | null;
  private frame = 0;
  private disposed = false;
  private enabled = false;
  private previous: ViewportFit | null = null;
  private density: MediaQueryList | null = null;

  constructor(private readonly host: HTMLElement, private readonly app: Application) {
    this.observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(this.schedule);
    this.observer?.observe(host);
    window.addEventListener('resize', this.schedule, { passive: true });
    window.visualViewport?.addEventListener('resize', this.schedule, { passive: true });
    document.addEventListener('visibilitychange', this.visibility);
    this.watchDensity();
    this.resize();
  }

  private watchDensity(): void {
    this.density?.removeEventListener('change', this.densityChanged);
    this.density = window.matchMedia(`(resolution: ${window.devicePixelRatio || 1}dppx)`);
    this.density.addEventListener('change', this.densityChanged);
  }
  private densityChanged = () => { this.watchDensity(); this.schedule(); };

  private schedule = () => {
    if (this.disposed || this.frame || document.hidden) return;
    this.frame = requestAnimationFrame(() => {
      this.frame = 0;
      if (!this.disposed) this.resize();
    });
  };

  private resize(): void {
    const w = this.host.clientWidth, h = this.host.clientHeight;
    if (!w || !h) return;
    const fit = fitViewport(w, h, window.devicePixelRatio || 1, VIEW.width, VIEW.height);
    const previous = this.previous;
    if (previous && previous.width === fit.width && previous.height === fit.height && Math.abs(previous.resolution - fit.resolution) < 0.001) return;
    this.app.renderer.resize(fit.width, fit.height, fit.resolution);
    this.app.stage.scale.set(fit.scale);
    this.app.stage.position.set(fit.x, fit.y);
    this.previous = fit;
  }

  start(): void {
    if (this.disposed) return;
    this.enabled = true;
    this.visibility();
  }

  private visibility = () => {
    if (this.disposed || !this.enabled) return;
    if (document.hidden) {
      this.app.stop();
      if (this.frame) cancelAnimationFrame(this.frame);
      this.frame = 0;
    } else {
      this.resize();
      this.app.start();
    }
  };

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.enabled = false;
    if (this.frame) cancelAnimationFrame(this.frame);
    this.observer?.disconnect();
    window.removeEventListener('resize', this.schedule);
    window.visualViewport?.removeEventListener('resize', this.schedule);
    document.removeEventListener('visibilitychange', this.visibility);
    this.density?.removeEventListener('change', this.densityChanged);
    this.app.stop();
  }
}
