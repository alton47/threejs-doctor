import { text } from '../rule.js';

export default {
  id: 'get-inverse',
  since: 123,
  message: "use copy(m).invert()",
  pattern: text('\\.getInverse\\('),
  example: "m.getInverse(",
};
