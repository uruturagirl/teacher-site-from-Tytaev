// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://efimova-nl.ru',
  output: 'static',
  integrations: [react()]
});
