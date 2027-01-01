import { symbol } from '../rule.js';

export default {
  id: 'PostProcessing',
  since: 183,
  message: 'PostProcessing is outdated: use RenderPipeline',
  pattern: symbol('PostProcessing'),
  fix: ['PostProcessing', 'RenderPipeline'],
  example: 'const value = THREE.PostProcessing;',
};
