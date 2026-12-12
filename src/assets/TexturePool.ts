import { Assets, type Texture } from 'pixi.js';

type Entry = { texture: Texture; refs: number };
type Lease = { texture: Texture; release(): Promise<void> };
type PoolState = { entries: Map<string, Entry>; queues: Map<string, Promise<void>> };

// Shared across hot replacements; all operations for a URL are serialized.
const key = Symbol.for('kingpin.texture-pool.v1');
const global = globalThis as typeof globalThis & { [key]?: PoolState };
const state = global[key] ??= { entries: new Map(), queues: new Map() };

function serial<T>(url: string, work: () => Promise<T>): Promise<T> {
  const previous = state.queues.get(url) ?? Promise.resolve();
  const result = previous.then(work);
  const settled = result.then(() => {}, () => {});
  state.queues.set(url, settled);
  void settled.then(() => {
    if (state.queues.get(url) === settled) state.queues.delete(url);
  });
  return result;
}

export function acquireTexture(url: string): Promise<Lease> {
  return serial(url, async () => {
    let entry = state.entries.get(url);
    if (!entry) {
      const texture = await Assets.load<Texture>(url);
      entry = { texture, refs: 0 };
      state.entries.set(url, entry);
    }
    entry.refs++;
    let released = false;
    return {
      texture: entry.texture,
      release() {
        if (released) return Promise.resolve();
        released = true;
        return serial(url, async () => {
          const current = state.entries.get(url);
          if (!current || --current.refs > 0) return;
          state.entries.delete(url);
          await Assets.unload(url);
        });
      },
    };
  });
}
