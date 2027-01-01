import { symbol } from '../rule.js';

export default {
  id: 'CylinderBufferGeometry',
  since: 154,
  message: 'CylinderBufferGeometry is outdated: use CylinderGeometry',
  pattern: symbol('CylinderBufferGeometry'),
  fix: ['CylinderBufferGeometry', 'CylinderGeometry'],
  example: 'const value = THREE.CylinderBufferGeometry;',
};
