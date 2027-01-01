import { symbol } from '../rule.js';

export default {
  id: 'WebGL1Renderer',
  since: 163,
  message: 'WebGL1Renderer is outdated: use WebGLRenderer',
  pattern: symbol('WebGL1Renderer'),
  fix: ['WebGL1Renderer', 'WebGLRenderer'],
  example: 'const value = THREE.WebGL1Renderer;',
};
