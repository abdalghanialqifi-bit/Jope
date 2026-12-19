import { defineConfig } from 'astro/config';

// Set `site` to your real production URL (used for canonical links and the sitemap).
export default defineConfig({
  site: 'https://biochen.example',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
