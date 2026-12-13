import test from 'node:test';
import assert from 'node:assert/strict';
import {createShowcaseApi,decodeChapter} from '../src/services/showcaseApi.ts';
import {chapterAt,OPENING_FRAME} from '../src/services/showcase.ts';
import {ShowcasePlayer,columnAt} from '../src/scenes/showcasePlayer.ts';
const signal=()=>new AbortController().signal;

test('local source returns authored content',async()=>{
 const api=createShowcaseApi();
 for(let i=0;i<6;i++)assert.deepEqual(await api.getChapter(i,signal()),chapterAt(i));
});
test('decoder copies and freezes nested frames',()=>{
 const raw=JSON.parse(JSON.stringify(chapterAt(0))), result=decodeChapter(raw);
 raw.frame[0][0]='ACE';
 assert.deepEqual(result,chapterAt(0));
 assert.ok(Object.isFrozen(result)&&Object.isFrozen(result.frame[0]));
});
test('invalid metadata or symbols are rejected',()=>{
 for(const value of [null,{}, {...chapterAt(0),id:'bad id'}, {...chapterAt(0),title:' '},{...chapterAt(0),frame:[]}])
 assert.throws(()=>decodeChapter(value));
});
test('invalid index rejects before transport',async()=>{
 let calls=0;const api=createShowcaseApi(async()=>{calls++;return chapterAt(0);});
 for(const n of [-1,NaN,1.5])await assert.rejects(api.getChapter(n,signal()));
 assert.equal(calls,0);
});
test('pre-aborted request never calls transport',async()=>{
 const c=new AbortController();c.abort();let calls=0;
 const api=createShowcaseApi(async()=>{calls++;return chapterAt(0);});
 await assert.rejects(api.getChapter(0,c.signal),{name:'AbortError'});assert.equal(calls,0);
});
test('aborted response cannot reach the player',async()=>{
 const c=new AbortController();let finish;
 const api=createShowcaseApi(()=>new Promise(resolve=>{finish=resolve;}));
 const pending=api.getChapter(0,c.signal);c.abort();finish(chapterAt(0));
 await assert.rejects(pending,{name:'AbortError'});
});
test('transport failure leaves cursor unchanged and allows retry',async()=>{
 let calls=0;const player=new ShowcasePlayer(createShowcaseApi(async(index)=>{
 if(++calls===1)throw Error('offline');return chapterAt(index);
 }));
 await assert.rejects(player.begin(signal()),/offline/);
 assert.deepEqual(player.frame,OPENING_FRAME);
 const plan=await player.begin(signal());assert.equal(plan.chapter.id,chapterAt(0).id);
 assert.equal(player.complete(plan),true);
 assert.equal((await player.begin(signal())).chapter.id,chapterAt(1).id);
});
test('pending and active requests are exclusive',async()=>{
 const player=new ShowcasePlayer();
 const pending=player.begin(signal());await assert.rejects(player.begin(signal()),/already active/);
 const plan=await pending;await assert.rejects(player.begin(signal()),/already active/);
 player.cancel(plan);
 assert.equal((await player.begin(signal())).chapter.id,chapterAt(0).id);
});
test('cancelled plan cannot commit or skip chapter',async()=>{
 const player=new ShowcasePlayer(),first=await player.begin(signal());
 assert.equal(player.cancel(first),true);assert.equal(player.complete(first),false);
 assert.deepEqual(player.frame,OPENING_FRAME);
 const again=await player.begin(signal());assert.equal(again.chapter.id,first.chapter.id);
 assert.equal(player.complete(again),true);assert.equal(player.complete(again),false);
});
test('all columns resolve to exact authored frame',async()=>{
 const player=new ShowcasePlayer(),plan=await player.begin(signal());
 for(let i=0;i<5;i++){
 const view=columnAt(plan,i,plan.totalMs);
 assert.equal(view.done,true);assert.deepEqual(view.sample.symbols,plan.chapter.frame[i]);
 }
});
