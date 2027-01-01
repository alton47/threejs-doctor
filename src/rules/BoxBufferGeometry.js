import { symbol } from '../rule.js';

export default {
  id: 'BoxBufferGeometry',
  since: 154,
  message: 'BoxBufferGeometry is outdated: use BoxGeometry',
  pattern: symbol('BoxBufferGeometry'),
  fix: ['BoxBufferGeometry', 'BoxGeometry'],
  example: 'const value = THREE.BoxBufferGeometry;',
};
