import { text } from '../rule.js';

export default {
  id: 'legacy-lights',
  since: 165,
  message: "remove it and recheck light intensity",
  pattern: text('\\.useLegacyLights\\b'),
  example: "renderer.useLegacyLights",
};
