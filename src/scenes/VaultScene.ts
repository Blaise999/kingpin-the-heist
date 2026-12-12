import { Container, Graphics, type Ticker, type Texture } from 'pixi.js';
import { VIEW } from '../core/config';
import type { Scene } from '../core/SceneManager';
import { ReelView, CELL_W, CELL_H, GAP } from '../reels/ReelView';
import { COLS, ROWS, previewFrame } from '../services/fixtures';

export class VaultScene implements Scene {
  readonly root = new Container();
  private readonly reels: ReelView[] = [];
  private running = false;
  private disposed = false;
  private sequence = 0;
  private finishPreview: (() => void) | null = null;

  constructor(private readonly ticker: Ticker, emblem?: Texture) {
    const width = COLS * (CELL_W + GAP) - GAP;
    const height = ROWS * (CELL_H + GAP) - GAP;
    this.root.position.set((VIEW.width - width) / 2, (VIEW.height - height) / 2);
    this.root.addChild(new Graphics().roundRect(-14,-14,width+28,height+28,18).fill(0x181215).stroke({color:0xb8965c,width:2}));
    for (let col = 0; col < COLS; col++) {
      const reel = new ReelView(emblem);
      reel.x = col * (CELL_W + GAP);
      this.root.addChild(reel);
      this.reels.push(reel);
    }
    this.showFrame(0);
  }

  private showFrame(frame: number): void {
    const symbols = previewFrame(frame);
    this.reels.forEach((reel, col) => reel.setSymbols(symbols[col]!));
  }

  async preview(): Promise<void> {
    if (this.disposed || this.running) return;
    this.running = true;
    const target = ++this.sequence;
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        this.showFrame(target);
        return;
      }
      await new Promise<void>((resolve, reject) => {
        const start = performance.now();
        const finish = () => {
          this.ticker.remove(tick);
          this.finishPreview = null;
          resolve();
        };
        const tick = () => {
          try {
            const elapsed = performance.now() - start;
            let finished = true;
            const frame = previewFrame(target + Math.floor(elapsed / 95));
            const finalFrame = previewFrame(target);
            this.reels.forEach((reel, col) => {
              const t = Math.min(elapsed / (600 + col * 130), 1);
              if (t < 1) {
                finished = false;
                reel.setSymbols(frame[col]!);
                reel.setOffset(Math.sin(t * Math.PI) * Math.sin(elapsed / 34) * 14);
              } else {
                reel.setOffset(0);
                reel.setSymbols(finalFrame[col]!);
              }
            });
            if (finished) finish();
          } catch (error) {
            this.ticker.remove(tick);
            this.finishPreview = null;
            reject(error);
          }
        };
        this.finishPreview = finish;
        this.ticker.add(tick);
      });
    } finally {
      this.running = false;
    }
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.finishPreview?.();
    this.root.destroy({ children: true });
    this.reels.length = 0;
  }
}
