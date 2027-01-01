import { symbol } from '../rule.js';

export default {
  id: 'CircleBufferGeometry',
  since: 154,
  message: 'CircleBufferGeometry is outdated: use CircleGeometry',
  pattern: symbol('CircleBufferGeometry'),
  fix: ['CircleBufferGeometry', 'CircleGeometry'],
  example: 'const value = THREE.CircleBufferGeometry;',
};
