import type { DisplayFrame } from '../services/fixtures';
import { chapterAt,OPENING_FRAME,type ShowcaseChapter } from '../services/showcase';
import type { StripPlan,StripSample } from '../reels/stripMotion';
import { makeStrip,sampleStrip } from '../reels/stripMotion';
import { durationForCells,motionProgress } from '../reels/motionProfile';
import { MOVING_POSE,REST_POSE,SETTLE_MS,settlePose,type SymbolPose } from '../reels/symbolPose';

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

// Cursor commits only after presentation completes; cancellation never skips a chapter.
export class ShowcasePlayer {
 private index=0;
 private displayed:DisplayFrame=OPENING_FRAME;
 private active:ChapterPlan|null=null;
 get frame():DisplayFrame{return this.displayed;}
 begin():ChapterPlan {
  if(this.active)throw new Error('A chapter is already active');
  const plan=planChapter(this.displayed,chapterAt(this.index));
  this.active=plan;return plan;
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
