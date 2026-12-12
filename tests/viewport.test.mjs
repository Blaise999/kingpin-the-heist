import test from 'node:test';
import assert from 'node:assert/strict';
import { fitViewport } from '../src/core/viewportMath.ts';

for (const [name,w,h,dpr] of [
  ['compact phone portrait', 300,228,2],
  ['large phone portrait', 410,312,3],
  ['phone landscape', 430,327,3],
  ['tablet', 720,547,2],
  ['desktop', 900,684,1],
  ['high DPI desktop', 1440,1000,2],
  ['wide host', 1200,500,1],
]) {
  test(name, () => {
    const f = fitViewport(w,h,dpr);
    assert.ok(f.x >= -1e-8 && f.y >= -1e-8);
    assert.ok(f.x + 1000*f.scale <= w + 1e-8);
    assert.ok(f.y + 760*f.scale <= h + 1e-8);
    assert.ok(f.resolution <= 2);
    assert.ok(w*h*f.resolution**2 <= 2_500_000 + 1e-6);
    assert.ok(Math.abs(f.x*2 + 1000*f.scale-w) < 1e-8);
    assert.ok(Math.abs(f.y*2 + 760*f.scale-h) < 1e-8);
  });
}
test('zero dimensions and invalid DPR are bounded', () => {
  const f = fitViewport(0,0,NaN);
  assert.equal(f.width,1); assert.equal(f.height,1); assert.equal(f.resolution,1);
});
