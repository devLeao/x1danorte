// Notícias do X1 da Norte.
//
// Como publicar uma notícia nova:
// 1. Copie um item da lista abaixo e troque o `slug` (ele vira o endereço da página).
// 2. Preencha titulo, resumo, data (formato AAAA-MM-DD) e o conteudo.
// 3. Enquanto estiver escrevendo, deixe `rascunho: true` — a notícia não aparece
//    no site nem no Google. Quando estiver pronta, apague essa linha.
//
// As datas das edições 1, 2 e 3 são aproximadas: ajuste para as datas reais.

export type Bloco =
  | { tipo: "paragrafo"; texto: string }
  | { tipo: "subtitulo"; texto: string }
  | { tipo: "lista"; itens: string[] }
  | { tipo: "destaque"; texto: string }
  | { tipo: "placar"; casa: string; visitante: string; resultado: string; nota?: string }
  | { tipo: "foto"; src: string; alt: string; legenda?: string };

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
    slug: "liga-x1-minas-gerais-2027",
    titulo: "Liga X1 Minas Gerais: 5 cidades, Super X1 e R$ 4.000 para o rei de 2027",
    resumo:
      "O X1 da Norte lança a Liga X1 MG, um circuito com etapas em Vespasiano, Santa Luzia, Betim, Venda Nova e Belo Horizonte. Os 8 melhores decidem o título no Super X1, em novembro.",
    data: "2027-01-01",
    categoria: "Anúncio",
    imagem: "/noticias/liga-x1-mg-capa.jpg",
    imagemAlt: "Logo da Liga X1 Minas Gerais ao lado do cinturão de campeão",
    conteudo: [
      {
        tipo: "paragrafo",
        texto:
          "2026 foi só o começo. Depois de quatro edições e mais de 1 milhão de visualizações no Instagram, o X1 da Norte lança em 2027 a Liga X1 Minas Gerais: um campeonato que roda o ano inteiro, passa por cinco cidades e termina com uma grande final entre os melhores de cada etapa.",
      },
      { tipo: "subtitulo", texto: "As 5 etapas" },
      {
        tipo: "lista",
        itens: [
          "Março — Vespasiano, realização X1 da Norte",
          "Abril — Santa Luzia, realização X1 da Norte",
          "Junho — Betim, realização Betim X1",
          "Julho — Venda Nova, realização X1 da Norte",
          "Setembro — Belo Horizonte, realização X1 da BK",
        ],
      },
      {
        tipo: "foto",
        src: "/noticias/liga-x1-mg-etapas.jpg",
        alt: "Arte com as cinco etapas da Liga X1 MG e quem organiza cada uma",
        legenda: "As etapas de 2027 e quem organiza cada uma.",
      },
      {
        tipo: "paragrafo",
        texto:
          "A liga nasce junto com X1 parceiros: o Betim X1 organiza a etapa de Betim e o X1 da BK, a de Belo Horizonte. Todas seguem o mesmo formato e valem vaga para a final.",
      },
      { tipo: "subtitulo", texto: "Como funciona cada etapa" },
      {
        tipo: "paragrafo",
        texto:
          "Cada etapa reúne 8 atletas em mata-mata, sempre aos sábados, a partir das 19h, em três sábados seguidos: quartas de final no primeiro, semifinal no segundo e a grande final no terceiro, com troféu para o campeão. Assim ninguém joga mais de uma partida valendo na mesma noite. Cada etapa tem ainda um sábado reserva, em caso de chuva.",
      },
      { tipo: "subtitulo", texto: "Super X1: a final da temporada" },
      {
        tipo: "paragrafo",
        texto:
          "Os 8 melhores da temporada se classificam para o Super X1, em novembro, disputado no mesmo formato: quartas, semi e final em três sábados. Quem se classifica não paga inscrição.",
      },
      {
        tipo: "lista",
        itens: [
          "Vespasiano: campeão e vice (2 vagas)",
          "Santa Luzia: campeão e vice (2 vagas)",
          "Betim: campeão e vice (2 vagas)",
          "Venda Nova: campeão (1 vaga)",
          "Belo Horizonte: campeão (1 vaga)",
        ],
      },
      {
        tipo: "foto",
        src: "/noticias/liga-x1-mg-super-x1.jpg",
        alt: "Arte com as vagas de cada cidade no Super X1",
        legenda: "As 8 vagas do Super X1.",
      },
      {
        tipo: "destaque",
        texto: "O campeão do Super X1 leva R$ 4.000 e o cinturão de rei da Liga X1 MG.",
      },
      { tipo: "subtitulo", texto: "Todos os jogos ao vivo" },
      {
        tipo: "paragrafo",
        texto:
          "Todas as partidas das cinco etapas e do Super X1 serão transmitidas ao vivo no YouTube da Zona Mista TV, com placar na tela, replay dos lances e narração.",
      },
      { tipo: "subtitulo", texto: "Inscrições" },
      {
        tipo: "paragrafo",
        texto:
          "As inscrições abrem em breve, começando pela etapa de Vespasiano. Siga o @x1_danorte e ative as notificações para não perder a abertura.",
      },
    ],
  },
  {
    slug: "4a-edicao-x1-da-norte-resultados",
    titulo: "4ª edição: Marlin é o novo Rei da Norte e Iza assume o trono feminino",
    resumo:
      "Na Arena Palestra, o cinturão masculino vago ganhou dono, o feminino trocou de mãos e o X2 coroou campeões entre os influenciadores e no juvenil.",
    data: "2026-11-02",
    categoria: "Resultados",
    edicao: 4,
    imagem: "/noticias/edicao4-entrada-fumaca.jpg",
    imagemAlt: "Atletas da 4ª edição alinhados na entrada, com fumaça verde",
    conteudo: [
      {
        tipo: "paragrafo",
        texto:
          "A quarta edição do X1 da Norte aconteceu no domingo, 1º de novembro de 2026, na Arena Palestra, no bairro Santa Mônica, em Belo Horizonte. Foi a edição dos títulos novos: o cinturão masculino, que estava vago, ganhou dono, e o feminino mudou de mãos.",
      },
      {
        tipo: "foto",
        src: "/noticias/edicao4-atletas-alinhados.jpg",
        alt: "Atletas alinhados no centro da quadra antes dos jogos",
        legenda: "A entrada dos atletas, com fumaça e o pórtico da Gás Mauro ao fundo.",
      },

      { tipo: "subtitulo", texto: "Rei da Norte: Marlin" },
      {
        tipo: "paragrafo",
        texto:
          "Com a saída de Victor, o trono masculino entrou em disputa aberta pela primeira vez na história da liga. Marlin foi quem saiu da Arena Palestra com o cinturão na cintura e o troféu nas mãos: é o novo Rei da Norte.",
      },
      {
        tipo: "foto",
        src: "/noticias/edicao4-marlin-rei.jpg",
        alt: "Marlin com o cinturão e o troféu de Rei da Norte",
        legenda: "Marlin, o novo Rei da Norte.",
      },

      { tipo: "subtitulo", texto: "Rainha da Norte: Iza" },
      {
        tipo: "paragrafo",
        texto:
          "No feminino, Iza é a nova Rainha da Norte e sucede Rafaela, campeã da terceira edição. O cinturão segue em jogo e quem quiser tirá-lo vai ter que ir buscar dentro da quadra.",
      },
      {
        tipo: "foto",
        src: "/noticias/edicao4-campeas.jpg",
        alt: "Campeãs da 4ª edição com os cinturões do X1 da Norte",
        legenda: "As campeãs da noite com os cinturões.",
      },

      { tipo: "subtitulo", texto: "X2: influenciadores e juvenil" },
      {
        tipo: "paragrafo",
        texto:
          "O X2 teve duas disputas. Entre os influenciadores, Tayla e Yanzin foram coroados Reis do X2. No juvenil, o título ficou com Riquelme e Gustavyn.",
      },
      {
        tipo: "foto",
        src: "/noticias/edicao4-x2-campeoes.jpg",
        alt: "Campeões do X2 com os cinturões e o troféu",
        legenda: "Os campeões do X2 com os cinturões.",
      },

      { tipo: "subtitulo", texto: "A festa na arquibancada" },
      {
        tipo: "paragrafo",
        texto:
          "A quarta edição teve clima de família: crianças, pais e torcedores passaram pelo painel de fotos, e os patrocinadores marcaram presença no uniforme e no pórtico de entrada.",
      },
      {
        tipo: "foto",
        src: "/noticias/edicao4-criancas-painel.jpg",
        alt: "Crianças posando em frente ao painel de patrocinadores",
        legenda: "A torcida mirim no painel de patrocinadores.",
      },
      {
        tipo: "foto",
        src: "/noticias/edicao4-familias.jpg",
        alt: "Famílias com a camisa do X1 da Norte na quadra",
        legenda: "Famílias vestidas com a camisa do X1 da Norte.",
      },
      {
        tipo: "foto",
        src: "/noticias/edicao4-time-diogo-europa.jpg",
        alt: "Atletas e organização reunidos na quadra no fim da noite",
        legenda: "Atletas reunidos na quadra da Arena Palestra.",
      },
      {
        tipo: "destaque",
        texto: "A 5ª edição já está sendo preparada. A data sai primeiro no Instagram @x1_danorte.",
      },
    ],
  },

  {
    slug: "4a-edicao-x1-da-norte-01-11-2026",
    titulo: "4ª edição do X1 da Norte: 1º de novembro, na Arena Palestra",
    resumo:
      "A liga volta no dia 1º de novembro, das 16h às 20h, na Arena Palestra. Com o cinturão masculino vago e Rafaela defendendo o feminino, o card está em construção.",
    data: "2026-09-22",
    categoria: "Anúncio",
    edicao: 4,
    imagem: "/fundo2.jpg",
    imagemAlt: "Atletas do X1 da Norte",
    conteudo: [
      {
        tipo: "paragrafo",
        texto:
          "O X1 da Norte marcou a sua quarta edição para o dia 1º de novembro de 2026, um domingo, das 16h às 20h, na Arena Palestra, na R. Min. Oliveira Salazar, 1401, no bairro Santa Mônica, em Belo Horizonte. Depois de três edições, a liga chega a esta com uma novidade que muda tudo: o cinturão masculino está vago.",
      },
      {
        tipo: "destaque",
        texto: "4ª edição — domingo, 1º/11/2026, das 16h às 20h, na Arena Palestra, Santa Mônica, BH.",
      },
      { tipo: "subtitulo", texto: "O trono masculino está vazio" },
      {
        tipo: "paragrafo",
        texto:
          "Victor, que conquistou o cinturão na terceira edição ao vencer Macedo por 6x1, abriu mão do título. Com isso, a quarta edição passa a valer um cinturão sem dono — qualquer um que entrar no card pode sair de lá como o novo Rei da Norte.",
      },
      {
        tipo: "paragrafo",
        texto:
          "É a primeira vez na história da liga que o cinturão masculino entra em disputa aberta. Na prática, a fila do topo foi zerada.",
      },
      { tipo: "subtitulo", texto: "Rafaela defende o feminino" },
      {
        tipo: "paragrafo",
        texto:
          "No feminino a situação é outra. Rafaela segue como Rainha da Norte depois de vencer Maiza por 5x0 na terceira edição, num jogo em que foi superior do início ao fim. O cinturão dela continua em jogo e quem quiser tirá-lo precisa ir buscar dentro da quadra.",
      },
      { tipo: "subtitulo", texto: "Como entrar no card" },
      {
        tipo: "paragrafo",
        texto:
          "As chamadas para a quarta edição estão abertas. O caminho é um só: gravar um vídeo com o desafio, publicar no Instagram marcando o perfil @x1_danorte e dizer o nome de quem se quer enfrentar. Também dá para chamar direto na DM.",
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
      { tipo: "subtitulo", texto: "O que ainda vem" },
      {
        tipo: "paragrafo",
        texto:
          "O card completo de duelos e a disputa de pênaltis, que já virou tradição nas últimas duas edições, serão divulgados nas próximas semanas, aqui e no Instagram da liga. Esta página é atualizada a cada confirmação.",
      },
    ],
  },

  {
    slug: "victor-abre-mao-do-cinturao-rei-da-norte",
    titulo: "Victor abre mão do cinturão e o Rei da Norte fica sem dono",
    resumo:
      "Campeão na terceira edição depois de vencer Macedo por 6x1, Victor entregou o título. O cinturão masculino entra vago na 4ª edição.",
    data: "2026-09-20",
    categoria: "Atletas",
    imagem: "/noticias/edicao1-victor-vencedor.jpg",
    imagemAlt: "Victor acenando para o público em quadra",
    conteudo: [
      {
        tipo: "paragrafo",
        texto:
          "Victor não é mais o Rei da Norte. O atleta que conquistou o cinturão masculino na terceira edição, ao vencer Macedo por 6x1 num dos duelos mais aguardados da história da liga, decidiu abrir mão do título.",
      },
      {
        tipo: "paragrafo",
        texto:
          "A decisão deixa o posto máximo do X1 da Norte vago pela primeira vez. Nas três edições anteriores, o cinturão sempre teve dono: Marlon foi o primeiro Rei da Norte, na edição de estreia, e Victor assumiu o posto na terceira.",
      },
      {
        tipo: "destaque",
        texto: "Pela primeira vez, o cinturão masculino entra em disputa sem dono.",
      },
      { tipo: "subtitulo", texto: "O que muda na 4ª edição" },
      {
        tipo: "paragrafo",
        texto:
          "Com o título vago, a quarta edição deixa de ser uma defesa e passa a ser uma disputa aberta. Quem entrar no card do dia 1º de novembro, na Arena Palestra, briga por um cinturão que não pertence a ninguém.",
      },
      {
        tipo: "paragrafo",
        texto:
          "No feminino nada muda: Rafaela segue como Rainha da Norte e defende o cinturão conquistado em cima de Maiza.",
      },
    ],
  },

  {
    slug: "3a-edicao-x1-da-norte-resultados",
    titulo: "3ª edição: Victor bate Macedo e leva o cinturão, Rafaela atropela no feminino",
    resumo:
      "A maior edição até aqui teve os dois cinturões decididos, um X2 valendo R$ 2.000 e a pipoca de Mendigo nos pênaltis, que entregou o título a Lekão.",
    data: "2026-08-10",
    categoria: "Resultados",
    edicao: 3,
    imagem: "/noticias/edicao3-rafaela-campea.jpg",
    imagemAlt: "Rafaela com o cinturão de Rainha da Norte",
    conteudo: [
      {
        tipo: "paragrafo",
        texto:
          "A terceira edição do X1 da Norte foi a mais pesada da história da liga. Os dois cinturões foram decididos na mesma noite, teve X2 valendo R$ 2.000 e a disputa de pênaltis entregou uma das maiores viradas já vistas na competição.",
      },

      { tipo: "subtitulo", texto: "Cinturão masculino: Victor x Macedo" },
      {
        tipo: "paragrafo",
        texto:
          "Depois de muita provocação e treta entre os dois, Victor e Macedo entraram em quadra com R$ 3.500 de cada lado na mesa. Não teve jogo. Victor abriu 4x1 ainda no primeiro tempo e ampliou para 6x1 no segundo, levando o dinheiro todo e o cinturão para casa.",
      },
      {
        tipo: "placar",
        casa: "Victor",
        visitante: "Macedo",
        resultado: "6 x 1",
        nota: "Valendo o cinturão masculino e R$ 3.500 de cada lado",
      },
      {
        tipo: "foto",
        src: "/noticias/edicao3-victor-x-macedo.jpg",
        alt: "Jogadores em quadra antes do duelo pelo cinturão masculino",
        legenda: "Em quadra, antes do duelo que valeu o cinturão masculino.",
      },

      { tipo: "subtitulo", texto: "Cinturão feminino: Rafaela x Maiza" },
      {
        tipo: "paragrafo",
        texto:
          "Num show de habilidade, Rafaela venceu Maiza sem sustos. A adversária até tentou equilibrar o jogo, mas Rafaela foi superior do começo ao fim, jogando muita bola e criando lances bonitos. Terminou 5x0 e o cinturão feminino ficou com ela.",
      },
      {
        tipo: "placar",
        casa: "Rafaela",
        visitante: "Maiza",
        resultado: "5 x 0",
        nota: "Valendo o cinturão feminino",
      },
      {
        tipo: "foto",
        src: "/noticias/edicao3-rafaela-campea.jpg",
        alt: "Rafaela com o cinturão de Rainha da Norte",
        legenda: "Rafaela com o cinturão de Rainha da Norte.",
      },

      { tipo: "subtitulo", texto: "X2: Aposentados x Roma" },
      {
        tipo: "paragrafo",
        texto:
          "No X2 valendo R$ 2.000, o time dos Aposentados — com Lekão, Wilker e Jacaré — levou a melhor sobre o time do Roma e venceu por 3x1.",
      },
      {
        tipo: "placar",
        casa: "Aposentados",
        visitante: "Roma",
        resultado: "3 x 1",
        nota: "X2 valendo R$ 2.000",
      },
      {
        tipo: "foto",
        src: "/noticias/edicao3-x2-vencedores.jpg",
        alt: "Time dos Aposentados comemorando a vitória no X2",
        legenda: "Os Aposentados levaram os R$ 2.000 do X2.",
      },

      { tipo: "subtitulo", texto: "Pênaltis: a pipoca do Mendigo" },
      {
        tipo: "paragrafo",
        texto:
          "A final da disputa de pênaltis entre Mendigo e Lekão virou história. Mendigo abriu 3x1 e teve a chance de fechar, mas foi cavar o pênalti — e a partir dali errou todas as cobranças seguintes. Lekão virou para 4x3 e ficou com o título, numa das maiores pipocas já vistas no X1 da Norte.",
      },
      {
        tipo: "paragrafo",
        texto:
          "Foi o segundo vice-campeonato seguido de Mendigo nos pênaltis. Lekão levou para casa um kit dos patrocinadores, com kit de churrasco e R$ 200 no Pix.",
      },
      {
        tipo: "placar",
        casa: "Lekão",
        visitante: "Mendigo",
        resultado: "4 x 3",
        nota: "Final da disputa de pênaltis, depois de Mendigo abrir 3x1",
      },
      {
        tipo: "foto",
        src: "/noticias/edicao3-penaltis-campeao.jpg",
        alt: "Lekão, campeão da disputa de pênaltis da terceira edição",
        legenda: "Lekão, campeão dos pênaltis, com o kit dos patrocinadores.",
      },
    ],
  },

  {
    slug: "2a-edicao-x1-da-norte-resultados",
    titulo: "2ª edição: Jacaré vence o jogo mais equilibrado e Salles atropela",
    resumo:
      "Jacaré e Gustavo fizeram o melhor jogo da noite. Salles passou por cima de Galinha e garantiu vaga na disputa do cinturão. Nos pênaltis, Gustavo levou o título.",
    data: "2026-07-01",
    categoria: "Resultados",
    edicao: 2,
    imagem: "/noticias/edicao2-jacare-vencedor.jpg",
    imagemAlt: "Jacaré e Gustavo com os troféus do duelo da segunda edição",
    conteudo: [
      {
        tipo: "paragrafo",
        texto:
          "A segunda edição do X1 da Norte teve de tudo: um jogo disputado até o último minuto, um atropelo e a estreia da disputa de pênaltis, que viraria tradição na liga.",
      },

      { tipo: "subtitulo", texto: "Jacaré x Gustavo: o jogo da noite" },
      {
        tipo: "paragrafo",
        texto:
          "Foi o duelo mais equilibrado da edição e lindo de ver — competido até o fim. Jacaré abriu 2x0, Gustavo veio por cima e virou. No segundo tempo o jogo seguiu no vai e vem, com Gustavo chegando ao empate, até Jacaré deslanchar na reta final e fechar o placar em 6x3, num show de futebol. Levou R$ 1.000 para casa.",
      },
      {
        tipo: "placar",
        casa: "Jacaré",
        visitante: "Gustavo",
        resultado: "6 x 3",
        nota: "Valendo R$ 1.000",
      },
      {
        tipo: "foto",
        src: "/noticias/edicao2-jacare-x-gustavo.jpg",
        alt: "Jacaré e Gustavo antes do duelo",
        legenda: "Jacaré e Gustavo fizeram o jogo mais equilibrado da noite.",
      },

      { tipo: "subtitulo", texto: "Salles x Galinha: atropelo" },
      {
        tipo: "paragrafo",
        texto:
          "O primeiro tempo terminou 2x1 e ainda dava jogo. No segundo, Salles não deu chance: fechou em 10x3 e, além dos R$ 1.000, garantiu a oportunidade de disputar o jogo valendo cinturão na edição seguinte.",
      },
      {
        tipo: "placar",
        casa: "Salles",
        visitante: "Galinha",
        resultado: "10 x 3",
        nota: "Valendo R$ 1.000 e vaga na disputa do cinturão",
      },
      {
        tipo: "foto",
        src: "/noticias/edicao2-salles-vencedor.jpg",
        alt: "Salles com o troféu do duelo",
        legenda: "Salles garantiu a vaga na disputa do cinturão.",
      },

      { tipo: "subtitulo", texto: "Pênaltis: Gustavo campeão" },
      {
        tipo: "paragrafo",
        texto:
          "A edição estreou o campeonato de pênaltis, e a final foi entre Mendigo e Gustavo. Gustavo levou o título; Mendigo ficou com o vice — o primeiro de dois seguidos.",
      },
      {
        tipo: "placar",
        casa: "Gustavo",
        visitante: "Mendigo",
        resultado: "Campeão",
        nota: "Final da disputa de pênaltis",
      },
      {
        tipo: "foto",
        src: "/noticias/edicao2-penaltis-campeao.jpg",
        alt: "Campeão da disputa de pênaltis da segunda edição",
        legenda: "A estreia da disputa de pênaltis, que virou tradição na liga.",
      },
      {
        tipo: "foto",
        src: "/noticias/edicao2-torcida.jpg",
        alt: "Torcida presente na segunda edição do X1 da Norte",
        legenda: "A torcida na segunda edição.",
      },
    ],
  },

  {
    slug: "1a-edicao-x1-da-norte-resultados",
    titulo: "1ª edição: Marlon é o primeiro Rei da Norte",
    resumo:
      "A estreia da liga teve três duelos, R$ 1.000 por jogo e Marlon levando R$ 2.000 e o primeiro cinturão da história do X1 da Norte.",
    data: "2026-06-01",
    categoria: "Resultados",
    edicao: 1,
    imagem: "/noticias/edicao1-marlon-campeao.jpg",
    imagemAlt: "Marlon com o primeiro cinturão de Rei da Norte",
    conteudo: [
      {
        tipo: "paragrafo",
        texto:
          "A primeira edição do X1 da Norte colocou três duelos em quadra, com R$ 1.000 em jogo em cada um, e terminou coroando o primeiro Rei da Norte da história da liga.",
      },

      { tipo: "subtitulo", texto: "Rodrigo x Euller" },
      {
        tipo: "paragrafo",
        texto:
          "Euller abriu o placar, Rodrigo buscou o empate e Euller voltou à frente logo depois. O jogo ficou pegado até o apito final, mas Euller segurou a vantagem, fechou em 2x1 e levou os R$ 1.000 para casa.",
      },
      {
        tipo: "placar",
        casa: "Euller",
        visitante: "Rodrigo",
        resultado: "2 x 1",
        nota: "Valendo R$ 1.000",
      },
      {
        tipo: "foto",
        src: "/noticias/edicao1-euller-x-rodrigo.jpg",
        alt: "Euller e Rodrigo no duelo de abertura da primeira edição",
        legenda: "Euller e Rodrigo abriram a história do X1 da Norte.",
      },

      { tipo: "subtitulo", texto: "Mateus x Victor" },
      {
        tipo: "paragrafo",
        texto:
          "Victor começou ganhando, Mateus empatou e o jogo ficou equilibrado, indo de lá para cá sem que ninguém abrisse vantagem. No segundo tempo Victor fez mais dois e fechou em 3x1, ficando com os R$ 1.000.",
      },
      {
        tipo: "placar",
        casa: "Victor",
        visitante: "Mateus",
        resultado: "3 x 1",
        nota: "Valendo R$ 1.000",
      },
      {
        tipo: "foto",
        src: "/noticias/edicao1-victor-vencedor.jpg",
        alt: "Victor vencedor do duelo contra Mateus",
        legenda: "Victor venceu o segundo duelo da noite.",
      },

      { tipo: "subtitulo", texto: "Marlon x Galinha: nasce o primeiro Rei" },
      {
        tipo: "paragrafo",
        texto:
          "O primeiro tempo foi bem disputado, com o estreante Galinha surpreendendo todo mundo na sua primeira vez na modalidade. Marlon abriu o placar e Galinha buscou o empate.",
      },
      {
        tipo: "paragrafo",
        texto:
          "No segundo tempo, porém, Marlon engoliu o adversário e abriu 5x1. A partida não chegou ao fim: Galinha teve problemas de saúde e o jogo foi encerrado mais cedo. Marlon se consagrou campeão e primeiro Rei da Norte, levando R$ 2.000.",
      },
      {
        tipo: "placar",
        casa: "Marlon",
        visitante: "Galinha",
        resultado: "5 x 1",
        nota: "Jogo encerrado antes do fim; Marlon campeão e primeiro Rei da Norte, com R$ 2.000",
      },
      {
        tipo: "foto",
        src: "/noticias/edicao1-marlon-campeao.jpg",
        alt: "Marlon com o primeiro cinturão de Rei da Norte",
        legenda: "Marlon, o primeiro Rei da Norte da história da liga.",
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
