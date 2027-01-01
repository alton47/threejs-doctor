import test from 'node:test';
import assert from 'node:assert/strict';
import { applyFixes } from '../src/fix.js';
import { loadRules } from '../src/load.js';
const rules = await loadRules();
test('renames usages and imports', () => {
  const out = applyFixes("import { BoxGeometry, BoxBufferGeometry } from 'three';\nnew BoxBufferGeometry();", rules);
  assert.equal(out, "import { BoxGeometry } from 'three';\nnew BoxGeometry();");
});
