import test from 'node:test';
import assert from 'node:assert/strict';
import { walk } from '../src/walk.js';
test('walk finds sources', () => assert.ok(walk('src').some((f) => f.endsWith('walk.js'))));
