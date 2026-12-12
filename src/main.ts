import './style.css';
import { Engine } from './core/Engine';
import { VaultScene } from './scenes/VaultScene';
import { bindControls } from './ui/controls';

let engine: Engine | null = null;
let unbind: (() => void) | null = null;
let generation = 0;

function teardown(): void {
  generation++;
  unbind?.();
  unbind = null;
  const current = engine;
  engine = null;
  current?.dispose();
}

async function boot(): Promise<void> {
  const ticket = ++generation;
  const host = document.querySelector<HTMLElement>('#viewport');
  if (!host) throw new Error('Missing viewport');
  const next = await Engine.create(host);
  if (ticket !== generation) {
    next.dispose();
    return;
  }
  engine = next;
  try {
    const scene = new VaultScene(next.app.ticker);
    next.scenes.mount(scene);
    unbind = bindControls(scene);
    next.start();
  } catch (error) {
    teardown();
    throw error;
  }
}

function report(error: unknown): void {
  console.error(error);
  const status = document.querySelector('#status');
  if (status) status.textContent = 'RENDERER UNAVAILABLE';
}

// Persist through bfcache navigation; dispose only on genuine unload or hot replacement.
const onPageHide = (event: PageTransitionEvent) => { if (!event.persisted) teardown(); };
window.addEventListener('pagehide', onPageHide);
if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    window.removeEventListener('pagehide', onPageHide);
    teardown();
  });
}
void boot().catch(report);
