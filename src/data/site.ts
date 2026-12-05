// Tudo o que o site diz sobre a Nave Labz vem daqui. Fontes: o site anterior (navelabz.com.br, lido em 2026-12-03),
// config/empresa.yaml e config/precos.yaml do rig (prazos e o que cada serviço inclui; os preços ficam fora do site).
import type { ImageMetadata } from "astro";
import castanhalon from "../assets/projetos/castanhalon.png";
import clinica from "../assets/projetos/clinica-layse-felix.webp";
import camile from "../assets/projetos/profa-camile-medeiros.png";
import krcod from "../assets/projetos/krcod.png";
import fCamile from "../assets/depoimentos/camile-medeiros.webp";
import fFabiana from "../assets/depoimentos/fabiana-macedo.webp";
import fLucas from "../assets/depoimentos/lucas-botelho.webp";
import mSabor from "../assets/modelos/sabor.png";
import mSorriso from "../assets/modelos/sorriso.png";
import mNavalha from "../assets/modelos/navalha.png";
import mBela from "../assets/modelos/bela.png";
import mForca from "../assets/modelos/forca.png";
import mPatas from "../assets/modelos/patas.png";
import mOficina from "../assets/modelos/oficina.png";
import mLex from "../assets/modelos/lex.png";
import mVitrine from "../assets/modelos/vitrine.png";
import mLar from "../assets/modelos/lar.png";

export const SITE = {
  nome: "Nave Labz",
  url: "https://navelabz.com.br",
  cidade: "Castanhal",
  uf: "PA",
  estado: "Pará",
  instagram: "https://www.instagram.com/navelabz/",
  instagramUsuario: "@navelabz",
  // WhatsApp da Nave (o mesmo que atende os clientes); o botão abre a conversa com a mensagem pronta
  whatsapp: "559192380153",
  contato: "https://wa.me/559192380153?text=" + encodeURIComponent("Olá! Vim pelo site da Nave Labz e quero um orçamento."),
  // o Direct do Instagram continua como segundo canal
  instagramContato: "https://ig.me/m/navelabz",
  fundadores: [
    { nome: "Aridan Pantoja", linkedin: "https://www.linkedin.com/in/aridanpantoja/" },
    { nome: "Karol Wojtyla", linkedin: "https://www.linkedin.com/in/karolwojtyla/" },
  ],
  regiao: ["Castanhal", "Santa Izabel do Pará", "Inhangapi", "São Francisco do Pará", "Igarapé-Açu", "Santa Maria do Pará"],
  descricao:
    "A Nave Labz é um estúdio de desenvolvimento de sites de Castanhal (PA) que cria sites, landing pages, cardápios digitais com pedido pelo WhatsApp e sistemas simples para negócios locais.",
};

export type Servico = {
  slug: string; nome: string; curto: string; titulo: string; tituloSeo: string; meta: string; descricao: string; para: string[];
  inclui: string[]; prazo: string; prazoDias: number; detalhes: { t: string; d: string }[]; faq: { q: string; a: string }[];
};

