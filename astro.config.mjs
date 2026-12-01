import { defineConfig } from 'astro/config';

// Temporary Cloudflare Pages domain. Change this when you connect a custom domain.
// It is used for canonical links, social share previews and the sitemap.
export default defineConfig({
  site: 'https://embee-creativity.pages.dev',
  build: { inlineStylesheets: 'always' },
  compressHTML: true,
  devToolbar: { enabled: false },
  prefetch: { prefetchAll: false },
});
