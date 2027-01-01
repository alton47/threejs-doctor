import { symbol } from '../rule.js';

export default {
  id: 'LinearEncoding',
  since: 152,
  message: 'LinearEncoding is outdated: use LinearSRGBColorSpace',
  pattern: symbol('LinearEncoding'),
  example: 'const value = THREE.LinearEncoding;',
};
