import test from 'node:test';
import assert from 'node:assert/strict';
import { PROFILE,durationForCells,motionProgress } from '../src/reels/motionProfile.ts';
import { makeStrip,sampleStrip } from '../src/reels/stripMotion.ts';

const T=durationForCells(8);
const f=t=>motionProgress(t*T,T);
const close=(a,b,eps=1e-7)=>assert.ok(Math.abs(a-b)<=eps,`${a} != ${b}`);
const slope=t=>(f(t+1e-5)-f(t-1e-5))/(2e-5);

test('exact endpoints and clamped elapsed time',()=>{
 assert.equal(f(0),0);assert.equal(f(1),1);assert.equal(f(-.5),0);assert.equal(f(2),1);
});
test('position remains monotone and bounded throughout travel',()=>{
 let last=0;for(let i=0;i<=10000;i++){const p=f(i/10000);assert.ok(p>=last-1e-12&&p>=0&&p<=1);last=p;}
});
test('speed starts and finishes at zero',()=>{assert.ok(slope(0)<1e-6);assert.ok(slope(1)<1e-6);});
test('speed increases during acceleration',()=>{assert.ok(slope(.04)<slope(.10)&&slope(.10)<slope(.18));});
test('constant cruise velocity',()=>{close(slope(.3),slope(.5));close(slope(.5),slope(.65));});
test('speed decreases during deceleration',()=>{assert.ok(slope(.75)>slope(.85)&&slope(.85)>slope(.95));});
test('no speed discontinuity at phase boundaries',()=>{
 for(const t of [PROFILE.acceleration,1-PROFILE.deceleration]) close(slope(t-.0001),slope(t+.0001),1e-5);
});
test('each additional cell adds the same travel time',()=>{
 const area=1-(PROFILE.acceleration+PROFILE.deceleration)/2;
 for(let cells=6;cells<10;cells++)close(durationForCells(cells+1)-durationForCells(cells),PROFILE.cruiseMsPerCell/area);
});
test('elapsed-time sampling is independent of update frequency',()=>{
 const target=T*.63;
 const dense=Array.from({length:61},(_,i)=>motionProgress(target*i/60,T));
 close(dense.at(-1),motionProgress(target,T),1e-12);
 assert.equal(motionProgress(target,T),motionProgress(target,T));
});
test('invalid timing and travel distances reject',()=>{
 for(const v of [0,-1,1.5,Infinity,NaN])assert.throws(()=>durationForCells(v));
 for(const v of [0,-1,Infinity,NaN])assert.throws(()=>motionProgress(1,v));
 assert.throws(()=>motionProgress(NaN,T));
});
test('eased sample reaches authored destination without overshoot',()=>{
 const end=['VAULT','SEAL','MASK','CASE'];
 const p=makeStrip(['GOLD','KEY','GEM','ACE'],['WATCH','CROWN'],end);
 const d=durationForCells(p.steps);
 for(let i=0;i<=1000;i++){
   const sample=sampleStrip(p,motionProgress(d*i/1000,d));
   assert.ok(sample.fraction>=0&&sample.fraction<1);
   assert.equal(sample.symbols.length,sample.complete?4:5);
 }
 assert.deepEqual(sampleStrip(p,motionProgress(d,d)).symbols,end);
 assert.equal(sampleStrip(p,motionProgress(d,d)).fraction,0);
});
test('near-end floating point does not return an incomplete short window',()=>{
 const p=makeStrip(['GOLD','KEY','GEM','ACE'],['WATCH','CROWN'],['VAULT','SEAL','MASK','CASE']);
 for(const progress of [1-Number.EPSILON,1-Number.EPSILON/2,1]){
  const s=sampleStrip(p,progress);assert.equal(s.symbols.length,s.complete?4:5);
 }
});
