import { Application } from 'pixi.js';
import { VIEW } from './config';

export async function createRenderer(host: HTMLElement): Promise<Application> {
  const app = new Application();
  await app.init({
    width: VIEW.width,
    height: VIEW.height,
    background: VIEW.background,
    antialias: true,
    autoDensity: true,
    resolution: Math.min(window.devicePixelRatio || 1, VIEW.maxResolution),
    preference: 'webgl',
    autoStart: false,
    sharedTicker: false,
  });
  try {
    app.canvas.setAttribute('aria-hidden', 'true');
    host.appendChild(app.canvas);
    return app;
  } catch (error) {
    app.destroy(true, { children: true });
    throw error;
  }
}
