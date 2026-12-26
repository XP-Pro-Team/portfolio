import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const site = process.env.SITE_URL || undefined;
const base = process.env.SITE_BASE || '/';

export default defineConfig({
  output: 'static',
  site,
  base,
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  integrations: site ? [sitemap()] : [],
  vite: {
    plugins: [tailwindcss()],
  },
});
