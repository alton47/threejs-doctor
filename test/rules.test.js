import test from 'node:test';
import assert from 'node:assert/strict';
import { loadRules } from '../src/load.js';
import { scan } from '../src/scan.js';
const rules = await loadRules();
for (const r of rules) test(r.id, () => assert.ok(scan(r.example, [r]).length));
test('unique ids', () => assert.equal(new Set(rules.map((r) => r.id)).size, rules.length));
