import { Application } from 'pixi.js';
export async function createRenderer(host: HTMLElement): Promise<Application> {
  const app = new Application();
  await app.init({width:1000,height:760,background:0x110e10,antialias:true,autoDensity:true,resolution:Math.min(window.devicePixelRatio || 1,2),preference:'webgl'});
  app.canvas.setAttribute('aria-hidden','true');
  host.appendChild(app.canvas);
  return app;
}
