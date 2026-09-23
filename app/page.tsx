"use client";

import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { CapaNoticia } from "./components/CapaNoticia";
import { SiteFooter, SiteHeader } from "./components/SiteChrome";
import { StickyAdBar } from "./components/StickyAdBar";
import { formatarData, noticiasPublicadas } from "./noticias/noticias";
import { NEXT_EVENT, NEXT_EVENT_ADDRESS, SITE, SITE_URL } from "./site";

const NEXT_EVENT_ANNOUNCED = false;

// Início do próximo evento (01/11/2026 às 16h, domingo). Meses no JS começam em 0.
const NEXT_EVENT_DATE = new Date(2026, 10, 1, 16, 0, 0);

const fights = [
  {
    title: "Macedo x Victor",
    left: { name: "Macedo", image: "/confrontos/macedo.png" },
    right: { name: "Victor", image: "/confrontos/vitin.png" },
    featured: false,
  },
  {
    title: "Roma x Aposentados",
    left: { name: "Roma", image: "/confrontos/roma.png" },
    right: { name: "Aposentados", image: "/confrontos/aposentados.png" },
    featured: false,
  },
  {
    title: "Marlon x Salles",
    left: { name: "Marlon", image: "/confrontos/marlon.png" },
    right: { name: "Salles", image: "/confrontos/salles.png" },
    featured: true,
  },
];

const duelCardTitles = ["Victor x Macedo", "Aposentados x Roma", "Salles x Marlon"];

// Momentos da Norte.
// - Só `instagram`: usa o embed oficial (o Instagram decide se o vídeo toca aqui ou abre no app).
// - Com `video`: toca o mp4 direto no site (coloque o arquivo em /public/videos) e mantém o link pro post.
type Momento = {
  instagram: string;
  video?: string;
  poster?: string;
  title?: string;
};

const momentos: Momento[] = [
  { instagram: "https://www.instagram.com/p/Dad-p7jxs1d/" },
  { instagram: "https://www.instagram.com/p/DaRCO_iRVZ2/" },
  { instagram: "https://www.instagram.com/p/DaOn8l2RYPS/" },
  { instagram: "https://www.instagram.com/p/DaKtfIORXMW/" },
];

const partners = [
  { name: "Betim X1", image: "/patrocinadores/betimx1.png", href: "https://www.instagram.com/betimx1/" },
  { name: "DevLeão", image: "/patrocinadores/Devleaooo.png", href: "https://devleaoagencia.netlify.app/" },
  { name: "Clone", image: "/patrocinadores/clone.png" },
  { name: "Crosfut", image: "/patrocinadores/crosfut.png" },
  { name: "Ervas e Cia", image: "/patrocinadores/ervasecia.png" },
  { name: "Espaço LL", image: "/patrocinadores/espaçoll.png" },
  { name: "Gas Mauro", image: "/patrocinadores/gasmauro.png" },
  { name: "Provernet", image: "/patrocinadores/provernet.png" },
];

// Dados estruturados: ajudam o Google a entender que o site é de uma liga
// esportiva e que existe um evento com data marcada.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SportsOrganization",
      "@id": `${SITE_URL}/#organizacao`,
      name: SITE.name,
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      description:
        "Liga oficial de X1 e X2 de futebol em Belo Horizonte (MG), com os cinturões do Rei e da Rainha da Norte.",
      sport: "Futebol",
      areaServed: { "@type": "City", name: SITE.city, addressRegion: SITE.state },
      email: SITE.email,
      telephone: SITE.phone,
      sameAs: [SITE.instagram, SITE.youtube],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#site`,
      url: SITE_URL,
      name: SITE.name,
      inLanguage: "pt-BR",
      publisher: { "@id": `${SITE_URL}/#organizacao` },
    },
    {
      "@type": "SportsEvent",
      name: NEXT_EVENT.name,
      description:
        "Quarta edição do X1 da Norte, com os cinturões do Rei e da Rainha da Norte em jogo.",
      startDate: NEXT_EVENT.startDate,
      endDate: NEXT_EVENT.endDate,
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      sport: "Futebol",
      url: `${SITE_URL}/noticias/4a-edicao-x1-da-norte-01-11-2026`,
      image: `${SITE_URL}/opengraph-image`,
      location: {
        "@type": "Place",
        name: NEXT_EVENT.venue,
        hasMap: NEXT_EVENT.mapa,
        address: {
          "@type": "PostalAddress",
          streetAddress: `${NEXT_EVENT.street} — ${NEXT_EVENT.district}`,
          addressLocality: NEXT_EVENT.city,
          addressRegion: NEXT_EVENT.state,
          postalCode: NEXT_EVENT.postalCode,
          addressCountry: "BR",
        },
      },
      organizer: { "@id": `${SITE_URL}/#organizacao` },
    },
  ],
};

