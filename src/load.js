import { readdirSync } from 'node:fs';

export async function loadRules() {
  const dir = new URL('./rules/', import.meta.url);
  const files = readdirSync(dir).filter((f) => f.endsWith('.js')).sort();
  return Promise.all(files.map(async (f) => (await import(new URL(f, dir))).default));
}
