import { symbol } from '../rule.js';

export default {
  id: 'sRGBEncoding',
  since: 152,
  message: 'sRGBEncoding is outdated: use SRGBColorSpace',
  pattern: symbol('sRGBEncoding'),
  example: 'const value = THREE.sRGBEncoding;',
};
