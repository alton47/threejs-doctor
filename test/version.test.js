import test from 'node:test';
import assert from 'node:assert/strict';
import { parse } from '../src/version.js';
test('parses ranges', () => {
  assert.equal(parse('^0.188.0'), 188);
  assert.equal(parse('r170'), 170);
  assert.equal(parse('latest'), undefined);
});
