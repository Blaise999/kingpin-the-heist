import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const css=read('src/design/portrait.css');
const shell=read('src/style.css');
const html=read('index.html');
const main=read('src/main.ts');
test('portrait overrides load after desktop and hardware styles and stay mobile-specific',()=>{
 assert.ok(main.indexOf("import './design/portrait.css';")>main.indexOf("import './design/composition.css';"));
 assert.match(css,/@media\(orientation:portrait\) and \(max-width:767px\)/);
 assert.match(css,/@media\(orientation:portrait\) and \(max-width:360px\)/);
 assert.doesNotMatch(css,/@import|\burl\s*\(|\b(?:animation|filter|backdrop-filter)\s*:/i);
});
test('page and fullscreen respect all four safe areas with additional edge spacing',()=>{
 for(const side of ['top','bottom','left','right']){
  const use=css.match(new RegExp('env\\(safe-area-inset-'+side+',0px\\)', 'g'));
  assert.equal(use?.length,2,side);
 }
 assert.match(css,/min-height:100vh;\s*min-height:100svh;/);
 assert.match(html,/width=device-width, initial-scale=1, viewport-fit=cover/);
 assert.doesNotMatch(html,/user-scalable=no|maximum-scale=/i);
});
test('portrait prioritizes the vault, keeps the logical canvas ratio and never overlays the characters',()=>{
 assert.match(css,/grid-template-areas:"title title" "machine machine" "mastermind architect"/);
 assert.match(css,/\.experience\{[^}]*align-content:start/);
 assert.match(css,/\.machine\{[^}]*width:100%;[^}]*max-width:560px/);
 assert.match(shell,/#viewport\{[^}]*aspect-ratio:1000\/760/);
 assert.match(css,/\.machine\{--kp-bezel-width:3px;padding:6px\}/);
 assert.doesNotMatch(css,/position\s*:\s*(?:fixed|sticky|absolute)|\boverflow\s*:\s*hidden|pointer-events:\s*none/);
});
test('thumb-friendly primary action and full-width mobile utility access preserve native elements',()=>{
 assert.match(css,/#preview\{[^}]*width:100%;[^}]*min-height:56px/);
 assert.match(css,/\.utility-bar \.secondary,\.settings summary\{[^}]*min-height:48px/);
 assert.match(css,/\.setting-row\{min-height:48px/);
 assert.match(css,/\.utility-bar>button\[hidden\]\+\.settings,\.settings\[open\]\{grid-column:1\/-1\}/);
 assert.match(html,/<button id="preview" disabled>Preview reels<\/button>/);
 assert.match(html,/<details id="settings" class="settings"><summary>Settings &amp; information<\/summary>/);
});
test('loading and retry remain scrollable and keep tall content from centering offscreen',()=>{
 assert.match(css,/\.loader\{[^}]*display:flex;[^}]*justify-content:flex-start;[^}]*overflow:auto/);
 assert.match(css,/\.loader-inner\{flex:none;width:min\(100%,340px\);margin:auto 0/);
 assert.match(css,/#retry\{min-height:48px;width:min\(100%,260px\)/);
 assert.match(shell,/\.loader\[hidden\],button\[hidden\]\{display:none!important\}/);
 assert.match(html,/<button id="retry" hidden>Retry initialization<\/button>/);
});
test('fullscreen scrolls instead of shrinking the reel canvas or hiding expanded settings',()=>{
 assert.match(css,/#presentation:fullscreen\{[^}]*justify-content:flex-start;[^}]*overflow:auto/);
 assert.match(css,/#presentation:fullscreen>\*\{flex:0 0 auto\}/);
 assert.match(css,/#presentation:fullscreen \.viewport-wrap\{max-width:min\(100%,920px\)\}/);
 assert.match(css,/footer\{flex-wrap:wrap/);
 assert.match(css,/@media\(orientation:portrait\) and \(max-width:767px\) and \(forced-colors:active\)/);
});
