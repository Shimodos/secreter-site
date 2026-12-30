// @ts-check
import { defineConfig } from 'astro/config';

// Project page on GitHub Pages: https://shimodos.github.io/secreter-site
// For the domain secreter.app later: set `site` to it and remove `base`.
export default defineConfig({
  site: 'https://shimodos.github.io',
  base: '/secreter-site',
  compressHTML: true,
});
