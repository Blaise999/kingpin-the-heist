import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const css=read('src/design/intro.css');
const loading=read('src/ui/loading.ts');
const main=read('src/main.ts');
test('intro stylesheet follows responsive styles',()=>{
 assert.ok(main.indexOf("import './design/intro.css';")>main.indexOf("import './design/landscape.css';"));
});
test('intro uses actual loading progress and never delays readiness',()=>{
 assert.match(loading,/progress.value = snapshot.progress/);
 assert.match(loading,/retry.hidden = snapshot.phase !== 'failed'/);
 assert.doesNotMatch(loading,/setTimeout|setInterval|requestAnimationFrame/);
});
test('ready and previewing share one reveal state',()=>{
 assert.match(loading,/snapshot.phase === 'ready' \|\| snapshot.phase === 'previewing'/);
 assert.match(loading,/wrap.dataset.intro = revealed \? 'revealed' : snapshot.phase/);
 assert.match(loading,/delete wrap.dataset.intro/);
});
test('motion respects app and system settings',()=>{
 assert.match(main,/dataset.motion = reduced \? 'reduced' : 'full'/);
 assert.match(css,/:root\[data-motion="full"\]/);
 assert.match(css,/@media\(prefers-reduced-motion:reduce\)/);
 assert.match(css,/animation:none!important/);
});
test('intro effects are finite and local',()=>{
 assert.match(css,/kp-seal-arrival 420ms/);
 assert.match(css,/kp-vault-reveal 360ms/);
 assert.doesNotMatch(css,/infinite|url\s*\(|@import/);
});
