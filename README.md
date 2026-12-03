# Nave Labz: navelabz.com.br

Site da Nave Labz em Astro estático, com a identidade da marca: zinco escuro, rosa `#f089d9`, Outfit e a logo NAVE. Os preços não aparecem no site.

- Conteúdo: `src/data/site.ts`. Páginas: início, uma por serviço (`/servicos/<slug>/`), créditos e 404.
- SEO e GEO:
  - título, descrição e canonical por página, mais Open Graph;
  - JSON-LD com ProfessionalService, WebSite, FAQPage, Service e BreadcrumbList;
  - sitemap e `robots.txt` liberando buscadores e IAs;
  - `/llms.txt`, gerado a partir dos mesmos dados das páginas.
- Para rodar localmente: `npm ci && npm run dev`. A Vercel publica a cada push na `main` (veja o `vercel.json`).
