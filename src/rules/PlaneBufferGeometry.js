import { symbol } from '../rule.js';

export default {
  id: 'PlaneBufferGeometry',
  since: 154,
  message: 'PlaneBufferGeometry is outdated: use PlaneGeometry',
  pattern: symbol('PlaneBufferGeometry'),
  fix: ['PlaneBufferGeometry', 'PlaneGeometry'],
  example: 'const value = THREE.PlaneBufferGeometry;',
};
