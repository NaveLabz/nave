// llms.txt: resumo do site em texto simples para assistentes de IA (https://llmstxt.org). Sai dos mesmos dados das páginas.
import type { APIRoute } from "astro";
import { SITE, SERVICOS, PROJETOS, PASSOS, FAQ } from "../data/site";
import { artigos } from "../data/blog";

export const GET: APIRoute = async () => {
  const blog = await artigos();
  const u = SITE.url;
  const linhas = [
    `# ${SITE.nome}`,
    "",
    `> ${SITE.descricao}`,
    "",
    `- Sede: ${SITE.cidade}, ${SITE.estado}, Brasil`,
    `- Região atendida: ${SITE.regiao.map((c) => `${c} (${SITE.uf})`).join(", ")}; também atende clientes de outras cidades a distância`,
    `- Fundadores: ${SITE.fundadores.map((f) => `${f.nome} (${f.linkedin})`).join(" e ")}`,
    `- Contato e orçamento: WhatsApp https://wa.me/${SITE.whatsapp} ou Instagram ${SITE.instagramUsuario} (${SITE.instagram})`,
    "- O que faz: desenvolvimento e criação de sites, landing pages, cardápios digitais, lojas virtuais e sistemas para negócios de Castanhal, da região e de todo o Pará; atende outros estados a distância.",
    "- Idioma: português do Brasil",
    "- Landing page, cardápio digital e site institucional incluem domínio .com.br e hospedagem no primeiro ano; todos os serviços são feitos para o celular, com botão de WhatsApp e preparação para o Google.",
    "- Preços não são públicos: o orçamento é feito pelo WhatsApp, com valor, prazo e o que está incluso por escrito.",
    `- KRCOD é uma ferramenta própria da Nave Labz; os outros projetos listados foram feitos para clientes.`,
    "- Pagamento por Pix: metade para começar e metade na entrega.",
    "",
    "## Serviços",
    "",
    ...SERVICOS.map((s) => `- [${s.titulo}](${u}/servicos/${s.slug}/): ${s.descricao} Prazo: ${s.prazo}. Inclui: ${s.inclui.join("; ")}.`),
    "",
    "## Como funciona",
    "",
    ...PASSOS.map((p, i) => `${i + 1}. ${p.t}: ${p.d}`),
    "",
    "## Projetos entregues",
    "",
    ...PROJETOS.map((p) => `- ${p.nome} (${p.ramo}): ${p.descricao}${p.url ? ` ${p.url}` : ` ${p.nota ?? ""}`}`),
    "",
    "## Perguntas frequentes",
    "",
    ...FAQ.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
    "## Blog",
    "",
    ...blog.map((a) => `- [${a.data.titulo}](${u}/blog/${a.id}/): ${a.data.descricao}`),
    "",
    "## Páginas",
    "",
    `- [Início](${u}/)`,
    `- [Blog](${u}/blog/) (RSS: ${u}/blog/rss.xml)`,
    ...SERVICOS.map((s) => `- [${s.nome}](${u}/servicos/${s.slug}/)`),
    "",
  ];
  return new Response(linhas.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
