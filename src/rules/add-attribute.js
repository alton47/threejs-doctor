import { text } from '../rule.js';

export default {
  id: 'add-attribute',
  since: 125,
  message: "use setAttribute",
  pattern: text('\\.addAttribute\\('),
  example: "geometry.addAttribute(",
};
