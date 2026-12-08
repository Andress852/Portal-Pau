import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://portal-pau-9f8.pages.dev',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
