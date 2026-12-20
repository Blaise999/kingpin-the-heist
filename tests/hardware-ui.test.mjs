import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {AppState} from '../src/core/AppState.ts';
import {bindControls} from '../src/ui/controls.ts';
import {PALETTE,contrastRatio} from '../src/design/palette.ts';

const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const css=read('src/design/hardware.css');
const html=read('index.html');

test('local procedural interface artwork is imported after the shell stylesheet',()=>{
 const main=read('src/main.ts');
 assert.ok(main.indexOf("import './style.css';")>=0);
 assert.ok(main.indexOf("import './design/hardware.css';")>main.indexOf("import './style.css';"));
 assert.ok(Buffer.byteLength(css)<10000);
 assert.doesNotMatch(css,/\burl\s*\(|@import|\b(?:animation|filter|backdrop-filter)\s*:/i);
});
test('bezel reserves layout space, loader aligns with viewport, compact variations preserve it',()=>{
 assert.match(css, /\.viewport-wrap\{[^}]*padding:var\(--kp-bezel-width\)/);
 assert.match(css, /\.loader\{inset:var\(--kp-bezel-width\)\}/);
 assert.match(css, /@media\(max-width:600px\)\{\s*\.machine\{--kp-bezel-width:4px/);
 assert.match(css, /@media\(orientation:landscape\) and \(max-height:540px\)\{\s*\.machine\{--kp-bezel-width:3px/);
 assert.match(read('src/style.css'), /#viewport\{[^}]*aspect-ratio:1000\/760/);
 assert.match(css, /@media\(forced-colors:active\)/);
 assert.doesNotMatch(css,/pointer-events\s*:\s*none|position\s*:\s*(?:absolute|fixed)/);
});
test('native preview and status semantics remain and visual state is supplementary',()=>{
 assert.match(html,/<button id="preview" disabled>Preview reels<\/button>/);
 assert.match(html,/<p id="status" role="status" data-phase="idle">INITIALIZING<\/p>/);
 assert.match(html,/<progress id="asset-progress" max="100" value="0" aria-label="Asset loading progress"><\/progress>/);
 assert.match(html,/<details id="settings" class="settings"><summary>Settings &amp; information<\/summary>/);
 for(const phase of ['ready','previewing','loading','failed','disposed'])assert.ok(css.includes('#status[data-phase="'+phase+'"]::before'));
 assert.match(read('src/style.css'),/button:focus-visible\{outline:2px solid var\(--kp-focus\)/);
});
test('preview disabled state and status indicator follow the real lifecycle, including retry and disposal',()=>{
 const original=Object.getOwnPropertyDescriptor(globalThis,'document');
 const button=new EventTarget();
 button.disabled=false;
 const status={dataset:{},textContent:''};
 Object.defineProperty(globalThis,'document',{configurable:true,value:{querySelector:selector=>selector==='#preview'?button:selector==='#status'?status:null}});
 const app=new AppState();
 let clicks=0;
 let unbind;
 try{
  unbind=bindControls(app,()=>clicks++);
  const check=(phase,label,disabled)=>{
   assert.equal(status.dataset.phase,phase);assert.equal(status.textContent,label);assert.equal(button.disabled,disabled);
  };
  check('idle','INITIALIZING',true);
  app.dispatch({type:'boot'});check('initializing','INITIALIZING',true);
  app.dispatch({type:'renderer-ready',attempt:1});check('loading','LOADING',true);
  app.dispatch({type:'ready',attempt:1});check('ready','READY',false);
  button.dispatchEvent(new Event('click'));assert.equal(clicks,1);
  app.dispatch({type:'preview',attempt:1});check('previewing','PREVIEWING',true);
  button.dispatchEvent(new Event('click'));assert.equal(clicks,1);
  app.dispatch({type:'fail',attempt:1,detail:'Unavailable'});check('failed','UNAVAILABLE',true);
  app.dispatch({type:'boot'});check('initializing','INITIALIZING',true);
  app.dispatch({type:'renderer-ready',attempt:2});
  app.dispatch({type:'ready',attempt:2});check('ready','READY',false);
  app.dispatch({type:'dispose'});check('disposed','CLOSED',true);
  unbind();unbind=undefined;button.dispatchEvent(new Event('click'));assert.equal(clicks,1);
 }finally{
  unbind?.();
  if(original)Object.defineProperty(globalThis,'document',original);
  else delete globalThis.document;
 }
});
test('text remains legible on control surfaces using specified color stops',()=>{
 for(const color of [0xe2c694,0xd3b47b,0xb8965c,0xf0d9ad,0xc7a86f])assert.ok(contrastRatio(PALETTE.obsidian,color)>=4.5);
 assert.ok(contrastRatio(PALETTE.muted,0x3b302a)>=4.5);
 for(const color of [0x302428,PALETTE.raised,0x1c1619,0x35282a,0x191418])assert.ok(contrastRatio(PALETTE.ivory,color)>=4.5);
});
test('interface milestone preserves the locked package metadata',()=>{
 const pkg=JSON.parse(read('package.json')), lock=JSON.parse(read('package-lock.json'));
 assert.equal(pkg.version,lock.version);
 assert.equal(pkg.version,lock.packages[''].version);
 assert.deepEqual(pkg.dependencies,lock.packages[''].dependencies);
 assert.deepEqual(pkg.devDependencies,lock.packages[''].devDependencies);
});
