import test from 'node:test';
import assert from 'node:assert/strict';
import { AppState, INITIAL, transition } from '../src/core/AppState.ts';

const boot = () => { const s = new AppState(); s.dispatch({type:'boot'}); return s; };
const loading = () => { const s = boot(); s.dispatch({type:'renderer-ready',attempt:1}); return s; };
const ready = () => { const s = loading(); s.dispatch({type:'ready',attempt:1}); return s; };

test('initialization follows ordered phases', () => {
  const s = boot();
  assert.equal(s.snapshot.phase,'initializing');
  assert.equal(s.dispatch({type:'ready',attempt:1}),false);
  assert.equal(s.dispatch({type:'boot'}),false);
  assert.equal(s.dispatch({type:'renderer-ready',attempt:1}),true);
  assert.equal(s.dispatch({type:'ready',attempt:1}),true);
  assert.equal(s.snapshot.progress,100);
});
test('preview is exclusive and repeatable', () => {
  const s = ready();
  for(let i=0;i<3;i++){
    assert.equal(s.dispatch({type:'preview',attempt:1}),true);
    assert.equal(s.dispatch({type:'preview',attempt:1}),false);
    assert.equal(s.dispatch({type:'preview-done',attempt:1}),true);
  }
  assert.equal(s.snapshot.phase,'ready');
});
test('retry rejects stale events', () => {
  const s = loading();
  s.dispatch({type:'fail',attempt:1,detail:'failed'});
  assert.equal(s.dispatch({type:'boot'}),true);
  assert.equal(s.snapshot.attempt,2);
  for(const event of [{type:'renderer-ready',attempt:1},{type:'fail',attempt:1,detail:'stale'},{type:'preview-done',attempt:1}]){
    assert.equal(s.dispatch(event),false);
  }
  assert.equal(s.snapshot.phase,'initializing');
});
test('progress is monotonic, finite and capped before ready', () => {
  const s = loading();
  s.dispatch({type:'progress',attempt:1,percent:80,detail:'loading'});
  s.dispatch({type:'progress',attempt:1,percent:20,detail:'late'});
  assert.equal(s.snapshot.progress,80);
  assert.equal(s.dispatch({type:'progress',attempt:1,percent:NaN,detail:'bad'}),false);
  s.dispatch({type:'progress',attempt:1,percent:150,detail:'loaded'});
  assert.equal(s.snapshot.progress,95);
});
test('disposal is terminal even while previewing', () => {
  const s = ready();
  s.dispatch({type:'preview',attempt:1});
  s.dispatch({type:'dispose'});
  assert.equal(s.dispatch({type:'preview-done',attempt:1}),false);
  assert.equal(s.dispatch({type:'boot'}),false);
  assert.equal(s.dispatch({type:'dispose'}),false);
  assert.equal(s.snapshot.phase,'disposed');
});
test('subscribers receive snapshots and can unsubscribe', () => {
  const s = new AppState();const phases=[];
  const off=s.subscribe(v=>phases.push(v.phase));
  s.dispatch({type:'boot'});off();
  s.dispatch({type:'renderer-ready',attempt:1});
  assert.deepEqual(phases,['idle','initializing']);
  assert.ok(Object.isFrozen(s.snapshot));
});
test('invalid events preserve state identity', () => {
  assert.equal(transition(INITIAL,{type:'preview',attempt:0}),INITIAL);
});
test('preview errors allow fresh retry', () => {
  const s=ready();s.dispatch({type:'preview',attempt:1});
  assert.equal(s.dispatch({type:'fail',attempt:1,detail:'error'}),true);
  assert.equal(s.dispatch({type:'preview-done',attempt:1}),false);
  assert.equal(s.dispatch({type:'boot'}),true);
  assert.equal(s.snapshot.attempt,2);
});
