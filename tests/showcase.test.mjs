import test from 'node:test';
import assert from 'node:assert/strict';
import {SHOWCASE,OPENING_FRAME,chapterAt} from '../src/services/showcase.ts';
import {assertFrame} from '../src/services/fixtures.ts';

test('opening and all editorial frames are valid five-column displays',()=>{
 assert.doesNotThrow(()=>assertFrame(OPENING_FRAME));
 for(const c of SHOWCASE){assertFrame(c.frame);assertFrame(c.interlude);}
});
test('three unique named chapters with distinct destination frames',()=>{
 assert.equal(SHOWCASE.length,3);
 assert.equal(new Set(SHOWCASE.map(c=>c.id)).size,3);
 assert.equal(new Set(SHOWCASE.map(c=>JSON.stringify(c.frame))).size,3);
});
test('storyboard cycles in authored order',()=>{
 for(let i=0;i<12;i++)assert.equal(chapterAt(i),SHOWCASE[i%3]);
});
test('invalid chapter positions are rejected',()=>{
 for(const v of [-1,NaN,Infinity,1.5,Number.MAX_SAFE_INTEGER+1])assert.throws(()=>chapterAt(v));
});
test('chapter data and nested columns are frozen',()=>{
 assert.ok(Object.isFrozen(SHOWCASE));
 for(const c of SHOWCASE){
  assert.ok(Object.isFrozen(c));assert.ok(Object.isFrozen(c.frame));
  assert.ok(c.frame.every(Object.isFrozen));assert.ok(c.interlude.every(Object.isFrozen));
 }
});
test('storyboard consistently displays each decorative identity across chapters',()=>{
 assert.equal(new Set(SHOWCASE.flatMap(c=>c.frame.flat())).size,10);
});
