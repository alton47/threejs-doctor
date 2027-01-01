import { symbol } from '../rule.js';

export default {
  id: 'Clock',
  since: 183,
  message: 'Clock is outdated: use Timer (call update() each frame)',
  pattern: symbol('Clock'),
  example: 'const value = THREE.Clock;',
};
