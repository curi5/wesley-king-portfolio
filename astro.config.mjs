// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

const site = process.env.SITE_URL || 'https://curi5.github.io/wesley-king-portfolio';
const base = process.env.BASE_PATH || '/wesley-king-portfolio/';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  site,
  base,
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
