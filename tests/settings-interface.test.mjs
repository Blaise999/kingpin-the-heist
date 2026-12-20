import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const html=read('index.html'),css=read('src/design/settings.css');
test('settings remains a native disclosure with grouped controls',()=>{
 assert.match(html,/<details id="settings"[^>]*><summary>Settings &amp; information<\/summary>/);
 assert.match(html,/<fieldset><legend>Display &amp; motion<\/legend>/);
 assert.match(html,/<fieldset><legend>Audio preferences<\/legend>/);
});
test('checkboxes have unique accessible descriptions',()=>{
 for(const [id,note] of [['reduce-motion','motion-note'],['mute-audio','audio-note']]){
  assert.ok(html.includes('id="'+id+'" aria-describedby="'+note+'"'));
  assert.equal(html.split('id="'+note+'"').length-1,1);
 }
});
test('information accurately describes current and planned functionality',()=>{
 assert.match(html,/aria-labelledby="game-info-title"/);
 assert.match(html,/Authored visual preview/);
 assert.match(html,/Skill-based vault puzzles/);
 assert.match(html,/This build is silent/);
});
test('responsive settings stay in flow with accessible targets',()=>{
 assert.match(css,/\.settings-panel \.setting-row\{min-height:48px/);
 assert.match(css,/#reset-settings\{min-height:48px/);
 assert.match(css,/@media\(forced-colors:active\)/);
 assert.doesNotMatch(css,/position\s*:\s*(fixed|absolute)|url\s*\(/);
});
test('stylesheet is loaded last and release metadata matches',()=>{
 const main=read('src/main.ts');
 assert.ok(main.indexOf("import './design/settings.css';")>main.indexOf("import './design/intro.css';"));
 const pkg=JSON.parse(read('package.json')),lock=JSON.parse(read('package-lock.json'));
 assert.match(pkg.version,/^\d+\.\d+\.\d+$/);
 assert.equal(lock.packages[''].version,pkg.version);
 assert.ok(html.includes('BUILD '+pkg.version));
});
