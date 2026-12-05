import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://portal-pau.pages.dev',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
