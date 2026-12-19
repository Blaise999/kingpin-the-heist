import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {SYMBOLS} from '../src/services/fixtures.ts';
const root=new URL('../public/assets/symbols/',import.meta.url);
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
test('every identity has a unique illustration',()=>{
 assert.deepEqual(readdirSync(root).sort(),SYMBOLS.map(id=>id.toLowerCase()+'.svg').sort());
 const arts=SYMBOLS.map(id=>readFileSync(new URL(id.toLowerCase()+'.svg',root),'utf8'));
 assert.equal(new Set(arts).size,10);
});
test('runtime raster dimensions, unchanged master viewBox and local resources',()=>{
 for(const id of SYMBOLS){
  const svg=readFileSync(new URL(id.toLowerCase()+'.svg',root),'utf8');
  assert.match(svg,/width="256" height="256" viewBox="0 0 240 240"/);
  assert.doesNotMatch(svg,/<(?:script|foreignObject|image|text|filter|animate)\b|\bhref\s*=/i);
  for(const [,ref] of svg.matchAll(/url\(#([^)]*)\)/g))assert.ok(svg.includes('id="'+ref+'"'));
  assert.ok(Buffer.byteLength(svg)<16000);
 }
});
test('manifest declares optional symbol art',()=>{
 const manifest=read('../src/assets/manifest.ts');
 assert.match(manifest,/SYMBOLS\.map/);
 assert.ok(manifest.includes("base+'assets/symbols/'+id.toLowerCase()+'.svg'"));
});
test('artwork reaches pooled tiles with vector fallback',()=>{
 assert.ok(read('../src/main.ts').includes("id=>assets.get('symbol:'+id)"));
 assert.ok(read('../src/scenes/VaultScene.ts').includes('new ReelGrid(emblem,artwork)'));
 assert.ok(read('../src/reels/ReelGrid.ts').includes('new ReelView(texture,artwork)'));
 assert.ok(read('../src/reels/ReelView.ts').includes('new SymbolTile(texture,artwork)'));
 const tile=read('../src/reels/SymbolTile.ts');
 assert.ok(tile.includes('this.artwork?.(this.symbol)'));
 assert.ok(tile.includes('drawIcon(this.icon,this.symbol)'));
});
