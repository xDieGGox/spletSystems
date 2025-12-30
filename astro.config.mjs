// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

const SITE = 'https://spletsystems.com';
// https://astro.build/config
export default defineConfig({
  site:SITE,
  integrations: [sitemap()],
  output: 'server',
  adapter: node({
    mode: 'standalone',
  }),  
  
  vite: {
    plugins: [tailwindcss()]
  },

  server:{
    port:4321,
    host:true,
  }

});