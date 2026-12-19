import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const css=read('src/design/landscape.css');
test('landscape overrides load last and are scoped to short landscape',()=>{
 const main=read('src/main.ts');
 assert.ok(main.indexOf("import './design/landscape.css';")>main.indexOf("import './design/portrait.css';"));
 assert.match(css,/@media\(orientation:landscape\) and \(max-height:540px\)/);
 assert.doesNotMatch(css,/@import|url\s*\(|position\s*:\s*(fixed|sticky)/);
});
test('canvas and native controls occupy separate grid areas',()=>{
 assert.match(css,/grid-template-areas:"header header" "screen deck" "screen utilities" "screen notice"/);
 assert.match(css,/\.viewport-wrap\{grid-area:screen/);
 assert.match(css,/\.controls\{grid-area:deck/);
 assert.match(css,/#preview\{width:100%;min-height:48px/);
 assert.match(read('src/style.css'),/#viewport\{[^}]*aspect-ratio:1000\/760/);
});
test('safe areas apply in page and fullscreen',()=>{
 for(const side of ['top','bottom','left','right'])assert.equal(css.split('env(safe-area-inset-'+side+',0px)').length-1,2);
});
test('narrow landscape falls back to a single column',()=>{
 assert.match(css,/\(max-width:520px\)/);
 assert.match(css,/grid-template-areas:"header" "screen" "deck" "utilities" "notice"/);
});
test('loading and fullscreen allow vertical scrolling',()=>{
 assert.match(css,/\.loader\{[^}]*overflow:auto/);
 assert.match(css,/\.loader-inner\{[^}]*margin:auto 0/);
 assert.match(css,/#presentation:fullscreen\{[^}]*overflow:auto/);
});
test('rotation reuses existing viewport resize lifecycle',()=>{
 const view=read('src/core/ViewportController.ts');
 assert.match(view,/new ResizeObserver\(this.schedule\)/);
 assert.match(view,/window.addEventListener\('resize', this.schedule/);
 assert.match(view,/visualViewport\?\.addEventListener\('resize', this.schedule/);
 assert.match(view,/removeEventListener\('resize', this.schedule/);
});
