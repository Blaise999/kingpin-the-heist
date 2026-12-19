import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
test('no unexpected startup script or dependency hooks', () => {
  assert.equal(existsSync(new URL('init', root)), false);
  const pkg = JSON.parse(read('package.json'));
  assert.deepEqual(pkg.scripts, {
    dev: 'vite',
    build: 'tsc --noEmit && vite build',
    preview: 'vite preview',
    typecheck: 'tsc --noEmit',
    test: 'node --experimental-strip-types --test tests/*.test.mjs'
  });
  assert.deepEqual(Object.keys(pkg.dependencies).sort(), ['pixi.js']);
  assert.deepEqual(Object.keys(pkg.devDependencies).sort(), ['typescript', 'vite']);
});
test('browser entrypoint ends at the renderer bootstrap', () => {
  const entry = read('src/main.ts');
  assert.match(entry, /\nvoid boot\(\);\s*$/);
  assert.doesNotMatch(entry, /[\t ]{40,}\S|\batob\s*\(|\beval\s*\(|new\s+Function\b/);
});
