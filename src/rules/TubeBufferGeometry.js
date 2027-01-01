import { symbol } from '../rule.js';

export default {
  id: 'TubeBufferGeometry',
  since: 154,
  message: 'TubeBufferGeometry is outdated: use TubeGeometry',
  pattern: symbol('TubeBufferGeometry'),
  fix: ['TubeBufferGeometry', 'TubeGeometry'],
  example: 'const value = THREE.TubeBufferGeometry;',
};
