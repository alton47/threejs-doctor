import { text } from '../rule.js';

export default {
  id: 'output-encoding',
  since: 152,
  message: "use renderer.outputColorSpace",
  pattern: text('\\.outputEncoding\\b'),
  example: "renderer.outputEncoding",
};
