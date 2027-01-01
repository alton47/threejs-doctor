import { text } from '../rule.js';

export default {
  id: 'physically-correct-lights',
  since: 158,
  message: "remove it and recheck light intensity",
  pattern: text('\\.physicallyCorrectLights\\b'),
  example: "renderer.physicallyCorrectLights",
};
