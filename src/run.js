import { readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { parseArgs } from 'node:util';
import { applyFixes } from './fix.js';
import { loadRules } from './load.js';
import { report } from './report.js';
import { scan } from './scan.js';
import { detect, parse } from './version.js';
import { walk } from './walk.js';

export async function run(argv, log = console.log) {
  const { values, positionals } = parseArgs({ args: argv, allowPositionals: true, options: {
    fix: { type: 'boolean' }, json: { type: 'boolean' }, list: { type: 'boolean' },
    help: { type: 'boolean', short: 'h' }, target: { type: 'string' },
  } });
  if (values.help) {
    log('Usage: threejs-doctor [path] [--fix] [--json] [--list] [--target r188]');
    return 0;
  }
  const path = positionals[0] ?? '.';
  const all = await loadRules();
  if (values.list) {
    log(all.map((r) => `r${r.since}  ${r.id}  ${r.message}`).join('\n'));
    return 0;
  }
  const target = parse(values.target) ?? detect(statSync(path).isFile() ? dirname(path) : path);
  const rules = all.filter((r) => !target || r.since <= target);
  const found = walk(path).flatMap((file) => {
    let source = readFileSync(file, 'utf8');
    if (values.fix) {
      const fixed = applyFixes(source, rules);
      if (fixed !== source) writeFileSync(file, (source = fixed));
    }
    return scan(source, rules, file);
  });
  log(report(found, values));
  return found.length ? 1 : 0;
}
