import test from 'node:test';
import assert from 'node:assert/strict';
test('runtime', () => assert.ok(process.versions.node));
