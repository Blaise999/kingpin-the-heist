import './style.css';
import { createRenderer } from './core/renderer';
import { VaultScene } from './scenes/VaultScene';
import { bindControls } from './ui/controls';
async function boot() {
  const host = document.querySelector<HTMLElement>('#viewport');
  if (!host) throw new Error('Missing viewport');
  const app = await createRenderer(host);
  bindControls(new VaultScene(app));
}
void boot().catch((error: unknown) => {
  console.error(error);
  const status = document.querySelector('#status');
  if (status) status.textContent = 'RENDERER UNAVAILABLE';
});