export const SERVICOS: Servico[] = [
  {
    slug: "landing-page",
    nome: "Landing page",
    curto: "Uma página só, direta, com tudo o que o cliente precisa para te chamar no WhatsApp.",
    titulo: "Landing page para negócio local",
    tituloSeo: "Landing page em Castanhal (PA) | Nave Labz",
    meta: "Landing page para negócio local de Castanhal e região: fotos, avaliações, mapa, horário e botão do WhatsApp. Pronta em 3 dias úteis.",
    descricao:
      "Uma página com o que o seu cliente procura antes de comprar: o que você faz, fotos, avaliações, horário, endereço no mapa e o botão do WhatsApp.",
    para: ["Quem só tem Instagram e quer aparecer no Google", "Quem precisa de um link para colocar na bio e no Google Maps", "Quem quer começar rápido"],
    inclui: ["Página única feita para o celular", "Botão de WhatsApp em todas as seções", "Mapa, endereço e horário de funcionamento", "Domínio .com.br e hospedagem no primeiro ano", "Até 2 rodadas de ajuste antes de publicar"],
    prazo: "3 dias úteis",
    prazoDias: 3,
    detalhes: [
      { t: "Feita para quem chega pelo celular", d: "A maior parte de quem procura um negócio na cidade faz isso pelo celular. A página é pensada primeiro para a tela pequena: texto curto, botões grandes e carregamento rápido no 4G." },
      { t: "Encontrada no Google", d: "Título, descrição e dados estruturados com o nome, o ramo, o endereço e o horário do negócio, para o Google e os assistentes de IA entenderem quem você é e onde fica." },
      { t: "Pronta para o link da bio", d: "Um endereço próprio (seunegocio.com.br) para pôr no Instagram, no Google Maps, no cartão e na fachada." },
    ],
    faq: [
      { q: "Qual a diferença entre landing page e site institucional?", a: "A landing page é uma página só, com tudo o que o cliente precisa para decidir e chamar no WhatsApp. O site institucional tem várias páginas (serviços, sobre, blog ou portfólio) para quem precisa explicar mais coisas." },
      { q: "Preciso mandar as fotos e os textos?", a: "Ajuda muito, mas não é obrigatório. A gente monta a primeira versão com o que o negócio já publica (Google, Instagram) e você ajusta o que quiser." },
    ],
  },
  {
    slug: "cardapio-digital",
    nome: "Cardápio e catálogo digital",
    curto: "O cliente escolhe os itens no celular e o pedido chega pronto no seu WhatsApp.",
    titulo: "Cardápio digital e catálogo com pedido pelo WhatsApp",
    tituloSeo: "Cardápio digital com pedido no WhatsApp | Nave Labz",
    meta: "Cardápio ou catálogo digital para negócios de Castanhal: o cliente monta o pedido e ele chega no seu WhatsApp, sem app e sem taxa por pedido.",
    descricao:
      "Um cardápio ou catálogo com fotos e preços que o cliente abre pelo link. Ele monta o pedido e a mensagem chega pronta no WhatsApp do negócio, sem aplicativo e sem taxa por pedido.",
    para: ["Restaurantes, lanchonetes, açaiterias e docerias", "Lojas que vendem pelo Instagram", "Quem cansou de mandar foto do cardápio um por um"],
    inclui: ["Cardápio ou catálogo com fotos, categorias e preços", "Pedido montado e enviado pelo WhatsApp", "Link próprio para a bio e o QR Code da mesa", "Domínio e hospedagem no primeiro ano"],
    prazo: "5 dias úteis",
    prazoDias: 5,
    detalhes: [
      { t: "Sem taxa por pedido", d: "O pedido vai direto para o seu WhatsApp. Não tem comissão de aplicativo de entrega no meio." },
      { t: "Fácil de atualizar", d: "Mudou um preço ou acabou um item? A gente atualiza para você. No plano de manutenção, 1 alteração por mês já está inclusa." },
      { t: "Funciona no QR Code", d: "O mesmo link vai na mesa, no balcão, no panfleto e na bio do Instagram." },
    ],
    faq: [
      { q: "O cliente precisa baixar algum aplicativo?", a: "Não. O cardápio abre no navegador do celular e o pedido segue pelo WhatsApp que ele já usa." },
      { q: "Vocês cobram porcentagem dos pedidos?", a: "Não. O pedido chega direto no seu WhatsApp e não passa por nenhuma plataforma que cobre comissão." },
    ],
  },
  {
    slug: "site-institucional",
    nome: "Site institucional",
    curto: "Até 5 páginas para apresentar serviços, equipe, portfólio ou blog com calma.",
    titulo: "Site institucional para empresas e profissionais",
    tituloSeo: "Site institucional em Castanhal (PA) | Nave Labz",
    meta: "Site institucional de até 5 páginas para clínicas, escritórios, construtoras e profissionais de Castanhal e região. Pronto em 10 dias úteis.",
    descricao:
      "Um site com várias páginas para quem precisa explicar mais: serviços em detalhe, equipe, portfólio, blog e formas de contato. Bom para clínicas, escritórios, construtoras e profissionais liberais.",
    para: ["Clínicas, consultórios e escritórios", "Construtoras e imobiliárias", "Profissionais que vivem de indicação e precisam passar confiança"],
    inclui: ["Até 5 páginas", "Blog ou portfólio", "Integração com as redes sociais", "Domínio e hospedagem no primeiro ano"],
    prazo: "10 dias úteis",
    prazoDias: 10,
    detalhes: [
      { t: "Uma página para cada serviço", d: "Cada serviço com a sua página ajuda o Google a mostrar o seu site para quem procura exatamente aquilo na sua cidade." },
      { t: "Confiança antes do primeiro contato", d: "Equipe, registro profissional, avaliações reais e fotos do lugar. O cliente chega na conversa já sabendo com quem está falando." },
      { t: "Blog ou portfólio", d: "Um espaço para mostrar trabalhos feitos ou responder as perguntas que os clientes sempre fazem." },
    ],
    faq: [
      { q: "Posso ter um blog?", a: "Pode. O site institucional inclui blog ou portfólio, à sua escolha." },
      { q: "Quantas páginas cabem?", a: "Até 5 páginas. Se precisar de mais, a gente conversa e monta um projeto sob medida." },
    ],
  },
  {
    slug: "loja-virtual-e-sistemas",
    nome: "Loja virtual e sistemas",
    curto: "Loja online, agendamento, painel de pedidos: feito sob medida para o seu processo.",
    titulo: "Loja virtual e sistemas sob medida",
    tituloSeo: "Loja virtual e sistemas sob medida | Nave Labz",
    meta: "Loja virtual, agendamento online, painel de pedidos ou sistema simples para negócios de Castanhal, com escopo escrito antes de começar.",
    descricao:
      "Para quando o negócio precisa de mais que uma vitrine: loja virtual com carrinho, agendamento online, painel de pedidos ou um sistema interno simples, com painel para você gerenciar.",
    para: ["Lojas que querem vender online", "Negócios com agenda cheia (clínicas, salões, arenas)", "Empresas que controlam pedidos em papel ou planilha"],
    inclui: ["Escopo escrito antes de começar", "Loja virtual ou sistema sob medida (agendamento, pedidos, painel)", "Painel de gerenciamento"],
    prazo: "cerca de 25 dias úteis",
    prazoDias: 25,
    detalhes: [
      { t: "Escopo antes de tudo", d: "Antes de começar, a gente escreve o que o sistema faz, tela por tela. Você aprova e sabe exatamente o que vai receber." },
      { t: "Do tamanho do seu negócio", d: "Sem pagar por recurso que ninguém usa. O sistema faz o que o seu processo precisa e cresce quando você precisar." },
      { t: "Você no controle", d: "Painel para cadastrar produtos, ver pedidos e acompanhar a agenda, sem depender de ninguém para o dia a dia." },
    ],
    faq: [
      { q: "Quanto tempo leva?", a: "Depende do escopo. Uma loja ou sistema simples fica pronto em cerca de 25 dias úteis depois do escopo aprovado." },
      { q: "Vocês fazem integração com pagamento?", a: "Fazemos o que o escopo pedir. A gente define junto na conversa inicial e coloca no escopo escrito." },
    ],
  },
];

