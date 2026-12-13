import { Container, type Ticker, type Texture } from 'pixi.js';
import { VIEW } from '../core/config';
import type { Scene } from '../core/SceneManager';
import { ReelGrid } from '../reels/ReelGrid';
import { COLS, previewFrame } from '../services/fixtures';

export class VaultScene implements Scene {
  readonly root = new Container();
  private readonly grid: ReelGrid;
  private running=false;
  private disposed=false;
  private sequence=0;
  private finishPreview: (()=>void)|null=null;

  constructor(private readonly ticker: Ticker, emblem?: Texture) {
    this.grid=new ReelGrid(emblem);
    this.grid.position.set((VIEW.width-this.grid.gridWidth)/2,(VIEW.height-this.grid.gridHeight)/2);
    this.root.addChild(this.grid);
    this.grid.setFrame(previewFrame(0));
  }

  async preview(): Promise<void> {
    if(this.disposed||this.running)return;
    this.running=true;
    const target=++this.sequence;
    const finalFrame=previewFrame(target);
    try {
      if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){
        this.grid.setFrame(finalFrame); return;
      }
      await new Promise<void>((resolve,reject)=>{
        const start=performance.now();
        const finish=()=>{
          this.ticker.remove(tick);this.finishPreview=null;resolve();
        };
        const tick=()=>{
          try {
            const elapsed=performance.now()-start;
            let finished=true;
            const frame=previewFrame(target+Math.floor(elapsed/95));
            for(let col=0;col<COLS;col++){
              const t=Math.min(elapsed/(600+col*130),1);
              if(t<1){
                finished=false;
                this.grid.setColumn(col,frame[col]!,Math.sin(t*Math.PI)*Math.sin(elapsed/34)*14);
              }else this.grid.setColumn(col,finalFrame[col]!);
            }
            if(finished)finish();
          }catch(error){
            this.ticker.remove(tick);this.finishPreview=null;reject(error);
          }
        };
        this.finishPreview=finish;
        this.ticker.add(tick);
      });
    }finally{this.running=false;}
  }

  dispose():void{
    if(this.disposed)return;
    this.disposed=true;
    this.finishPreview?.();
    this.root.destroy({children:true});
  }
}
