import { text } from '../rule.js';

export default {
  id: 'merge-buffer-geometries',
  since: 151,
  message: "use mergeGeometries",
  pattern: text('\\bmergeBufferGeometries\\b'),
  example: "mergeBufferGeometries",
};
