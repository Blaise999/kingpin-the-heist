import { Container,type Ticker,type Texture } from 'pixi.js';
import { VIEW } from '../core/config';
import type { Scene } from '../core/SceneManager';
import { ReelGrid } from '../reels/ReelGrid';
import { ShowcasePlayer,columnAt,type ChapterPlan } from './showcasePlayer';

export class VaultScene implements Scene {
 readonly root=new Container();
 private readonly grid:ReelGrid;
 private readonly player=new ShowcasePlayer();
 private disposed=false;
 private cancelPreview:(()=>void)|null=null;

 constructor(private readonly ticker:Ticker,emblem?:Texture){
  this.grid=new ReelGrid(emblem);
  this.grid.position.set((VIEW.width-this.grid.gridWidth)/2,(VIEW.height-this.grid.gridHeight)/2);
  this.root.addChild(this.grid);this.grid.setFrame(this.player.frame);
 }

 async preview():Promise<void>{
  if(this.disposed||this.cancelPreview)return;
  const plan=this.player.begin();
  try{
   if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    this.grid.setFrame(plan.chapter.frame);this.player.complete(plan);return;
   }
   await this.present(plan);
  }catch(error){
   this.player.cancel(plan);
   if(!this.disposed)this.grid.setFrame(this.player.frame);
   throw error;
  }
 }

 private present(plan:ChapterPlan):Promise<void>{
  return new Promise<void>((resolve,reject)=>{
   const start=performance.now();
   const stop=()=>{
    this.ticker.remove(tick);this.cancelPreview=null;
   };
   const cancel=()=>{
    stop();this.player.cancel(plan);resolve();
   };
   const tick=()=>{
    try{
     const elapsed=performance.now()-start;
     if(elapsed>=plan.totalMs){
      this.grid.setFrame(plan.chapter.frame);
      this.player.complete(plan);stop();resolve();return;
     }
     for(let i=0;i<plan.strips.length;i++){
      const {sample,pose}=columnAt(plan,i,elapsed);
      this.grid.showColumn(i,sample,pose);
     }
    }catch(error){stop();reject(error);}
   };
   this.cancelPreview=cancel;
   this.ticker.add(tick);
  });
 }

 dispose():void{
  if(this.disposed)return;this.disposed=true;
  this.cancelPreview?.();this.root.destroy({children:true});
 }
}
