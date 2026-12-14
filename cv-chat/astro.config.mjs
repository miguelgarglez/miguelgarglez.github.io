// @ts-check
import { defineConfig } from 'astro/config';
import icon from 'astro-icon';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://miguelgarglez.com',
  base: '/cv-chat',
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    react(),
    icon({
      include: {
        lucide: [
          'brain',
          'book-open',
          'command',
          'cpu',
          'globe',
          'graduation-cap',
          'linkedin',
          'map-pin',
          'menu',
          'moon',
          'arrow-up-right',
          'chevron-down',
          'component',
          'message-circle',
          'route',
          'shield',
          'sparkles',
          'sun',
          'trophy',
          'users',
          'x',
        ],
        'simple-icons': ['x'],
      },
    }),
  ],
});
