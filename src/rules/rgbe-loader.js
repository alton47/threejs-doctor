import { text } from '../rule.js';

export default {
  id: 'rgbe-loader',
  since: 180,
  message: "use HDRLoader",
  pattern: text('\\bRGBELoader\\b'),
  fix: ["RGBELoader", "HDRLoader"],
  example: "new RGBELoader()",
};
