const dedupe = (source) => source.replace(/(import\s*\{)([^}]*)(\}\s*from\s*['"]three)/g,
  (_, a, names, b) => `${a} ${[...new Set(names.split(',').map((n) => n.trim()).filter(Boolean))].join(', ')} ${b}`);

export function applyFixes(source, rules) {
  let out = source;
  for (const { pattern, fix } of rules) {
    if (!fix || !out.match(pattern)) continue;
    out = out.split('\n')
      .map((l) => (l.includes('doctor-ignore') ? l : l.replace(new RegExp(`\\b${fix[0]}\\b`, 'g'), fix[1])))
      .join('\n');
  }
  return out === source ? source : dedupe(out);
}
