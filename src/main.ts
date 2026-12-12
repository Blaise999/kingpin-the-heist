import './style.css';
import { ViewportController } from './core/ViewportController';
import { Engine } from './core/Engine';
import { VaultScene } from './scenes/VaultScene';
import { bindControls } from './ui/controls';
import { LoadingView } from './ui/loading';
import { AssetBundle } from './assets/AssetLoader';

let engine: Engine | null = null;
let viewport: ViewportController | null = null;
let bundle: AssetBundle | null = null;
let unbind: (() => void) | null = null;
let controller: AbortController | null = null;
let generation = 0;

function teardown(): void {
  generation++;
  controller?.abort();
  controller = null;
  unbind?.();
  unbind = null;
  viewport?.dispose();
  viewport = null;
  const current = engine;
  const assets = bundle;
  engine = null;
  bundle = null;
  try { current?.dispose(); }
  finally { if (assets) void assets.dispose(); }
}

const loading = new LoadingView(() => { void boot(); });

async function boot(): Promise<void> {
  teardown();
  const ticket = ++generation;
  const abort = new AbortController();
  controller = abort;
  const active = () => ticket === generation && !abort.signal.aborted;
  loading.start();
  try {
    const host = document.querySelector<HTMLElement>('#viewport');
    if (!host) throw new Error('Missing viewport');
    const next = await Engine.create(host);
    if (!active()) { next.dispose(); return; }
    engine = next;
    loading.update(15, 'Loading visual assets…');
    const assets = await AssetBundle.load('vault', abort.signal, ({completed,total,failed}) => {
      if (active()) loading.update(15 + 75 * completed / total, failed ? 'Using fallback graphics…' : 'Preparing visual assets…');
    });
    if (!active()) { await assets.dispose(); return; }
    bundle = assets;
    const scene = new VaultScene(next.app.ticker, assets.get('emblem'));
    next.scenes.mount(scene);
    unbind = bindControls(scene);
    viewport = new ViewportController(host, next.app);
    viewport.start();
    loading.ready();
  } catch (error) {
    if (!active()) return;
    console.error(error);
    teardown();
    const status = document.querySelector('#status');
    if (status) status.textContent = 'RENDERER UNAVAILABLE';
    loading.fail();
  }
}
const onPageHide = (event: PageTransitionEvent) => { if (!event.persisted) teardown(); };
window.addEventListener('pagehide', onPageHide);
if (import.meta.hot) import.meta.hot.dispose(() => {
  window.removeEventListener('pagehide', onPageHide);
  loading.dispose();
  teardown();
});
void boot();
