"use client";

import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { SiteFooter, SiteHeader } from "./components/SiteChrome";
import { StickyAdBar } from "./components/StickyAdBar";
import { formatarData, noticiasPublicadas } from "./noticias/noticias";
import { NEXT_EVENT, SITE, SITE_URL } from "./site";

const NEXT_EVENT_ANNOUNCED = false;

// Data do próximo evento (01/11/2026, domingo). Meses no JS começam em 0.
const NEXT_EVENT_DATE = new Date(2026, 10, 1, 0, 0, 0);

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
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      sport: "Futebol",
      url: `${SITE_URL}/noticias/4a-edicao-x1-da-norte-01-11-2026`,
      image: `${SITE_URL}/opengraph-image`,
      // Troque para o local definitivo assim que a arena estiver confirmada.
      location: {
        "@type": "Place",
        name: `${NEXT_EVENT.city}, ${NEXT_EVENT.state}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: NEXT_EVENT.city,
          addressRegion: NEXT_EVENT.state,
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
    <main className="min-h-screen bg-[#0A0A0A] pb-[92px] font-[family-name:var(--font-tag)] text-[#F5F5F5] selection:bg-[#D9A404] selection:text-black md:pb-[118px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* HERO */}
      <section className="relative isolate overflow-hidden border-b-4 border-[#D9A404] bg-black">
        <SiteHeader />

        <div className="relative grid lg:grid-cols-[0.82fr_1.18fr]">
          <div className="relative z-20 flex flex-col justify-center px-6 pb-14 pt-4 lg:px-16 lg:pb-24 lg:pt-10">
            <p className="skew-tag mb-6 inline-flex w-fit items-center bg-[#D9A404] px-5 py-2 text-xs font-bold uppercase tracking-[0.3em] text-black">
              Liga oficial de X1
            </p>
            <h1 className="font-[family-name:var(--font-display)] text-[13vw] leading-[0.92] tracking-tight text-white sm:text-[9vw] lg:text-[4rem]">
              Aonde os <span className="gradient-text">brabos</span> se <span className="gradient-text">encontram</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-white/65">
              Os confrontos mais pesados, os atletas mais falados e a atmosfera que transforma cada duelo em prova de respeito. Quem entra precisa sustentar o nome dentro da quadra.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#rei" className="skew-tag bg-[#D9A404] px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] text-black transition hover:bg-white">
                Rei da Norte
              </a>
              <a href="#evento" className="skew-tag border-2 border-white/25 px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] text-white transition hover:border-[#D9A404] hover:text-[#D9A404]">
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

        <div className="relative z-20 border-t border-white/10 bg-[#0A0A0A]">
          <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-white/10 px-6 lg:px-8">
            {[
              ["03", "DUELOS"],
              ["04K", "MAIN EVENT"],
              ["01", "CINTURÃO"],
            ].map(([value, label]) => (
              <div key={label} className="px-4 py-5 text-center">
                <p className="font-[family-name:var(--font-display)] text-4xl text-[#D9A404] md:text-5xl">{value}</p>
                <p className="mt-1 text-[10px] font-bold tracking-[0.3em] text-white/45">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SAVE THE DATE */}
      <section id="save-the-date" className="relative overflow-hidden border-b border-white/10 bg-[#D9A404] text-black">
        <div className="pointer-events-none absolute inset-0 select-none overflow-hidden" aria-hidden="true">
          <p className="absolute -left-4 top-1/2 -translate-y-1/2 whitespace-nowrap font-[family-name:var(--font-display)] text-[22vw] leading-none text-black/[.07] lg:text-[14rem]">
            SAVE THE DATE
          </p>
        </div>
        <div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[1.1fr_.9fr] lg:items-center lg:px-8 lg:py-20">
          <div>
            <p className="skew-tag inline-flex items-center bg-black px-5 py-2 text-xs font-bold uppercase tracking-[0.3em] text-[#D9A404]">
              Próximo evento
            </p>
            <h2 className="mt-5 font-[family-name:var(--font-display)] text-6xl leading-[0.85] md:text-8xl">
              SAVE THE <span className="text-white">DATE</span>
            </h2>
            <p className="mt-5 font-[family-name:var(--font-display)] text-5xl leading-none md:text-7xl">01.11.26</p>
            <p className="mt-3 text-xs font-bold uppercase tracking-[0.3em] text-black/60">Domingo · Card e local em breve</p>
            <p className="mt-6 max-w-lg text-base leading-7 text-black/75">
              A próxima edição do X1 da Norte já tem data. Cinturão em jogo, chamadas novas e o card sendo montado. Quer estar nele? Manda o desafio.
            </p>
            <a
              href="#contato"
              className="skew-tag mt-8 inline-flex bg-black px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] text-[#D9A404] transition hover:bg-white hover:text-black"
            >
              Quero estar no card
            </a>
          </div>

          <Reveal>
            <Countdown target={NEXT_EVENT_DATE} />
          </Reveal>
        </div>
      </section>

      {/* A LIGA */}
      <section id="evento" className="relative overflow-hidden bg-[#0e0e0e] py-24">
        <video
          className="absolute inset-0 h-full w-full object-cover opacity-15 grayscale"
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
            <span className="h-3 w-3 bg-[#D9A404] pulse-dot" />
            <p className="text-xs font-bold uppercase tracking-[0.4em] text-white/50">A liga</p>
          </div>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-6xl leading-[0.85] text-white md:text-8xl">
            O PALCO ONDE O NOME <span className="text-[#D9A404]">VIRA ALVO</span>
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/65 md:text-lg">
            Confrontos com chamada oficial, rivalidade real e ranking valendo moral. Na Norte, cada jogo mexe na fila do cinturão.
          </p>

          <div className="mt-14 grid gap-px overflow-hidden bg-white/10 md:grid-cols-3">
            {[
              ["01", "Formato", "X1 e X2 com premiação, chamada oficial e confronto montado para gerar jogo grande."],
              ["02", "Ranking", "Vitória pesa, derrota cobra. Cada duelo muda a fila e aumenta a pressão do próximo card."],
              ["03", "Cinturão", "O Rei da Norte carrega o posto máximo até a próxima defesa. Quem desafia precisa provar na quadra."],
            ].map(([num, title, text], index) => (
              <Reveal key={title} delay={index * 120}>
                <div className="group bg-[#0e0e0e] p-8 transition-all duration-300 hover:-translate-y-1 hover:bg-black">
                  <p className="font-[family-name:var(--font-display)] text-3xl text-white/15 transition group-hover:text-[#D9A404]">{num}</p>
                  <p className="mt-4 text-xs font-bold uppercase tracking-[0.3em] text-[#D9A404]">{title}</p>
                  <p className="mt-3 text-sm leading-6 text-white/60">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* REI DA NORTE */}
      <section id="rei" className="border-t border-white/10 bg-black py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="flex items-center gap-4">
              <span className="h-3 w-3 bg-[#D9A404] pulse-dot" />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.4em] text-white/50">Atual campeão</p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-6xl leading-[0.85] text-white md:text-8xl">
                  REI DA <span className="text-[#D9A404]">NORTE</span>
                </h2>
              </div>
            </div>
            <p className="max-w-md text-white/55">Vitinho é o dono do cinturão e o nome a ser batido no Rei da Norte.</p>
          </div>

          <Reveal>
          <div className="grid gap-px overflow-hidden bg-white/10 lg:grid-cols-[.95fr_1.05fr]">
            <div className="champion-frame">
            <div className="relative min-h-[560px] overflow-hidden bg-[#0e0e0e]">
              <p className="absolute left-0 top-0 z-10 bg-[#D9A404] px-5 py-2 text-xs font-bold uppercase tracking-[0.3em] text-black">
                Campeão atual
              </p>
              <Image
                src="/confrontos/reidanorte.jpeg"
                alt="Vitinho, atual Rei da Norte"
                width={900}
                height={1200}
                priority
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <Image
                src="/confrontos/cinturão.png"
                alt="Cinturão Rei da Norte"
                width={360}
                height={260}
                className="absolute right-6 top-16 z-10 w-28 rotate-6 object-contain drop-shadow-[0_18px_35px_rgba(0,0,0,.65)] sm:w-40"
              />
              <div className="absolute inset-x-0 bottom-0 p-7 md:p-9">
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/70">Dono do cinturão</p>
                <h3 className="font-[family-name:var(--font-display)] text-7xl leading-none text-white md:text-8xl">Vitinho</h3>
                <div className="mt-5 flex flex-wrap gap-3">
                  <span className="border border-white/25 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-white/80">1 jogo</span>
                  <span className="bg-[#D9A404] px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-black">1 vitoria</span>
                </div>
              </div>
            </div>
            </div>

            <div className="flex flex-col justify-center bg-[#0e0e0e] p-8 md:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#D9A404]">O reinado</p>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-4xl text-white md:text-5xl">
                Vitinho, Rei da Norte
              </h3>
              <p className="mt-5 max-w-md text-base leading-7 text-white/60">
                Dono do cinturão e do posto máximo da liga. O trono só muda de mão dentro da quadra — quem quiser o título precisa chamar e provar.
              </p>
              <a
                href="#contato"
                className="skew-tag mt-8 w-fit border-2 border-[#D9A404] px-7 py-3 text-xs font-bold uppercase tracking-[0.2em] text-[#D9A404] transition hover:bg-[#D9A404] hover:text-black"
              >
                Quero desafiar o Rei
              </a>
            </div>
          </div>
          </Reveal>
        </div>
      </section>

      {/* RAINHA DA NORTE */}
      <section id="rainha" className="border-t border-white/10 bg-black py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-12 flex items-center gap-4">
            <span className="h-3 w-3 bg-[#D9A404] pulse-dot" />
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.4em] text-white/50">Atual campeã</p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-6xl leading-[0.85] text-white md:text-8xl">
                RAINHA DA <span className="text-[#D9A404]">NORTE</span>
              </h2>
            </div>
          </div>

          <Reveal>
          <div className="grid gap-px overflow-hidden bg-white/10 lg:grid-cols-[.95fr_1.05fr]">
            <div className="champion-frame">
            <div className="relative min-h-[420px] overflow-hidden bg-[#0e0e0e] md:min-h-[560px]">
              <p className="absolute left-0 top-0 z-10 bg-[#D9A404] px-5 py-2 text-xs font-bold uppercase tracking-[0.3em] text-black">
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
              <div className="absolute inset-x-0 bottom-0 p-7 md:p-9">
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/70">Dona do título</p>
                <h3 className="font-[family-name:var(--font-display)] text-7xl leading-none text-white md:text-8xl">Rafaela</h3>
              </div>
            </div>
            </div>

            <div className="flex flex-col justify-center bg-[#0e0e0e] p-8 md:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#D9A404]">A conquista</p>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-4xl text-white md:text-5xl">
                Rafaela, Rainha da Norte
              </h3>
              <p className="mt-5 max-w-md text-base leading-7 text-white/60">
                Em uma noite mágica na Arena Águia Dourada, Rafaela leva o cinturão na partida contra Maiza e vence pelo placar de 4x1. O reinado começa — quem vai ser a próxima a desafiar?
              </p>
              <a
                href="#contato"
                className="skew-tag mt-8 w-fit border-2 border-[#D9A404] px-7 py-3 text-xs font-bold uppercase tracking-[0.2em] text-[#D9A404] transition hover:bg-[#D9A404] hover:text-black"
              >
                Quero desafiar a Rainha
              </a>
            </div>
          </div>
          </Reveal>
        </div>
      </section>

      {/* VÍDEOS DO INSTAGRAM */}
      <section id="videos" className="border-t border-white/10 bg-[#0e0e0e] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <span className="h-3 w-3 bg-[#D9A404] pulse-dot" />
            <p className="text-xs font-bold uppercase tracking-[0.4em] text-white/50">Direto do Instagram</p>
          </div>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-6xl leading-[0.85] text-white md:text-8xl">
            MOMENTOS DA <span className="text-[#D9A404]">NORTE</span>
          </h2>

          {momentos.length > 0 ? (
            <>
              <HorizontalScroller>
                {momentos.map((momento, index) => (
                  <div key={momento.instagram} className="shrink-0 snap-start" style={{ width: "min(85vw, 360px)" }}>
                    <Reveal delay={index * 100}>
                      {momento.video ? (
                        <div className="overflow-hidden border border-white/10 bg-black">
                          <video
                            className="aspect-[9/16] w-full bg-black object-cover"
                            src={momento.video}
                            poster={momento.poster}
                            controls
                            playsInline
                            preload="metadata"
                          />
                          <div className="flex items-center justify-between gap-3 px-4 py-3">
                            <p className="truncate text-xs font-bold uppercase tracking-[0.2em] text-white/60">
                              {momento.title ?? "X1 da Norte"}
                            </p>
                            <a
                              href={momento.instagram}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="shrink-0 text-xs font-bold uppercase tracking-[0.2em] text-[#D9A404] transition hover:text-white"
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
              <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-white/30">Use as setas ou arraste para o lado para ver mais →</p>
            </>
          ) : (
            <p className="mt-12 max-w-xl text-white/40">
              Em breve: vídeos direto do nosso Instagram aparecem aqui.
            </p>
          )}
        </div>
      </section>
      <Script src="https://www.instagram.com/embed.js" strategy="lazyOnload" onLoad={() => {
        (window as unknown as { instgrm?: { Embeds: { process: () => void } } }).instgrm?.Embeds.process();
      }} />

      {NEXT_EVENT_ANNOUNCED && (
        <section id="proximo-evento" className="border-t border-white/10 bg-[#0e0e0e] py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="font-[family-name:var(--font-display)] text-6xl text-white md:text-8xl">
              PRÓXIMO <span className="text-[#D9A404]">EVENTO</span>
            </h2>
            <div className="mt-10 grid gap-6">
              {fights.map((fight, index) => (
                <article key={fight.title} className="overflow-hidden bg-black">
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
      <section id="noticias" className="border-t border-white/10 bg-black py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="flex items-center gap-4">
              <span className="h-3 w-3 bg-[#D9A404] pulse-dot" />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.4em] text-white/50">Cobertura oficial</p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-6xl leading-[0.85] text-white md:text-8xl">
                  NOTÍCIAS DA <span className="text-[#D9A404]">NORTE</span>
                </h2>
              </div>
            </div>
            <Link
              href="/noticias"
              className="skew-tag w-fit border-2 border-[#D9A404] px-7 py-3 text-xs font-bold uppercase tracking-[0.2em] text-[#D9A404] transition hover:bg-[#D9A404] hover:text-black"
            >
              Ver todas
            </Link>
          </div>

          <div className="grid gap-px bg-white/10 md:grid-cols-3">
            {noticiasPublicadas.slice(0, 3).map((noticia, index) => (
              <Reveal key={noticia.slug} delay={index * 120}>
                <Link href={`/noticias/${noticia.slug}`} className="group flex h-full flex-col bg-[#0e0e0e] p-8 transition hover:bg-black">
                  <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#D9A404]">
                    {noticia.categoria}
                    {noticia.edicao ? ` · ${noticia.edicao}ª edição` : ""}
                  </p>
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-3xl leading-tight text-white transition group-hover:text-[#D9A404]">
                    {noticia.titulo}
                  </h3>
                  <p className="mt-4 flex-1 text-sm leading-6 text-white/55">{noticia.resumo}</p>
                  <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-white/30">
                    <time dateTime={noticia.data}>{formatarData(noticia.data)}</time>
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTATO */}
      <section id="contato" className="border-t border-white/10 bg-black py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
          <div className="grid overflow-hidden border-2 border-[#D9A404] lg:grid-cols-[1fr_auto]">
            <div className="p-8 md:p-12">
              <p className="text-xs font-bold uppercase tracking-[0.4em] text-[#D9A404]">Entre no radar</p>
              <h2 className="mt-4 font-[family-name:var(--font-display)] text-6xl leading-[0.85] text-white md:text-7xl">
                QUER TEU NOME NO <span className="text-[#D9A404]">PRÓXIMO CARD</span>?
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/65">
                Faz um vídeo, posta no Instagram marcando <span className="font-bold text-white">@x1_danorte</span> e desafia o jogador que você quer enfrentar ou nos chame na DM.
              </p>
            </div>

            <div className="flex flex-col justify-end gap-4 border-t border-white/10 bg-white/[.03] p-8 md:p-10 lg:min-w-[340px] lg:border-l lg:border-t-0">
              <a
                href="https://www.instagram.com/x1_danorte/"
                target="_blank"
                rel="noopener noreferrer"
                className="skew-tag bg-[#D9A404] px-7 py-4 text-center text-sm font-bold uppercase tracking-[0.2em] text-black transition hover:bg-white"
              >
                Marcar no Instagram
              </a>
              <a
                href="https://ig.me/m/x1_danorte"
                target="_blank"
                rel="noopener noreferrer"
                className="skew-tag border-2 border-white/20 px-7 py-4 text-center text-sm font-bold uppercase tracking-[0.2em] text-white transition hover:border-[#D9A404] hover:text-[#D9A404]"
              >
                Chamar na DM
              </a>
            </div>
          </div>
          </Reveal>
        </div>
      </section>

      {/* PARCEIROS */}
      <section className="border-t border-white/10 bg-[#0e0e0e] py-10">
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
                  className="max-h-12 w-auto object-contain opacity-40 grayscale transition hover:opacity-90 hover:grayscale-0"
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
      <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#D9A404]">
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
        className="footer-icon-button absolute left-1 top-1/2 hidden -translate-y-1/2 bg-black/80 md:flex"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
      </button>
      <button
        type="button"
        onClick={() => scrollByCard(1)}
        aria-label="Ver mais posts"
        className="footer-icon-button absolute right-1 top-1/2 hidden -translate-y-1/2 bg-black/80 md:flex"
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
