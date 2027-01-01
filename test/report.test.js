import test from 'node:test';
import assert from 'node:assert/strict';
import { report } from '../src/report.js';
test('healthy', () => assert.match(report([]), /Healthy/));
test('json', () => assert.equal(report([], { json: true }), '[]'));
