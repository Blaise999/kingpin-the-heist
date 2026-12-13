import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const word=read('public/assets/brand/wordmark.svg'),icon=read('public/assets/brand/icon.svg'),seal=read('public/assets/brand/seal.svg');
test('wordmark contains seven scalable path glyphs',()=>{assert.equal((word.match(/<path /g)||[]).length,7);assert.match(word,/viewBox="0 0 462 120"/);});
test('brand art contains no external resources or scripts',()=>{for(const svg of [word,icon,seal]){assert.doesNotMatch(svg,/<(?:script|image|foreignObject|text|use)\b|\bhref=|url\(/i);assert.match(svg,/<svg\b/);}});
test('compact mark derives from the exact first glyph',()=>{const path=word.match(/<path[^>]+ d="([^"]+)"/)?.[1];assert.ok(path);assert.ok(icon.includes('d="'+path+'"'));assert.ok(seal.includes('d="'+path+'"'));});
test('brand assets are integrated in the shell and manifest',()=>{const html=read('index.html');for(const asset of ['wordmark.svg','icon.svg','seal.svg'])assert.ok(html.includes('%BASE_URL%assets/brand/'+asset));assert.match(html,/alt="KINGPIN"/);assert.ok(read('src/assets/manifest.ts').includes('assets/brand/seal.svg'));});
