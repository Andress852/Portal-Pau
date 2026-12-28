// robots.txt: deja rastrear todo y dice dónde está el mapa del sitio.
export function GET({ site }) {
  const texto = `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', site)}\n`;
  return new Response(texto, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
