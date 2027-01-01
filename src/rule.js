const FROM = `from\\s*['"]three(?:/webgpu)?['"]`;

/** Matches THREE.Name and `import { Name } from 'three'`. */
export const symbol = (name) =>
  new RegExp(`\\bTHREE\\.${name}\\b|(?<=import\\s*\\{[^}]*)\\b${name}\\b(?=[^}]*\\}\\s*${FROM})`, 'g');

export const text = (source) => new RegExp(source, 'g');
