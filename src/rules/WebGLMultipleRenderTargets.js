import { symbol } from '../rule.js';

export default {
  id: 'WebGLMultipleRenderTargets',
  since: 172,
  message: 'WebGLMultipleRenderTargets is outdated: use WebGLRenderTarget with { count }',
  pattern: symbol('WebGLMultipleRenderTargets'),
  example: 'const value = THREE.WebGLMultipleRenderTargets;',
};
