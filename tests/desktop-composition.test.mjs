import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const css=read('src/design/composition.css');
const shell=read('src/style.css');
const html=read('index.html');
const main=read('src/main.ts');

test('desktop composition is isolated, local and applied after the hardware styles',()=>{
 assert.ok(main.indexOf("import './design/composition.css';")>main.indexOf("import './design/hardware.css';"));
 assert.match(css,/@media\(min-width:1050px\) and \(min-height:550px\)/);
 assert.match(css,/@media\(min-width:1280px\) and \(min-height:700px\)/);
 assert.doesNotMatch(css,/@import|\burl\s*\(|\b(?:animation|filter|backdrop-filter)\s*:/i);
});
test('both desktop grids keep portraits in distinct cells outside the machine',()=>{
 assert.match(css,/grid-template-areas:"title title machine" "mastermind architect machine"/);
 assert.match(css,/grid-template-areas:"\. title \." "mastermind machine architect"/);
 assert.match(shell,/\.mastermind\{grid-area:mastermind/);
 assert.match(shell,/\.architect\{grid-area:architect/);
 assert.doesNotMatch(css,/position\s*:\s*(?:absolute|fixed)|z-index\s*:|overflow\s*:\s*hidden/);
});
test('the wide stage has a height-aware width with the original texture-budget cap',()=>{
 assert.match(css,/--kp-stage-width:clamp\(480px,calc\(\(100svh - 320px\)\*1\.31579\),760px\)/);
 assert.match(css,/grid-template-columns:minmax\(0,240px\) minmax\(0,var\(--kp-stage-width\)\) minmax\(0,240px\)/);
 assert.match(css,/\.machine\{width:100%;max-width:760px/);
 assert.match(shell,/#presentation:fullscreen .viewport-wrap\{max-width:min\(920px,/);
 assert.match(shell,/#viewport\{[^}]*aspect-ratio:1000\/760/);
});
test('wordmark stays unique and control/portrait reading order is preserved',()=>{
 assert.equal((html.match(/<h1\b/g)||[]).length,1);
 assert.equal((html.match(/class="brand-wordmark"/g)||[]).length,1);
 assert.ok(html.indexOf('class="brand-lockup"')<html.indexOf('id="presentation"'));
 assert.ok(html.indexOf('id="preview"')<html.indexOf('class="character-study mastermind"'));
 assert.ok(html.indexOf('id="settings"')<html.indexOf('class="character-study architect"'));
 assert.equal((html.match(/<figure class="character-study /g)||[]).length,2);
 assert.match(html,/<details id="settings" class="settings"><summary>Settings &amp; information<\/summary>/);
});
test('mobile and short landscape keep their existing reading flow; forced colors remove the portrait shading',()=>{
 assert.match(shell,/grid-template-areas:"title title" "machine machine" "mastermind architect"/);
 assert.match(shell,/grid-template-areas:"title machine"/);
 assert.match(shell,/@media\(orientation:landscape\) and \(max-height:540px\)\{\.character-study\{display:none\}\}/);
 assert.match(css,/@media\(forced-colors:active\)\{\s*\.character-study\{background:none;border-color:CanvasText\}/);
 assert.match(css,/\.character-study figcaption\{color:CanvasText\}/);
});
