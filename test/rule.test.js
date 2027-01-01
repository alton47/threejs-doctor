import test from 'node:test';
import assert from 'node:assert/strict';
import { symbol } from '../src/rule.js';
test('symbol matches import and namespace', () => {
  assert.equal("import { A } from 'three';".match(symbol('A')).length, 1);
  assert.equal('new THREE.A()'.match(symbol('A')).length, 1);
  assert.equal("import { A } from 'other';".match(symbol('A')), null);
});
