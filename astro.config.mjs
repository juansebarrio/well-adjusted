import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import rehypeRaw from 'rehype-raw';
import rehypeExhibits from './src/plugins/rehype-exhibits.mjs';

// metadataBase: the live domain.
const SITE = 'https://welladjustedbb.com';

export default defineConfig({
  site: SITE,
  trailingSlash: 'never',
  build: { format: 'directory', inlineStylesheets: 'always' },
  // Old addresses. The real 301s are in vercel.json, which answers before any file is served;
  // these make the same addresses work in `astro dev` and `astro preview`, and on any other host.
  redirects: {
    '/the-thinking': '/about',
    '/read-something': '/essays',
    '/read-something/[slug]': '/essays/[slug]',
  },
  // The Letter Office "thanks" page is only reached after paying; it stays out of the sitemap.
  integrations: [sitemap({ filter: (page) => !page.endsWith('/thanks') })],
  // rehype-raw first, so the author's hand-written <figure> blocks are real elements
  // by the time the exhibits plugin looks for them.
  markdown: { rehypePlugins: [rehypeRaw, rehypeExhibits] },
  // No base64 fonts inside the CSS: every font stays a separate, cacheable file.
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 0 } },
});
