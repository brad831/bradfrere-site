import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://bradfrere.co',
  integrations: [sitemap({ filter: (page) => !page.includes('/lab/') })],
  image: { responsiveStyles: false },
});
