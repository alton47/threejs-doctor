import { symbol } from '../rule.js';

export default {
  id: 'SphereBufferGeometry',
  since: 154,
  message: 'SphereBufferGeometry is outdated: use SphereGeometry',
  pattern: symbol('SphereBufferGeometry'),
  fix: ['SphereBufferGeometry', 'SphereGeometry'],
  example: 'const value = THREE.SphereBufferGeometry;',
};
