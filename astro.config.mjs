import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://bradfrere.co',
  integrations: [sitemap()],
  image: { responsiveStyles: false },
});
