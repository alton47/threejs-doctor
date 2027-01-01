import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const SKIP = new Set(['node_modules', 'dist', 'build', 'coverage']);
const EXT = /\.(m?[jt]sx?|vue|svelte|html)$/;

export function walk(path) {
  if (statSync(path).isFile()) return EXT.test(path) ? [path] : [];
  return readdirSync(path, { withFileTypes: true })
    .filter((e) => !e.name.startsWith('.') && !SKIP.has(e.name) && !e.isSymbolicLink())
    .flatMap((e) => walk(join(path, e.name)));
}
