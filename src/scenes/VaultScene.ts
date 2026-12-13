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
 private finishImmediately:(()=>void)|null=null;

 constructor(private readonly ticker:Ticker,emblem?:Texture,private readonly reducedMotion:()=>boolean=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  this.grid=new ReelGrid(emblem);
  this.grid.position.set((VIEW.width-this.grid.gridWidth)/2,(VIEW.height-this.grid.gridHeight)/2);
  this.root.addChild(this.grid);this.grid.setFrame(this.player.frame);
 }

 async preview():Promise<void>{
  if(this.disposed||this.cancelPreview)return;
  const plan=this.player.begin();
  try{
   if(this.reducedMotion()){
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
    this.ticker.remove(tick);this.cancelPreview=null;this.finishImmediately=null;
   };
   const cancel=()=>{
    stop();this.player.cancel(plan);resolve();
   };
   const complete=()=>{
    try{this.grid.setFrame(plan.chapter.frame);this.player.complete(plan);stop();resolve();}
    catch(error){stop();reject(error);}
   };
   const tick=()=>{
    try{
     const elapsed=performance.now()-start;
     if(elapsed>=plan.totalMs||this.reducedMotion()){complete();return;}
     for(let i=0;i<plan.strips.length;i++){
      const {sample,pose}=columnAt(plan,i,elapsed);
      this.grid.showColumn(i,sample,pose);
     }
    }catch(error){stop();reject(error);}
   };
   this.cancelPreview=cancel;this.finishImmediately=complete;
   this.ticker.add(tick);
  });
 }

 finishWithoutMotion():void{if(!this.disposed)this.finishImmediately?.();}

 dispose():void{
  if(this.disposed)return;this.disposed=true;
  this.cancelPreview?.();this.root.destroy({children:true});
 }
}
