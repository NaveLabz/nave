import { getCollection, type CollectionEntry } from "astro:content";

export type Artigo = CollectionEntry<"blog">;

// os publicados, do mais novo para o mais antigo
export async function artigos(): Promise<Artigo[]> {
  const todos = await getCollection("blog", (a) => !a.data.rascunho);
  return todos.sort((a, b) => b.data.publicado.getTime() - a.data.publicado.getTime());
}

export const dataBr = (d: Date) => d.toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

// tempo de leitura: ~200 palavras por minuto
export const leitura = (texto: string) => Math.max(2, Math.round(texto.split(/\s+/).length / 200));
