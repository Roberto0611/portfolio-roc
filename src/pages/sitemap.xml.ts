// Sitemap con las dos versiones de idioma enlazadas entre sí.
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const url = (ruta: string) => new URL(ruta, site).href;
  const alternos = `<xhtml:link rel="alternate" hreflang="es" href="${url('/')}"/><xhtml:link rel="alternate" hreflang="en" href="${url('/en/')}"/><xhtml:link rel="alternate" hreflang="x-default" href="${url('/')}"/>`;
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${['/', '/en/'].map((r) => `  <url><loc>${url(r)}</loc>${alternos}</url>`).join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
