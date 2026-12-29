// @ts-check
import { defineConfig } from 'astro/config';

// Meant for the root of its own domain, so there is no `base`.
export default defineConfig({
  site: 'https://secreter.app',
  compressHTML: true,
});
