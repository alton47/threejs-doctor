import { text } from '../rule.js';

export default {
  id: 'texture-encoding',
  since: 152,
  message: "use texture.colorSpace",
  pattern: text('\\.encoding\\s*=\\s*(?:THREE\\.)?(?:sRGB|Linear)Encoding'),
  example: "texture.encoding = sRGBEncoding",
};
