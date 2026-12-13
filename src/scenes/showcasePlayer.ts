import type { DisplayFrame } from '../services/fixtures.ts';
import { OPENING_FRAME,type ShowcaseChapter } from '../services/showcase.ts';
import { createShowcaseApi,type ShowcaseSource } from '../services/showcaseApi.ts';
import { makeStrip,sampleStrip,type StripPlan,type StripSample } from '../reels/stripMotion.ts';
import { durationForCells,motionProgress } from '../reels/motionProfile.ts';
import { MOVING_POSE,REST_POSE,SETTLE_MS,settlePose,type SymbolPose } from '../reels/symbolPose.ts';

export type ColumnPresentation=Readonly<{sample:StripSample;pose:SymbolPose;done:boolean}>;
export type ChapterPlan=Readonly<{chapter:ShowcaseChapter;strips:readonly StripPlan[];durations:readonly number[];totalMs:number}>;

export function planChapter(start:DisplayFrame,chapter:ShowcaseChapter):ChapterPlan {
 const strips=start.map((column,i)=>makeStrip(column,chapter.interlude[i]!,chapter.frame[i]!));
 const durations=strips.map(strip=>durationForCells(strip.steps));
 return {chapter,strips,durations,totalMs:Math.max(...durations)+SETTLE_MS};
}

export function columnAt(plan:ChapterPlan,column:number,elapsedMs:number):ColumnPresentation {
 const strip=plan.strips[column],duration=plan.durations[column];
 if(!Number.isInteger(column)||!strip||duration===undefined||!Number.isFinite(elapsedMs))throw new Error('Invalid showcase sample');
 const sample=sampleStrip(strip,motionProgress(elapsedMs,duration));
 const pose=elapsedMs>=duration?settlePose(elapsedMs-duration):MOVING_POSE;
 return {sample,pose,done:sample.complete&&pose===REST_POSE};
}

export class ShowcasePlayer {
 private index=0;
 private displayed:DisplayFrame=OPENING_FRAME;
 private active:ChapterPlan|null=null;
 private pending=false;
 private readonly source:ShowcaseSource;
 constructor(source:ShowcaseSource=createShowcaseApi()){this.source=source;}
 get frame():DisplayFrame{return this.displayed;}
 async begin(signal:AbortSignal):Promise<ChapterPlan> {
  if(this.active||this.pending)throw new Error('A chapter is already active');
  this.pending=true;
  try{
   const chapter=await this.source.getChapter(this.index,signal);
   signal.throwIfAborted();
   const plan=planChapter(this.displayed,chapter);
   this.active=plan;return plan;
  }finally{this.pending=false;}
 }
 complete(plan:ChapterPlan):boolean {
  if(this.active!==plan)return false;
  this.displayed=plan.chapter.frame;this.index++;this.active=null;return true;
 }
 cancel(plan:ChapterPlan):boolean {
  if(this.active!==plan)return false;
  this.active=null;return true;
 }
}
