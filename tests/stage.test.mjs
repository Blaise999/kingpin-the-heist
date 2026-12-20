import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {AppState} from '../src/core/AppState.ts';
import {bindStage} from '../src/ui/stage.ts';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('stage lighting reflects actual lifecycle and releases subscription',()=>{
 const state=new AppState(),stage={dataset:{}};
 const unbind=bindStage(state,stage);
 const check=phase=>assert.equal(stage.dataset.stagePhase,phase);
 check('idle');
 state.dispatch({type:'boot'});check('initializing');
 state.dispatch({type:'renderer-ready',attempt:1});check('loading');
 state.dispatch({type:'ready',attempt:1});check('ready');
 state.dispatch({type:'preview',attempt:1});check('previewing');
 state.dispatch({type:'preview-done',attempt:1});check('ready');
 state.dispatch({type:'fail',attempt:1,detail:'Unavailable'});check('failed');
 state.dispatch({type:'boot'});check('initializing');
 unbind();assert.equal(stage.dataset.stagePhase,undefined);
 state.dispatch({type:'dispose'});assert.equal(stage.dataset.stagePhase,undefined);
});
test('missing decorative stage is harmless',()=>{
 const state=new AppState();assert.doesNotThrow(()=>bindStage(state,null)());
});
test('shared lighting is local, static and does not change grid or touch layout',()=>{
 const css=read('src/design/stage.css');
 assert.match(css,/\.experience\[data-stage-phase="ready"\]/);
 assert.match(css,/\.experience\[data-stage-phase="previewing"\]/);
 assert.match(css,/\.machine\{[^}]*var\(--kp-stage-light\)/);
 assert.match(css,/\.character-study\{[^}]*var\(--kp-stage-light\)/);
 assert.doesNotMatch(css,/@import|url\s*\(|\b(?:animation|transition|filter|backdrop-filter|position|grid-template-areas|display)\s*:/);
 assert.match(css,/@media\(forced-colors:active\)/);
});
test('stage is wired into startup and disposal after responsive styles',()=>{
 const main=read('src/main.ts');
 assert.ok(main.indexOf("import './design/stage.css';")>main.indexOf("import './design/settings.css';"));
 assert.match(main,/bindStage\(state, document.querySelector<HTMLElement>\('\.experience'\)\)/);
 assert.match(main,/unbindStage\(\);/);
});
