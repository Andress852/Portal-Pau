import { defineConfig } from 'astro/config';
import { SITIO } from './src/config.js';

export default defineConfig({
  site: SITIO.url,
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
