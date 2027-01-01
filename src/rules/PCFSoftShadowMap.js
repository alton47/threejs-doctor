import { symbol } from '../rule.js';

export default {
  id: 'PCFSoftShadowMap',
  since: 186,
  message: 'PCFSoftShadowMap is outdated: use PCFShadowMap',
  pattern: symbol('PCFSoftShadowMap'),
  fix: ['PCFSoftShadowMap', 'PCFShadowMap'],
  example: 'const value = THREE.PCFSoftShadowMap;',
};
