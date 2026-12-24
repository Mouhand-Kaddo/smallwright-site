// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  build: {
    inlineStylesheets: 'always',
  },
  vite: {
    plugins: [tailwindcss()],
  },
  // The app's own two typefaces, cut to Latin. Licences are beside the files.
  fonts: [
    {
      name: 'Cascadia Mono',
      cssVariable: '--font-cascadia',
      provider: fontProviders.local(),
      fallbacks: ['monospace'],
      options: {
        variants: [{ src: ['./src/assets/fonts/cascadia-mono.woff2'], weight: '200 700', style: 'normal' }],
      },
    },
    {
      name: 'Archivo',
      cssVariable: '--font-archivo',
      provider: fontProviders.local(),
      fallbacks: ['sans-serif'],
      options: {
        variants: [{ src: ['./src/assets/fonts/archivo.woff2'], weight: '400 700', style: 'normal' }],
      },
    },
  ],
});
