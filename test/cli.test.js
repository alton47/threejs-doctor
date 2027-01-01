import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { run } from '../src/run.js';
test('finds, fixes, then passes', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'doc-'));
  const file = join(dir, 'a.js');
  writeFileSync(file, 'new THREE.BoxBufferGeometry();');
  const quiet = () => {};
  assert.equal(await run([dir], quiet), 1);
  assert.equal(await run([dir, '--fix'], quiet), 0);
  assert.equal(readFileSync(file, 'utf8'), 'new THREE.BoxGeometry();');
});
