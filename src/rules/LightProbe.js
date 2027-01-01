import { symbol } from '../rule.js';

export default {
  id: 'LightProbe',
  since: 188,
  message: 'LightProbe is outdated: use LightProbeGrid or scene.environment',
  pattern: symbol('LightProbe'),
  example: 'const value = THREE.LightProbe;',
};
