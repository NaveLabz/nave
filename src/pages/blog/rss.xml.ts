// Feed RSS do blog (para leitores de feed, agregadores e assistentes de IA). Sem dependência extra.
import type { APIRoute } from "astro";
import { SITE } from "../../data/site";
import { artigos } from "../../data/blog";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const GET: APIRoute = async () => {
  const lista = await artigos();
  const itens = lista.map((a) => `    <item>
      <title>${esc(a.data.titulo)}</title>
      <link>${SITE.url}/blog/${a.id}/</link>
      <guid>${SITE.url}/blog/${a.id}/</guid>
      <description>${esc(a.data.descricao)}</description>
      <pubDate>${a.data.publicado.toUTCString()}</pubDate>
      <category>${esc(a.data.tema)}</category>
    </item>`).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Blog da Nave Labz</title>
    <link>${SITE.url}/blog/</link>
    <atom:link href="${SITE.url}/blog/rss.xml" rel="self" type="application/rss+xml" />
    <description>Guias para negócios de Castanhal e região aparecerem no Google, venderem pelo WhatsApp e terem um site que funciona.</description>
    <language>pt-BR</language>
${itens}
  </channel>
</rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
};
