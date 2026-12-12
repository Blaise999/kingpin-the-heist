import type { Texture } from 'pixi.js';
import { BUNDLES, type BundleName } from './manifest';
import { acquireTexture } from './TexturePool';

type Progress = { completed: number; total: number; id: string; failed: boolean };
type Release = () => Promise<void>;

export class AssetBundle {
  private readonly textures = new Map<string, Texture>();
  private releases: Release[] = [];
  private closed = false;

  get(id: string): Texture | undefined { return this.textures.get(id); }

  async dispose(): Promise<void> {
    if (this.closed) return;
    this.closed = true;
    this.textures.clear();
    const releases = this.releases.splice(0);
    const results = await Promise.allSettled(releases.map(release => release()));
    for (const result of results) if (result.status === 'rejected') console.warn('Asset cleanup failed', result.reason);
  }

  static async load(name: BundleName, signal: AbortSignal, onProgress: (value: Progress) => void): Promise<AssetBundle> {
    const bundle = new AssetBundle();
    const specs = BUNDLES[name];
    let completed = 0;
    try {
      for (const spec of specs) {
        signal.throwIfAborted();
        let failed = false;
        try {
          const lease = await acquireTexture(spec.url);
          bundle.releases.push(lease.release);
          signal.throwIfAborted();
          bundle.textures.set(spec.id, lease.texture);
        } catch (error) {
          signal.throwIfAborted();
          if (spec.required) throw error;
          failed = true;
          console.warn('Optional asset unavailable:', spec.id, error);
        }
        onProgress({ completed: ++completed, total: specs.length, id: spec.id, failed });
      }
      signal.throwIfAborted();
      return bundle;
    } catch (error) {
      await bundle.dispose();
      throw error;
    }
  }
}
