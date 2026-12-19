import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync,statSync} from 'node:fs';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {SYMBOLS} from '../src/services/fixtures.ts';
import {ARTWORK_SIZING} from '../src/assets/artworkSizing.ts';

const root=fileURLToPath(new URL('../public/assets/',import.meta.url));
const read=p=>readFileSync(join(root,p),'utf8');
const source=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const KiB=1024;
const MiB=1024*KiB;
const artworkPaths=SYMBOLS.map(id=>'symbols/'+id.toLowerCase()+'.svg');
const bundlePaths=[...artworkPaths,'brand/seal.svg'];
function dimensions(path){
 const svg=read(path).match(/<svg\b[^>]*>/)?.[0];
 assert.ok(svg,path+' root SVG');
 const width=Number(svg.match(/\bwidth="(\d+)"/)?.[1]);
 const height=Number(svg.match(/\bheight="(\d+)"/)?.[1]);
 assert.ok(Number.isSafeInteger(width)&&width>0&&Number.isSafeInteger(height)&&height>0,path+' intrinsic size');
 return {width,height};
}
function imageFiles(dir){
 return readdirSync(dir,{withFileTypes:true}).flatMap(entry=>{
  const path=join(dir,entry.name);
  return entry.isDirectory()?imageFiles(path):/\.(svg|webp|avif|png|jpe?g|gif|bmp|ico|ktx2)$/i.test(entry.name)?[path]:[];
 });
}

test('all shared collectible textures fit their declared raster dimensions and retain the design viewBox',()=>{
 for(const path of artworkPaths){
  assert.deepEqual(dimensions(path),{width:ARTWORK_SIZING.collectible.raster,height:ARTWORK_SIZING.collectible.raster},path);
  assert.match(read(path),/viewBox="0 0 240 240"/);
  assert.ok(statSync(join(root,path)).size<=8*KiB,path+' transfer budget');
 }
 assert.deepEqual(dimensions('brand/seal.svg'),{width:ARTWORK_SIZING.emblem.raster,height:ARTWORK_SIZING.emblem.raster});
 assert.match(read('brand/seal.svg'),/viewBox="0 0 120 120"/);
});
test('vault bundle nominal uncompressed RGBA8 source footprint stays below 3 MiB',()=>{
 const bytes=bundlePaths.reduce((total,path)=>{
  const {width,height}=dimensions(path);
  return total+width*height*4;
 },0);
 assert.ok(bytes<=3*MiB,'source RGBA8: '+bytes+' B');
 assert.equal(new Set(bundlePaths).size,11);
 assert.ok(source('src/assets/manifest.ts').includes("assets/brand/seal.svg"));
 assert.ok(source('src/assets/manifest.ts').includes("base+'assets/symbols/'+id.toLowerCase()+'.svg'"));
});
test('raster sizing leaves headroom at the renderer DPR cap and sprite dimensions use the shared policy',()=>{
 assert.match(source('src/core/config.ts'),/maxResolution:\s*2\b/);
 for(const {display,raster} of Object.values(ARTWORK_SIZING))assert.ok(raster>=display*2);
 const tile=source('src/reels/SymbolTile.ts');
 assert.match(tile,/size=original\?ARTWORK_SIZING\.collectible\.display:ARTWORK_SIZING\.emblem\.display/);
 assert.match(source('src/style.css'),/#presentation:fullscreen \.viewport-wrap\{max-width:min\(920px,/);
 assert.match(source('src/style.css'),/\.machine\{[^}]*max-width:760px/);
});
test('total shipped image assets stay under 320 KiB, environment images under 16 KiB each',()=>{
 const files=imageFiles(root);
 assert.ok(files.length>=17);
 const bytes=files.reduce((total,p)=>total+statSync(p).size,0);
 assert.ok(bytes<=320*KiB,'image transfer budget: '+bytes+' B');
 for(const path of ['backgrounds/vault-landscape.svg','backgrounds/vault-portrait.svg'])
  assert.ok(statSync(join(root,path)).size<=16*KiB,path);
 assert.ok(statSync(join(root,'characters/mastermind.webp')).size<=300*KiB);
});
test('large artwork remains local DOM art, not part of the Pixi texture manifest',()=>{
 const manifest=source('src/assets/manifest.ts');
 assert.doesNotMatch(manifest,/assets\/(?:backgrounds|characters)\//);
 const html=source('index.html');
 assert.match(html,/<picture class="environment"/);
 const portraits=html.match(/<img\b[^>]*src="%BASE_URL%assets\/characters\/[^"]+"[^>]*>/g);
 assert.equal(portraits?.length,2);
 for(const portrait of portraits)assert.match(portrait,/decoding="async" loading="lazy"/);
});
