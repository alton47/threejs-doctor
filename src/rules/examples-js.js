import { text } from '../rule.js';

export default {
  id: 'examples-js',
  since: 148,
  message: "import from three/addons/",
  pattern: text('three/examples/js/'),
  example: "'three/examples/js/x'",
};
