import type { Application } from 'pixi.js';
import { createRenderer } from './renderer';
import { SceneManager } from './SceneManager';

export class Engine {
  readonly scenes: SceneManager;
  private disposed = false;
  private constructor(readonly app: Application) {
    this.scenes = new SceneManager(app.stage);
  }

  static async create(host: HTMLElement): Promise<Engine> {
    return new Engine(await createRenderer(host));
  }

  start(): void {
    if (this.disposed) throw new Error('Engine disposed');
    this.app.start();
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.app.stop();
    try {
      this.scenes.dispose();
    } finally {
      this.app.destroy(true, { children: true });
    }
  }
}
