import { symbol } from '../rule.js';

export default {
  id: 'TorusBufferGeometry',
  since: 154,
  message: 'TorusBufferGeometry is outdated: use TorusGeometry',
  pattern: symbol('TorusBufferGeometry'),
  fix: ['TorusBufferGeometry', 'TorusGeometry'],
  example: 'const value = THREE.TorusBufferGeometry;',
};
