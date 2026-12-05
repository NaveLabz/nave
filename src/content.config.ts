// Coleções de conteúdo. O blog é Markdown em src/content/blog/<slug>.md; o nome do arquivo é o endereço.
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    titulo: z.string().max(90),               // h1 e <title>
    descricao: z.string().min(70).max(165),   // meta description e resumo na lista
    publicado: z.coerce.date(),
    atualizado: z.coerce.date().optional(),
    autor: z.string().default("Aridan Pantoja"),
    tema: z.string(),                         // uma palavra: Google, WhatsApp, Sites, Cardápio…
    rascunho: z.boolean().default(false),     // true: não publica
  }),
});

export const collections = { blog };
