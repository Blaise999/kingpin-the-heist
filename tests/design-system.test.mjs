import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {PALETTE,contrastRatio} from '../src/design/palette.ts';
const css=readFileSync(new URL('../src/design/tokens.css',import.meta.url),'utf8');
test('every semantic color matches between CSS and renderer',()=>{
 for(const [name,value] of Object.entries(PALETTE)){
  const hex=value.toString(16).padStart(6,'0');
  assert.ok(css.includes('--kp-'+name+': #'+hex+';'),name);
 }
});
test('primary body text contrasts against dark surfaces',()=>{
 for(const bg of [PALETTE.obsidian,PALETTE.canvas,PALETTE.surface,PALETTE.raised])assert.ok(contrastRatio(PALETTE.ivory,bg)>=4.5);
});
test('muted copy remains readable on dark surfaces',()=>{
 for(const bg of [PALETTE.obsidian,PALETTE.canvas,PALETTE.surface,PALETTE.raised,PALETTE.burgundy])assert.ok(contrastRatio(PALETTE.muted,bg)>=4.5);
});
test('gold control text and tile captions meet contrast target',()=>{
 for(const bg of [PALETTE.gilt,PALETTE.champagne])assert.ok(contrastRatio(PALETTE.obsidian,bg)>=4.5);
 assert.ok(contrastRatio(PALETTE.champagne,PALETTE.tile)>=4.5);
});
test('focus color is distinguishable on intended dark backgrounds',()=>{
 assert.ok(contrastRatio(PALETTE.focus,PALETTE.raised)>=3);
 assert.ok(contrastRatio(PALETTE.focus,PALETTE.surface)>=3);
});
test('palette contains valid RGB integers and is frozen',()=>{
 assert.ok(Object.isFrozen(PALETTE));
 for(const v of Object.values(PALETTE))assert.ok(Number.isInteger(v)&&v>=0&&v<=0xffffff);
});
