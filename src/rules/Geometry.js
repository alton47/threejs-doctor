import { symbol } from '../rule.js';

export default {
  id: 'Geometry',
  since: 125,
  message: 'Geometry is outdated: use BufferGeometry',
  pattern: symbol('Geometry'),
  example: 'const value = THREE.Geometry;',
};
