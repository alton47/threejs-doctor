import test from 'node:test';
import assert from 'node:assert/strict';
import { scan } from '../src/scan.js';
const rules = [{ id: 'x', since: 1, message: 'm', pattern: /bad/g }];
test('reports line', () => assert.equal(scan('ok\nbad', rules)[0].line, 2));
test('honours doctor-ignore', () => assert.equal(scan('bad // doctor-ignore', rules).length, 0));
