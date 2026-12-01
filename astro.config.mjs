// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://mi-portfolio-martinnzx.vercel.app',
  vite: {
    plugins: [tailwindcss()]
  }
});
