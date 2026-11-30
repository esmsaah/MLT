import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://muslimliberation.com',
  integrations: [tailwind(), sitemap()],
  markdown: {
    remarkRehype: { footnoteLabel: 'Notes', footnoteLabelProperties: { className: [] }, footnoteBackLabel: 'Back to text' },
  },
});