export type Projeto = { nome: string; ramo: string; descricao: string; url?: string; img: ImageMetadata; nota?: string };
export const PROJETOS: Projeto[] = [
  { nome: "CastanhalOn", ramo: "Guia da cidade · Castanhal Online", descricao: "Sistema feito para o Castanhal Online (@castanhalonline), o perfil de notícias da cidade com mais de 160 mil seguidores no Instagram: guia dos estabelecimentos de Castanhal por categoria, busca, página de cada parceiro e promoções exclusivas.", url: "https://castanhalon.com.br/", img: castanhalon },
  { nome: "Professora Camile Medeiros", ramo: "Educação", descricao: "Site da professora com aulas de reforço para o Ensino Fundamental e alfabetização: serviços, horários, avaliações e contato.", url: "https://profacamilemedeiros.com.br/", img: camile },
  { nome: "Clínica Layse Félix", ramo: "Saúde", descricao: "Site da clínica de pilates, fisioterapia e medicina do trabalho.", img: clinica, nota: "Projeto entregue; o site não está mais no ar." },
  { nome: "KRCOD", ramo: "Projeto próprio", descricao: "Ferramenta da Nave Labz para criar e personalizar QR Codes, feita para desenvolvedores e designers.", url: "https://krcod.com/", img: krcod },
];

export const DEPOIMENTOS = [
  { autor: "Camile Medeiros", cargo: "Professora, Profa. Camile Medeiros", foto: fCamile, texto: "A Nave ofereceu um serviço de extrema qualidade, possibilitando a facilidade e acessibilidade através do site produzido para o meu perfil. Recomendo para quem quer ampliar o seu negócio com qualidade e eficácia." },
  { autor: "Fabiana Macedo", cargo: "CEO e cofundadora, Local MKT", foto: fFabiana, texto: "Impecável! Surpreendeu todas as expectativas. A Nave foi muito prestativa, flexível e pontual com muito bom gosto. A entrega ficou perfeita, de forma muito organizada. Recomendo fortemente." },
  { autor: "Lucas Botelho", cargo: "CEO e cofundador, Agência Zion Web", foto: fLucas, texto: "Muito bom mesmo! Maravilhoso o serviço prestado pela Nave. Com certeza voltaremos a trabalhar juntos no futuro!" },
];

// telas de exemplo dos modelos que a Nave adapta para cada negócio (nomes e números fictícios)
export const MODELOS: { ramo: string; img: ImageMetadata; servico: string }[] = [
  { ramo: "Açaiteria e restaurante", img: mSabor, servico: "cardapio-digital" },
  { ramo: "Clínica odontológica", img: mSorriso, servico: "site-institucional" },
  { ramo: "Barbearia", img: mNavalha, servico: "landing-page" },
  { ramo: "Salão de beleza", img: mBela, servico: "landing-page" },
  { ramo: "Arena e academia", img: mForca, servico: "landing-page" },
  { ramo: "Pet shop", img: mPatas, servico: "landing-page" },
  { ramo: "Oficina mecânica", img: mOficina, servico: "landing-page" },
  { ramo: "Advocacia", img: mLex, servico: "site-institucional" },
  { ramo: "Loja de roupas", img: mVitrine, servico: "cardapio-digital" },
  { ramo: "Construtora e imobiliária", img: mLar, servico: "site-institucional" },
];

