import { symbol } from '../rule.js';

export default {
  id: 'WebGLMultisampleRenderTarget',
  since: 138,
  message: 'WebGLMultisampleRenderTarget is outdated: use WebGLRenderTarget with { samples: 4 }',
  pattern: symbol('WebGLMultisampleRenderTarget'),
  example: 'const value = THREE.WebGLMultisampleRenderTarget;',
};
