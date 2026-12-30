import { defineConfig } from 'astro/config';

// 100 % estático: sin adaptador ni funciones de servidor.
export default defineConfig({
  output: 'static',
});
