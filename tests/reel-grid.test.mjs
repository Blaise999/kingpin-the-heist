import test from 'node:test';
import assert from 'node:assert/strict';
import { SYMBOLS, ROWS, COLS, assertColumn, assertFrame, previewFrame } from '../src/services/fixtures.ts';
import { CELL_W, CELL_H, GAP, gridExtent } from '../src/reels/geometry.ts';

test('display fixture contains five columns and twenty known symbols',()=>{
 const f=previewFrame(0); assert.equal(f.length,COLS);
 assert.equal(f.flat().length,20); assert.doesNotThrow(()=>assertFrame(f));
});
test('fixtures are deterministic, wrap and support negative indices',()=>{
 assert.deepEqual(previewFrame(3),previewFrame(3+SYMBOLS.length));
 assert.deepEqual(previewFrame(-1),previewFrame(SYMBOLS.length-1));
});
test('all ten symbol identifiers appear in the display fixtures',()=>{
 assert.deepEqual([...new Set(Array.from({length:SYMBOLS.length},(_,i)=>previewFrame(i)).flat(2))].sort(),[...SYMBOLS].sort());
});
test('malformed columns are rejected before rendering',()=>{
 for(const value of [null,[],['GOLD'],Array(ROWS),Array(ROWS).fill('UNKNOWN')]) assert.throws(()=>assertColumn(value));
});
test('malformed grids are rejected',()=>{
 assert.throws(()=>assertFrame(Array(COLS)));
 assert.throws(()=>assertFrame(previewFrame(0).slice(1)));
 const f=previewFrame(0); f[2][0]='UNKNOWN';assert.throws(()=>assertFrame(f));
});
test('fixture index rejects non-integral and nonfinite input',()=>{
 for(const v of [NaN,Infinity,1.2])assert.throws(()=>previewFrame(v));
});
test('framed grid fits 1000 by 760 logical viewport',()=>{
 const w=gridExtent(COLS,CELL_W),h=gridExtent(ROWS,CELL_H);
 assert.equal(w,COLS*CELL_W+(COLS-1)*GAP);
 assert.equal(h,ROWS*CELL_H+(ROWS-1)*GAP);
 assert.ok(w+28<=1000&&h+28<=760);
});
test('invalid geometry is rejected',()=>{
 for(const [n,c] of [[0,20],[1,0],[1.5,20],[1,Infinity]])assert.throws(()=>gridExtent(n,c));
});
