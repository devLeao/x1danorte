// Notícias do X1 da Norte.
//
// Como publicar uma notícia nova:
// 1. Copie um item da lista abaixo e troque o `slug` (ele vira o endereço da página).
// 2. Preencha titulo, resumo, data (formato AAAA-MM-DD) e o conteudo.
// 3. Enquanto estiver escrevendo, deixe `rascunho: true` — a notícia não aparece
//    no site nem no Google. Quando estiver pronta, apague essa linha.
//
// IMPORTANTE: as notícias das edições 1, 2 e 3 estão como rascunho porque
// faltam os dados reais (datas, placares, local). Preencha antes de publicar.

export type Bloco =
  | { tipo: "paragrafo"; texto: string }
  | { tipo: "subtitulo"; texto: string }
  | { tipo: "lista"; itens: string[] }
  | { tipo: "destaque"; texto: string };

export type Noticia = {
  slug: string;
  titulo: string;
  resumo: string;
  /** Data de publicação, AAAA-MM-DD. */
  data: string;
  /** Preencha quando editar uma notícia já publicada. */
  atualizadaEm?: string;
  categoria: "Edição" | "Resultados" | "Card" | "Atletas" | "Anúncio";
  edicao?: number;
  imagem?: string;
  imagemAlt?: string;
  /** Rascunho não aparece na listagem, no sitemap nem no Google. */
  rascunho?: boolean;
  conteudo: Bloco[];
};

