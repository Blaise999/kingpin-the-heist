import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const wide=read('public/assets/backgrounds/vault-landscape.svg');
const tall=read('public/assets/backgrounds/vault-portrait.svg');
test('both compositions have the specified independent master dimensions',()=>{
 assert.match(wide,/viewBox="0 0 2560 1440"/);
 assert.match(tall,/viewBox="0 0 1440 2560"/);
 assert.notEqual(wide,tall);
});
test('assets are self-contained vector illustrations within source budget',()=>{
 for(const svg of [wide,tall]){
  assert.ok(Buffer.byteLength(svg)<20000);
  assert.doesNotMatch(svg,/<(?:script|foreignObject|image|animate|filter)\b|\bhref\s*=/i);
  for(const [,id] of svg.matchAll(/url\(#([^)]*)\)/g))assert.ok(svg.includes('id="'+id+'"'));
 }
});
test('responsive picture references both local compositions',()=>{
 const html=read('index.html');
 assert.match(html,/<picture class="environment" aria-hidden="true">/);
 assert.match(html,/media="\(orientation: portrait\)" srcset="%BASE_URL%assets\/backgrounds\/vault-portrait.svg"/);
 assert.match(html,/src="%BASE_URL%assets\/backgrounds\/vault-landscape.svg" alt=""/);
});
test('environment is noninteractive and has independent content layer',()=>{
 const css=read('src/style.css');
 assert.match(css,/\.environment\{[^}]*pointer-events:none/);
 assert.match(css,/\.shell\{position:relative;z-index:1\}/);
 assert.match(css,/forced-colors:active/);
});
