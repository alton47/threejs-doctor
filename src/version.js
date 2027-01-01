import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

export const parse = (v) => Number(/(?:0\.|r)(\d+)/.exec(v ?? '')?.[1]) || undefined;

export function detect(start) {
  for (let dir = resolve(start); ; dir = dirname(dir)) {
    const file = join(dir, 'package.json');
    if (existsSync(file)) {
      const pkg = JSON.parse(readFileSync(file, 'utf8'));
      const found = parse(pkg.dependencies?.three ?? pkg.devDependencies?.three);
      if (found) return found;
    }
    if (dirname(dir) === dir) return undefined;
  }
}
