import { symbol } from '../rule.js';

export default {
  id: 'TorusKnotBufferGeometry',
  since: 154,
  message: 'TorusKnotBufferGeometry is outdated: use TorusKnotGeometry',
  pattern: symbol('TorusKnotBufferGeometry'),
  fix: ['TorusKnotBufferGeometry', 'TorusKnotGeometry'],
  example: 'const value = THREE.TorusKnotBufferGeometry;',
};
