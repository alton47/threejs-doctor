import { symbol } from '../rule.js';

export default {
  id: 'RingBufferGeometry',
  since: 154,
  message: 'RingBufferGeometry is outdated: use RingGeometry',
  pattern: symbol('RingBufferGeometry'),
  fix: ['RingBufferGeometry', 'RingGeometry'],
  example: 'const value = THREE.RingBufferGeometry;',
};
