import type { Container } from 'pixi.js';

export interface Scene {
  readonly root: Container;
  dispose(): void;
}

/** Owns exactly one mounted scene. Scene-specific cleanup precedes GPU tree destruction. */
export class SceneManager {
  private current: Scene | null = null;
  private disposed = false;
  constructor(private readonly stage: Container) {}

  mount(scene: Scene): void {
    if (this.disposed) throw new Error('Scene manager disposed');
    if (this.current === scene) return;
    this.clear();
    try {
      this.stage.addChild(scene.root);
      this.current = scene;
    } catch (error) {
      scene.dispose();
      throw error;
    }
  }

  clear(): void {
    const scene = this.current;
    this.current = null;
    if (!scene) return;
    scene.root.removeFromParent();
    scene.dispose();
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.clear();
  }
}
