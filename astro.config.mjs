import { defineConfig } from 'astro/config';

// Dirección pública del sitio, para las URL absolutas de hreflang, sitemap e imagen para redes.
// En GitHub Actions viene de la variable SITIO_URL (fase 5). Sin ella se usa localhost.
const site = process.env.SITIO_URL || 'http://localhost:4321';
if (!process.env.SITIO_URL && process.argv.includes('build'))
  console.warn('\n  Aviso: falta SITIO_URL; las URL absolutas apuntarán a localhost.\n');

// 100 % estático: sin adaptador ni funciones de servidor.
export default defineConfig({
  site,
  output: 'static',
});