export default function X1DaNorteSite() {
  useEffect(() => {
    const instgrm = (window as unknown as { instgrm?: { Embeds: { process: () => void } } }).instgrm;
    instgrm?.Embeds.process();
  }, []);

  return (
    <main className="min-h-screen bg-bg pb-[92px] font-[family-name:var(--font-tag)] text-ink selection:bg-gold selection:text-on-gold md:pb-[118px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* HERO */}
      <section className="relative isolate overflow-hidden border-b-4 border-gold bg-bg-deep">
        <SiteHeader />

        <div className="relative grid lg:grid-cols-[0.82fr_1.18fr]">
          <div className="relative z-20 flex flex-col justify-center px-6 pb-14 pt-4 lg:px-16 lg:pb-24 lg:pt-10">
            <p className="skew-tag mb-6 inline-flex w-fit items-center bg-gold px-5 py-2 text-xs font-bold uppercase tracking-[0.3em] text-on-gold">
              Liga oficial de X1
            </p>
            <h1 className="font-[family-name:var(--font-display)] text-[13vw] leading-[0.92] tracking-tight text-ink-strong sm:text-[9vw] lg:text-[4rem]">
              Aonde os <span className="gradient-text">brabos</span> se <span className="gradient-text">encontram</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-muted">
              Os confrontos mais pesados, os atletas mais falados e a atmosfera que transforma cada duelo em prova de respeito. Quem entra precisa sustentar o nome dentro da quadra.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#rei" className="skew-tag bg-gold px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] text-on-gold transition hover:bg-ink-strong hover:text-bg">
                Rei da Norte
              </a>
              <a href="#evento" className="skew-tag border-2 border-line-strong px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] text-ink-strong transition hover:border-gold hover:text-gold">
                A Liga
              </a>
            </div>
          </div>

          <div className="hero-clip relative z-10 min-h-[340px] lg:min-h-[560px]">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `linear-gradient(180deg, rgba(0,0,0,.1), rgba(0,0,0,.55)), url(/fundo2.jpg)`,
                backgroundSize: "cover",
                backgroundPosition: "95% 22%",
              }}
            />
          </div>
        </div>

        <div className="relative z-20 border-t border-line bg-bg">
          <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-line px-6 lg:px-8">
            {[
              ["03", "DUELOS"],
              ["04K", "MAIN EVENT"],
              ["01", "CINTURÃO"],
            ].map(([value, label]) => (
              <div key={label} className="px-4 py-5 text-center">
                <p className="font-[family-name:var(--font-display)] text-4xl text-gold md:text-5xl">{value}</p>
                <p className="mt-1 text-[10px] font-bold tracking-[0.3em] text-faint">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SAVE THE DATE
          Esta seção é sempre dourada nos dois temas, então as cores aqui
          são fixas (preto/branco) em vez de tokens de tema. */}
      <section id="save-the-date" className="relative overflow-hidden border-b border-line bg-gold text-black">
        <div className="pointer-events-none absolute inset-0 select-none overflow-hidden" aria-hidden="true">
          <p className="absolute -left-4 top-1/2 -translate-y-1/2 whitespace-nowrap font-[family-name:var(--font-display)] text-[22vw] leading-none text-black/[.07] lg:text-[14rem]">
            SAVE THE DATE
          </p>
        </div>
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[1.1fr_.9fr] lg:items-center lg:px-8 lg:py-20">
          <div>
            <p className="skew-tag inline-flex items-center bg-black px-5 py-2 text-xs font-bold uppercase tracking-[0.3em] text-gold">
              Próximo evento
            </p>
            <h2 className="mt-5 font-[family-name:var(--font-display)] text-6xl leading-[0.85] md:text-8xl">
              SAVE THE <span className="text-white">DATE</span>
            </h2>
            <p className="mt-5 font-[family-name:var(--font-display)] text-5xl leading-none md:text-7xl">01.11.26</p>
            <p className="mt-3 text-xs font-bold uppercase tracking-[0.3em] text-black/65">
              Domingo, das 16h às 20h · {NEXT_EVENT.venue}
            </p>
            <p className="mt-2 text-sm text-black/70">{NEXT_EVENT_ADDRESS}</p>
            <p className="mt-6 max-w-lg text-base leading-7 text-black/75">
              A 4ª edição do X1 da Norte já tem data e local. O cinturão masculino está vago e entra em disputa aberta. Quer estar no card? Manda o desafio.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contato"
                className="skew-tag inline-flex bg-black px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] text-gold transition hover:bg-white hover:text-black"
              >
                Quero estar no card
              </a>
              <a
                href={NEXT_EVENT.mapa}
                target="_blank"
                rel="noopener noreferrer"
                className="skew-tag inline-flex border-2 border-black px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] text-black transition hover:bg-black hover:text-gold"
              >
                Ver o local
              </a>
            </div>
          </div>

          <Reveal>
            <Countdown target={NEXT_EVENT_DATE} />
          </Reveal>
        </div>
      </section>

      {/* A LIGA */}
      <section id="evento" className="relative overflow-hidden bg-surface py-24">
        <video
          className="video-fundo absolute inset-0 h-full w-full object-cover opacity-15 grayscale"
          src="/fundo.mp4"
          poster="/fundo-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <span className="h-3 w-3 bg-gold pulse-dot" />
            <p className="text-xs font-bold uppercase tracking-[0.4em] text-faint">A liga</p>
          </div>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-6xl leading-[0.85] text-ink-strong md:text-8xl">
            O PALCO ONDE O NOME <span className="text-gold">VIRA ALVO</span>
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-7 text-muted md:text-lg">
            Confrontos com chamada oficial, rivalidade real e ranking valendo moral. Na Norte, cada jogo mexe na fila do cinturão.
          </p>

          <div className="mt-14 grid gap-px overflow-hidden bg-line md:grid-cols-3">
            {[
              ["01", "Formato", "X1 e X2 com premiação, chamada oficial e confronto montado para gerar jogo grande."],
              ["02", "Ranking", "Vitória pesa, derrota cobra. Cada duelo muda a fila e aumenta a pressão do próximo card."],
              ["03", "Cinturão", "O Rei da Norte carrega o posto máximo até a próxima defesa. Quem desafia precisa provar na quadra."],
            ].map(([num, title, text], index) => (
              <Reveal key={title} delay={index * 120}>
                <div className="group bg-surface p-8 transition-all duration-300 hover:-translate-y-1 hover:bg-bg-deep">
                  <p className="font-[family-name:var(--font-display)] text-3xl text-faint transition group-hover:text-gold">{num}</p>
                  <p className="mt-4 text-xs font-bold uppercase tracking-[0.3em] text-gold">{title}</p>
                  <p className="mt-3 text-sm leading-6 text-muted">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* REI DA NORTE */}
      <section id="rei" className="border-t border-line bg-bg-deep py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="flex items-center gap-4">
              <span className="h-3 w-3 bg-gold pulse-dot" />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.4em] text-faint">Cinturão vago</p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-6xl leading-[0.85] text-ink-strong md:text-8xl">
                  REI DA <span className="text-gold">NORTE</span>
                </h2>
              </div>
            </div>
            <p className="max-w-md text-muted">Victor abriu mão do título. Pela primeira vez o cinturão masculino entra em disputa sem dono.</p>
          </div>

          <Reveal>
          <div className="grid gap-px overflow-hidden bg-line lg:grid-cols-[.95fr_1.05fr]">
            <div className="champion-frame">
            <div className="relative min-h-[560px] overflow-hidden bg-surface">
              <p className="absolute left-0 top-0 z-10 bg-gold px-5 py-2 text-xs font-bold uppercase tracking-[0.3em] text-on-gold">
                Cinturão vago
              </p>
              <Image
                src="/confrontos/reidanorte.jpeg"
                alt="Cinturão do Rei da Norte, atualmente sem dono"
                width={900}
                height={1200}
                priority
                className="absolute inset-0 h-full w-full object-cover object-center opacity-45 grayscale"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/20" />
              <Image
                src="/confrontos/cinturão.png"
                alt="Cinturão Rei da Norte"
                width={360}
                height={260}
                className="absolute right-6 top-16 z-10 w-28 rotate-6 object-contain drop-shadow-[0_18px_35px_rgba(0,0,0,.65)] sm:w-40"
              />
              <div className="on-photo absolute inset-x-0 bottom-0 p-7 md:p-9">
                <p className="muted-on-photo text-xs font-bold uppercase tracking-[0.3em]">Sem dono desde a 3ª edição</p>
                <h3 className="font-[family-name:var(--font-display)] text-6xl leading-[0.9] md:text-7xl">O trono está vazio</h3>
                <div className="mt-5 flex flex-wrap gap-3">
                  <span className="border-on-photo border px-4 py-2 text-xs font-bold uppercase tracking-[0.2em]">Último campeão: Victor</span>
                  <span className="bg-gold px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] keep-gold">Em disputa em 01/11</span>
                </div>
              </div>
            </div>
            </div>

            <div className="flex flex-col justify-center bg-surface p-8 md:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">O trono</p>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-4xl text-ink-strong md:text-5xl">
                Quem vai ser o próximo Rei?
              </h3>
              <p className="mt-5 max-w-md text-base leading-7 text-muted">
                Victor conquistou o cinturão na 3ª edição batendo Macedo por 6x1 — e depois abriu mão do título. Marlon, o primeiro Rei da história da liga, também já passou por ali. Agora o posto máximo do X1 da Norte não pertence a ninguém, e quem entrar no card de 1º de novembro pode sair de lá com ele.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#contato"
                  className="skew-tag w-fit bg-gold px-7 py-3 text-xs font-bold uppercase tracking-[0.2em] text-on-gold transition hover:bg-ink-strong hover:text-bg"
                >
                  Quero o cinturão
                </a>
                <Link
                  href="/noticias/victor-abre-mao-do-cinturao-rei-da-norte"
                  className="skew-tag w-fit border-2 border-gold px-7 py-3 text-xs font-bold uppercase tracking-[0.2em] text-gold transition hover:bg-gold hover:text-on-gold"
                >
                  Entenda o caso
                </Link>
              </div>
            </div>
          </div>
          </Reveal>
        </div>
      </section>

      {/* RAINHA DA NORTE */}
      <section id="rainha" className="border-t border-line bg-bg-deep py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-12 flex items-center gap-4">
            <span className="h-3 w-3 bg-gold pulse-dot" />
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.4em] text-faint">Atual campeã</p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-6xl leading-[0.85] text-ink-strong md:text-8xl">
                RAINHA DA <span className="text-gold">NORTE</span>
              </h2>
            </div>
          </div>

          <Reveal>
          <div className="grid gap-px overflow-hidden bg-line lg:grid-cols-[.95fr_1.05fr]">
            <div className="champion-frame">
            <div className="relative min-h-[420px] overflow-hidden bg-surface md:min-h-[560px]">
              <p className="absolute left-0 top-0 z-10 bg-gold px-5 py-2 text-xs font-bold uppercase tracking-[0.3em] text-on-gold">
                Rainha atual
              </p>
              <Image
                src="/rafarainha.jpeg"
                alt="Rafaela, atual Rainha da Norte"
                width={1200}
                height={1600}
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
              <div className="on-photo absolute inset-x-0 bottom-0 p-7 md:p-9">
                <p className="muted-on-photo text-xs font-bold uppercase tracking-[0.3em]">Dona do título</p>
                <h3 className="font-[family-name:var(--font-display)] text-7xl leading-none text-ink-strong md:text-8xl">Rafaela</h3>
              </div>
            </div>
            </div>

            <div className="flex flex-col justify-center bg-surface p-8 md:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">A conquista</p>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-4xl text-ink-strong md:text-5xl">
                Rafaela, Rainha da Norte
              </h3>
              <p className="mt-5 max-w-md text-base leading-7 text-muted">
                Em uma noite mágica na Arena Águia Dourada, Rafaela leva o cinturão na partida contra Maiza e vence pelo placar de 4x1. O reinado começa — quem vai ser a próxima a desafiar?
              </p>
              <a
                href="#contato"
                className="skew-tag mt-8 w-fit border-2 border-gold px-7 py-3 text-xs font-bold uppercase tracking-[0.2em] text-gold transition hover:bg-gold hover:text-on-gold"
              >
                Quero desafiar a Rainha
              </a>
            </div>
          </div>
          </Reveal>
        </div>
      </section>

      {/* VÍDEOS DO INSTAGRAM */}
      <section id="videos" className="border-t border-line bg-surface py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <span className="h-3 w-3 bg-gold pulse-dot" />
            <p className="text-xs font-bold uppercase tracking-[0.4em] text-faint">Direto do Instagram</p>
          </div>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-6xl leading-[0.85] text-ink-strong md:text-8xl">
            MOMENTOS DA <span className="text-gold">NORTE</span>
          </h2>

          {momentos.length > 0 ? (
            <>
              <HorizontalScroller>
                {momentos.map((momento, index) => (
                  <div key={momento.instagram} className="shrink-0 snap-start" style={{ width: "min(85vw, 360px)" }}>
                    <Reveal delay={index * 100}>
                      {momento.video ? (
                        <div className="overflow-hidden border border-line bg-bg-deep">
                          <video
                            className="aspect-[9/16] w-full bg-bg-deep object-cover"
                            src={momento.video}
                            poster={momento.poster}
                            controls
                            playsInline
                            preload="metadata"
                          />
                          <div className="flex items-center justify-between gap-3 px-4 py-3">
                            <p className="truncate text-xs font-bold uppercase tracking-[0.2em] text-muted">
                              {momento.title ?? "X1 da Norte"}
                            </p>
                            <a
                              href={momento.instagram}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="shrink-0 text-xs font-bold uppercase tracking-[0.2em] text-gold transition hover:text-ink-strong"
                            >
                              Ver no Instagram
                            </a>
                          </div>
                        </div>
                      ) : (
                        <blockquote
                          className="instagram-media"
                          data-instgrm-permalink={momento.instagram}
                          data-instgrm-version="14"
                          style={{ background: "#000", border: 0, margin: 0, width: "100%" }}
                        />
                      )}
                    </Reveal>
                  </div>
                ))}
              </HorizontalScroller>
              <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-faint">Use as setas ou arraste para o lado para ver mais →</p>
            </>
          ) : (
            <p className="mt-12 max-w-xl text-faint">
              Em breve: vídeos direto do nosso Instagram aparecem aqui.
            </p>
          )}
        </div>
      </section>
      <Script src="https://www.instagram.com/embed.js" strategy="lazyOnload" onLoad={() => {
        (window as unknown as { instgrm?: { Embeds: { process: () => void } } }).instgrm?.Embeds.process();
      }} />

      {NEXT_EVENT_ANNOUNCED && (
        <section id="proximo-evento" className="border-t border-line bg-surface py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="font-[family-name:var(--font-display)] text-6xl text-ink-strong md:text-8xl">
              PRÓXIMO <span className="text-gold">EVENTO</span>
            </h2>
            <div className="mt-10 grid gap-6">
              {fights.map((fight, index) => (
                <article key={fight.title} className="overflow-hidden bg-bg-deep">
                  <Image
                    src={`/confrontos/duelo${index + 1}.png`}
                    alt={`Card oficial ${duelCardTitles[index]}`}
                    width={1440}
                    height={640}
                    className="h-auto w-full object-cover"
                    priority={fight.featured}
                  />
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* NOTÍCIAS */}
      <section id="noticias" className="border-t border-line bg-bg-deep py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="flex items-center gap-4">
              <span className="h-3 w-3 bg-gold pulse-dot" />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.4em] text-faint">Cobertura oficial</p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-6xl leading-[0.85] text-ink-strong md:text-8xl">
                  NOTÍCIAS DA <span className="text-gold">NORTE</span>
                </h2>
              </div>
            </div>
            <Link
              href="/noticias"
              className="skew-tag w-fit border-2 border-gold px-7 py-3 text-xs font-bold uppercase tracking-[0.2em] text-gold transition hover:bg-gold hover:text-on-gold"
            >
              Ver todas
            </Link>
          </div>

          {noticiasPublicadas.length > 0 ? (
            <div className="grid gap-px bg-line lg:grid-cols-[1.4fr_1fr]">
              {/* Manchete */}
              <Reveal>
                <Link href={`/noticias/${noticiasPublicadas[0].slug}`} className="group relative block h-full">
                  <article className="relative h-full min-h-[380px] overflow-hidden bg-surface md:min-h-[460px]">
                    <CapaNoticia
                      noticia={noticiasPublicadas[0]}
                      sizes={{ width: 1200, height: 800 }}
                      className="absolute inset-0 h-full w-full object-cover object-center transition duration-700 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-transparent" />
                    <div className="on-photo absolute inset-x-0 bottom-0 p-7 md:p-9">
                      <p className="mb-4 inline-flex bg-gold px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.24em] keep-gold">
                        {noticiasPublicadas[0].categoria}
                        {noticiasPublicadas[0].edicao ? ` · ${noticiasPublicadas[0].edicao}ª edição` : ""}
                      </p>
                      <h3 className="font-[family-name:var(--font-display)] text-4xl leading-[0.92] md:text-5xl">
                        {noticiasPublicadas[0].titulo}
                      </h3>
                      <p className="muted-on-photo mt-4 max-w-xl text-sm leading-6">
                        {noticiasPublicadas[0].resumo}
                      </p>
                      <p className="muted-on-photo mt-4 text-xs font-bold uppercase tracking-[0.2em]">
                        <time dateTime={noticiasPublicadas[0].data}>{formatarData(noticiasPublicadas[0].data)}</time>
                      </p>
                    </div>
                  </article>
                </Link>
              </Reveal>

              {/* Lista das seguintes */}
              <div className="flex flex-col divide-y divide-line bg-surface">
                {noticiasPublicadas.slice(1, 5).map((noticia, index) => (
                  <Reveal key={noticia.slug} delay={index * 90} className="flex-1">
                    <Link href={`/noticias/${noticia.slug}`} className="group flex h-full flex-col justify-center p-6 transition hover:bg-surface-hover md:p-7">
                      <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-gold">
                        {noticia.categoria}
                        {noticia.edicao ? ` · ${noticia.edicao}ª edição` : ""}
                      </p>
                      <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl leading-tight text-ink-strong transition group-hover:text-gold">
                        {noticia.titulo}
                      </h3>
                      <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.2em] text-faint">
                        <time dateTime={noticia.data}>{formatarData(noticia.data)}</time>
                      </p>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-faint">Em breve: as notícias da liga aparecem aqui.</p>
          )}
        </div>
      </section>

      {/* CONTATO */}
      <section id="contato" className="border-t border-line bg-bg-deep py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
          <div className="grid overflow-hidden border-2 border-gold lg:grid-cols-[1fr_auto]">
            <div className="p-8 md:p-12">
              <p className="text-xs font-bold uppercase tracking-[0.4em] text-gold">Entre no radar</p>
              <h2 className="mt-4 font-[family-name:var(--font-display)] text-6xl leading-[0.85] text-ink-strong md:text-7xl">
                QUER TEU NOME NO <span className="text-gold">PRÓXIMO CARD</span>?
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
                Faz um vídeo, posta no Instagram marcando <span className="font-bold text-ink-strong">@x1_danorte</span> e desafia o jogador que você quer enfrentar ou nos chame na DM.
              </p>
            </div>

            <div className="flex flex-col justify-end gap-4 border-t border-line bg-veil p-8 md:p-10 lg:min-w-[340px] lg:border-l lg:border-t-0">
              <a
                href="https://www.instagram.com/x1_danorte/"
                target="_blank"
                rel="noopener noreferrer"
                className="skew-tag bg-gold px-7 py-4 text-center text-sm font-bold uppercase tracking-[0.2em] text-on-gold transition hover:bg-ink-strong hover:text-bg"
              >
                Marcar no Instagram
              </a>
              <a
                href="https://ig.me/m/x1_danorte"
                target="_blank"
                rel="noopener noreferrer"
                className="skew-tag border-2 border-line-strong px-7 py-4 text-center text-sm font-bold uppercase tracking-[0.2em] text-ink-strong transition hover:border-gold hover:text-gold"
              >
                Chamar na DM
              </a>
            </div>
          </div>
          </Reveal>
        </div>
      </section>

      {/* PARCEIROS
          Faixa sempre escura nos dois temas: parte dos logos dos patrocinadores
          é clara (feita para fundo preto) e sumiria no tema claro. */}
      <section className="border-t-2 border-gold bg-black py-10">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/50">Patrocinadores oficiais</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-7 md:gap-x-14">
            {partners.map((partner) => {
              const logo = (
                <Image
                  src={partner.image}
                  alt={partner.name}
                  width={170}
                  height={90}
                  className="max-h-12 w-auto object-contain opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0"
                />
              );

              return partner.href ? (
                <a key={partner.name} href={partner.href} target="_blank" rel="noopener noreferrer" aria-label={partner.name}>
                  {logo}
                </a>
              ) : (
                <div key={partner.name}>{logo}</div>
              );
            })}
          </div>
        </div>
      </section>

      <SiteFooter />

      <StickyAdBar />
    </main>
  );
}

function Countdown({ target }: { target: Date }) {
  // Só calcula no cliente pra não dar diferença entre servidor e navegador.
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setRemaining(Math.max(0, target.getTime() - Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [target]);

  const totalSeconds = remaining === null ? null : Math.floor(remaining / 1000);
  const units: [string, number | null][] = [
    ["Dias", totalSeconds === null ? null : Math.floor(totalSeconds / 86400)],
    ["Horas", totalSeconds === null ? null : Math.floor((totalSeconds % 86400) / 3600)],
    ["Min", totalSeconds === null ? null : Math.floor((totalSeconds % 3600) / 60)],
    ["Seg", totalSeconds === null ? null : totalSeconds % 60],
  ];

  return (
    <div className="border-2 border-black bg-black p-6 text-center text-white md:p-8">
      <p className="text-xs font-bold uppercase tracking-[0.35em] text-gold">
        {remaining === 0 ? "É hoje" : "Contagem regressiva"}
      </p>
      <div className="mt-5 grid grid-cols-4 divide-x divide-white/10">
        {units.map(([label, value]) => (
          <div key={label} className="px-2">
            <p className="font-[family-name:var(--font-display)] text-4xl leading-none text-white tabular-nums sm:text-5xl md:text-6xl">
              {value === null ? "--" : String(value).padStart(2, "0")}
            </p>
            <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.3em] text-white/45">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function HorizontalScroller({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, startX: 0, startScroll: 0, moved: false });

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    drag.current = { active: true, startX: e.clientX, startScroll: el.scrollLeft, moved: false };
    el.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || !drag.current.active) return;
    const delta = e.clientX - drag.current.startX;
    if (Math.abs(delta) > 4) drag.current.moved = true;
    el.scrollLeft = drag.current.startScroll - delta;
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    drag.current.active = false;
    ref.current?.releasePointerCapture(e.pointerId);
  };

  const scrollByCard = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.9, 380), behavior: "smooth" });
  };

  return (
    <div className="relative mt-12">
      <div
        ref={ref}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onClickCapture={(e) => {
          if (drag.current.moved) e.stopPropagation();
        }}
        className="no-scrollbar flex cursor-grab select-none gap-6 overflow-x-auto pb-4 active:cursor-grabbing"
        style={{ scrollSnapType: "x mandatory" }}
      >
        {children}
      </div>

      <button
        type="button"
        onClick={() => scrollByCard(-1)}
        aria-label="Ver posts anteriores"
        className="footer-icon-button absolute left-1 top-1/2 hidden -translate-y-1/2 bg-bg-deep/80 md:flex"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
      </button>
      <button
        type="button"
        onClick={() => scrollByCard(1)}
        aria-label="Ver mais posts"
        className="footer-icon-button absolute right-1 top-1/2 hidden -translate-y-1/2 bg-bg-deep/80 md:flex"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
      </button>
    </div>
  );
}

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "reveal-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