export const noticias: Noticia[] = [
  {
    slug: "4a-edicao-x1-da-norte-01-11-2026",
    titulo: "4ª edição do X1 da Norte é marcada para 1º de novembro",
    resumo:
      "A próxima edição da liga já tem data confirmada. Cinturões do Rei e da Rainha da Norte em jogo, com card em construção e chamadas abertas.",
    data: "2026-09-22",
    categoria: "Anúncio",
    edicao: 4,
    imagem: "/confrontos/reidanorte.jpeg",
    imagemAlt: "Vitinho, atual Rei da Norte, com o cinturão",
    conteudo: [
      {
        tipo: "paragrafo",
        texto:
          "O X1 da Norte já tem data para a sua quarta edição: 1º de novembro de 2026, um domingo. A liga de X1 e X2 de futebol de Belo Horizonte volta com os dois cinturões em jogo — o do Rei da Norte e o da Rainha da Norte — e com o card ainda em construção.",
      },
      {
        tipo: "destaque",
        texto: "4ª edição do X1 da Norte — domingo, 1º de novembro de 2026.",
      },
      { tipo: "subtitulo", texto: "Os donos dos cinturões" },
      {
        tipo: "paragrafo",
        texto:
          "Vitinho chega para a edição como Rei da Norte, dono do posto máximo da liga. No feminino, Rafaela defende o título de Rainha da Norte, conquistado na Arena Águia Dourada em cima de Maiza pelo placar de 4x1.",
      },
      {
        tipo: "paragrafo",
        texto:
          "Os dois títulos só mudam de mão dentro da quadra. Quem quiser o cinturão precisa entrar no card e provar no jogo.",
      },
      { tipo: "subtitulo", texto: "Como entrar no card" },
      {
        tipo: "paragrafo",
        texto:
          "As chamadas para a quarta edição estão abertas. Para se candidatar a uma vaga, o caminho é um só: gravar um vídeo com o desafio, publicar no Instagram marcando o perfil @x1_danorte e dizer o nome do jogador que se quer enfrentar. Também dá para chamar direto na DM.",
      },
      {
        tipo: "lista",
        itens: [
          "Grave o vídeo com a chamada",
          "Publique no Instagram marcando @x1_danorte",
          "Diga quem você quer enfrentar",
          "Ou chame a organização direto na DM",
        ],
      },
      { tipo: "subtitulo", texto: "O que ainda vem por aí" },
      {
        tipo: "paragrafo",
        texto:
          "Local, horário e o card completo de duelos serão divulgados nas próximas semanas, aqui e no Instagram da liga. Esta página é atualizada a cada confirmação.",
      },
    ],
  },

  // ------------------------------------------------------------------
  // RASCUNHOS — preencher com os dados reais antes de publicar.
  // Apague a linha `rascunho: true` quando a notícia estiver pronta.
  // ------------------------------------------------------------------
  {
    slug: "3a-edicao-x1-da-norte-resumo",
    titulo: "3ª edição do X1 da Norte: como foi",
    resumo:
      "Retrospecto completo da terceira edição da liga — os duelos, os resultados e o que ficou decidido na quadra.",
    data: "2026-07-01",
    categoria: "Edição",
    edicao: 3,
    rascunho: true,
    conteudo: [
      {
        tipo: "paragrafo",
        texto:
          "PREENCHER: abertura com data, local e o clima da noite. Duas ou três frases dizendo o que essa edição teve de mais marcante.",
      },
      { tipo: "subtitulo", texto: "Os duelos" },
      {
        tipo: "paragrafo",
        texto: "PREENCHER: lista dos confrontos e como cada um se desenrolou.",
      },
      { tipo: "subtitulo", texto: "Resultados" },
      {
        tipo: "lista",
        itens: [
          "PREENCHER: Jogador x Jogador — placar",
          "PREENCHER: Jogador x Jogador — placar",
        ],
      },
      { tipo: "subtitulo", texto: "O que ficou" },
      {
        tipo: "paragrafo",
        texto: "PREENCHER: quem saiu com o cinturão e o que muda para a próxima edição.",
      },
    ],
  },
  {
    slug: "2a-edicao-x1-da-norte-resumo",
    titulo: "2ª edição do X1 da Norte: como foi",
    resumo:
      "Retrospecto completo da segunda edição da liga — os duelos, os resultados e o que ficou decidido na quadra.",
    data: "2026-06-01",
    categoria: "Edição",
    edicao: 2,
    rascunho: true,
    conteudo: [
      {
        tipo: "paragrafo",
        texto:
          "PREENCHER: abertura com data, local e o clima da noite. Duas ou três frases dizendo o que essa edição teve de mais marcante.",
      },
      { tipo: "subtitulo", texto: "Os duelos" },
      {
        tipo: "paragrafo",
        texto: "PREENCHER: lista dos confrontos e como cada um se desenrolou.",
      },
      { tipo: "subtitulo", texto: "Resultados" },
      {
        tipo: "lista",
        itens: [
          "PREENCHER: Jogador x Jogador — placar",
          "PREENCHER: Jogador x Jogador — placar",
        ],
      },
      { tipo: "subtitulo", texto: "O que ficou" },
      {
        tipo: "paragrafo",
        texto: "PREENCHER: quem saiu com o cinturão e o que muda para a próxima edição.",
      },
    ],
  },
  {
    slug: "1a-edicao-x1-da-norte-resumo",
    titulo: "1ª edição do X1 da Norte: onde tudo começou",
    resumo:
      "A estreia da liga: como nasceu o X1 da Norte, quem entrou na primeira quadra e o que ficou dessa primeira noite.",
    data: "2026-05-01",
    categoria: "Edição",
    edicao: 1,
    rascunho: true,
    conteudo: [
      {
        tipo: "paragrafo",
        texto:
          "PREENCHER: como surgiu a ideia do X1 da Norte, quem organizou e o que se queria com a primeira edição.",
      },
      { tipo: "subtitulo", texto: "A primeira quadra" },
      {
        tipo: "paragrafo",
        texto: "PREENCHER: data, local, quantos jogadores e o clima da estreia.",
      },
      { tipo: "subtitulo", texto: "Resultados" },
      {
        tipo: "lista",
        itens: [
          "PREENCHER: Jogador x Jogador — placar",
          "PREENCHER: Jogador x Jogador — placar",
        ],
      },
      { tipo: "subtitulo", texto: "O que ficou" },
      {
        tipo: "paragrafo",
        texto: "PREENCHER: o que a primeira edição deixou como base para as seguintes.",
      },
    ],
  },
];

/** Notícias publicadas, da mais recente para a mais antiga. */
export const noticiasPublicadas = noticias
  .filter((noticia) => !noticia.rascunho)
  .sort((a, b) => b.data.localeCompare(a.data));

export function getNoticia(slug: string): Noticia | undefined {
  return noticias.find((noticia) => noticia.slug === slug);
}

export function formatarData(data: string): string {
  return new Date(`${data}T12:00:00-03:00`).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}
