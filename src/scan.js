export function scan(source, rules, file = '<input>') {
  const lines = source.split('\n');
  const found = [];
  for (const rule of rules) {
    for (const m of source.matchAll(rule.pattern)) {
      const line = source.slice(0, m.index).split('\n').length;
      if (lines[line - 1].includes('doctor-ignore')) continue;
      found.push({ file, line, id: rule.id, since: rule.since, message: rule.message });
    }
  }
  return found.sort((a, b) => a.line - b.line);
}
