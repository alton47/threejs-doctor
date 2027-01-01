export function report(found, { json } = {}) {
  if (json) return JSON.stringify(found, null, 2);
  if (!found.length) return 'Healthy: no outdated three.js APIs found.';
  const rows = found.map((f) => `${f.file}:${f.line}  r${f.since}  ${f.message}`);
  return `${rows.join('\n')}\n\n${found.length} problem(s) found.`;
}
