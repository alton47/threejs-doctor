import { symbol } from '../rule.js';

export default {
  id: 'ConeBufferGeometry',
  since: 154,
  message: 'ConeBufferGeometry is outdated: use ConeGeometry',
  pattern: symbol('ConeBufferGeometry'),
  fix: ['ConeBufferGeometry', 'ConeGeometry'],
  example: 'const value = THREE.ConeBufferGeometry;',
};
