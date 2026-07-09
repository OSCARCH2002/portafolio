import { defineConfig } from 'astro/config';

export default defineConfig({
  // Configuración básica de Astro
  vite: {
    ssr: {
      external: ['fsevents']
    }
  }
});
