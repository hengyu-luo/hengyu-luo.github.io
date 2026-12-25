import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import remarkCjkFriendly from 'remark-cjk-friendly';
import remarkSmartypants from 'remark-smartypants';
import rehypeKatex from 'rehype-katex';
import rehypePeek, { remarkPeekSpaces } from './src/plugins/rehype-peek.mjs';

// Curly quotes are for English only: Chinese posts already type “ ” by hand,
// and a converted apostrophe would be drawn as a full-width Chinese quote.
function smartypantsForEnglish() {
  const transform = remarkSmartypants();
  return (tree, file) => {
    if (/(^|\/)en\.md$/.test(file.path ?? '')) return transform(tree, file);
  };
}

export default defineConfig({
  // Change this if you use your own domain.
  site: 'https://hengyu-luo.github.io',
  trailingSlash: 'always',
  markdown: {
    processor: unified({
      smartypants: false,
      remarkPlugins: [remarkCjkFriendly, remarkMath, remarkPeekSpaces, smartypantsForEnglish],
      rehypePlugins: [rehypeKatex, rehypePeek],
    }),
    shikiConfig: {
      themes: { light: 'vitesse-light', dark: 'vitesse-dark' },
      defaultColor: 'light-dark()',
    },
  },
});
