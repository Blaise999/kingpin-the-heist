import { Container, type Ticker, type Texture } from 'pixi.js';
import { VIEW } from '../core/config';
import type { Scene } from '../core/SceneManager';
import { ReelGrid } from '../reels/ReelGrid';
import { makeStrip,sampleStrip } from '../reels/stripMotion';
import { durationForCells, motionProgress } from '../reels/motionProfile';
import { MOVING_POSE, settlePose } from '../reels/symbolPose';
import { COLS,previewFrame,type DisplayFrame } from '../services/fixtures';

export class VaultScene implements Scene {
  readonly root=new Container();
  private readonly grid:ReelGrid;
  private running=false;
  private disposed=false;
  private sequence=0;
  private displayed:DisplayFrame=previewFrame(0);
  private finishPreview:(()=>void)|null=null;
  constructor(private readonly ticker:Ticker,emblem?:Texture){
    this.grid=new ReelGrid(emblem);
    this.grid.position.set((VIEW.width-this.grid.gridWidth)/2,(VIEW.height-this.grid.gridHeight)/2);
    this.root.addChild(this.grid);this.grid.setFrame(this.displayed);
  }
  async preview():Promise<void>{
    if(this.disposed||this.running)return;
    this.running=true;
    const target=++this.sequence;
    const finalFrame=previewFrame(target);
    try{
      if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){
        this.grid.setFrame(finalFrame);this.displayed=finalFrame;return;
      }
      const bridgeA=previewFrame(target+2),bridgeB=previewFrame(target+4);
      const plans=Array.from({length:COLS},(_,col)=>makeStrip(this.displayed[col]!,[...bridgeA[col]!,...bridgeB[col]!].slice(0,2+col),finalFrame[col]!));
      const durations=plans.map(plan=>durationForCells(plan.steps));
      const completed=new Set<number>();
      await new Promise<void>((resolve,reject)=>{
        const start=performance.now();
        const finish=()=>{this.ticker.remove(tick);this.finishPreview=null;resolve();};
        const tick=()=>{
          try{
            const elapsed=performance.now()-start;
            plans.forEach((plan,col)=>{
              if(completed.has(col))return;
              const duration=durations[col]!;
              const sample=sampleStrip(plan,motionProgress(elapsed,duration));
              const pose=elapsed>=duration?settlePose(elapsed-duration):MOVING_POSE;
              this.grid.showColumn(col,sample,pose);
              if(sample.complete&&pose.phase==='stationary')completed.add(col);
            });
            if(completed.size===COLS){this.displayed=finalFrame;finish();}
          }catch(error){this.ticker.remove(tick);this.finishPreview=null;reject(error);}
        };
        this.finishPreview=finish;this.ticker.add(tick);
      });
    }finally{this.running=false;}
  }
  dispose():void{
    if(this.disposed)return;this.disposed=true;
    this.finishPreview?.();this.root.destroy({children:true});
  }
}