export const PASSOS = [
  { t: "Conversa", d: "Você conta pelo WhatsApp o que o seu negócio faz e o que precisa. A gente responde com uma proposta clara, com prazo e o que está incluso." },
  { t: "Prévia", d: "A gente monta uma prévia do site com as informações reais do seu negócio. Você vê como fica antes de fechar." },
  { t: "Ajustes", d: "Você pede as mudanças no texto, nas fotos e nas cores antes de publicar. Na landing page são até 2 rodadas; nos outros serviços, o que está incluso fica escrito na proposta." },
  { t: "No ar", d: "Registramos o domínio, publicamos o site e deixamos o link pronto para o Instagram, o Google Maps e o cartão." },
];

export const INCLUSO = [
  { t: "Domínio e hospedagem", d: "Endereço .com.br e hospedagem no primeiro ano já configurados na landing page, no cardápio e no site institucional." },
  { t: "Feito para o celular", d: "Pensado primeiro para a tela pequena, rápido mesmo no 4G." },
  { t: "Pronto para o Google", d: "Título, descrição, mapa do site e dados estruturados do negócio." },
  { t: "Botão de WhatsApp", d: "O cliente chama você com um toque, de qualquer parte da página." },
  { t: "Design do seu negócio", d: "Cores, fotos e textos do seu negócio, não um modelo genérico." },
  { t: "Suporte depois", d: "Ajustes e manutenção depois da entrega, pelo WhatsApp." },
];

export const FAQ = [
  { q: "Quanto tempo leva para criar um site?", a: "Depende do tipo: uma landing page fica pronta em 3 dias úteis, um cardápio digital em 5, um site institucional em 10 e uma loja virtual ou sistema em cerca de 25 dias úteis depois do escopo aprovado." },
  { q: "Quanto custa um site?", a: "Depende do que o seu negócio precisa. Manda uma mensagem no WhatsApp contando o que você faz e a gente responde com uma proposta com valor, prazo e o que está incluso." },
  { q: "Como funciona o pagamento?", a: "Pelo Pix: metade para começar e a outra metade na entrega. O valor e o parcelamento ficam escritos na proposta." },
  { q: "Preciso ter domínio e hospedagem antes de contratar?", a: "Não. Na landing page, no cardápio digital e no site institucional, o domínio .com.br e a hospedagem do primeiro ano já vêm inclusos e a gente cuida do registro e da configuração. Na loja virtual e nos sistemas, isso entra no escopo escrito." },
  { q: "Posso pedir mudanças no design?", a: "Pode. Antes de publicar você pede ajustes no texto, nas fotos e nas cores para o site ficar do jeito que você imaginou. Na landing page são até 2 rodadas; nos outros serviços, o número de rodadas fica escrito na proposta." },
  { q: "Vocês dão suporte depois da entrega?", a: "Sim. Depois da entrega a gente continua cuidando do site: hospedagem, domínio, certificado de segurança e pequenas alterações de conteúdo pelo plano de manutenção." },
  { q: "Vocês atendem fora de Castanhal?", a: "Sim. A Nave Labz é de Castanhal e atende negócios de toda a região, como Santa Izabel do Pará, Inhangapi, São Francisco do Pará, Igarapé-Açu e Santa Maria do Pará, e também clientes de outras cidades, tudo pelo WhatsApp e pelo Instagram." },
  { q: "Quem faz sites em Castanhal?", a: "A Nave Labz é um estúdio de desenvolvimento de sites de Castanhal, no Pará. Faz landing pages, sites institucionais, cardápios digitais com pedido pelo WhatsApp, lojas virtuais e sistemas para negócios locais, e mostra uma prévia com os dados do seu negócio antes de fechar." },
  { q: "A Nave Labz faz sites para outras cidades do Pará?", a: "Faz. A Nave Labz é de Castanhal e atende negócios de todo o Pará e de outros estados a distância: a conversa, a prévia, os ajustes e a entrega são feitos pelo WhatsApp, sem precisar de reunião presencial." },
  { q: "Meu site vai aparecer no Google?", a: "O site sai preparado para o Google: título e descrição de cada página, mapa do site, dados estruturados com nome, endereço e horário, e carregamento rápido. A posição na busca depende também da concorrência e do perfil do negócio no Google, que a gente ajuda a ligar ao site." },
];
