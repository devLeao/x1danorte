import type { Metadata } from "next";
import Link from "next/link";
import { CapaNoticia } from "../components/CapaNoticia";
import { SiteFooter, SiteHeader } from "../components/SiteChrome";
import { StickyAdBar } from "../components/StickyAdBar";
import { NEXT_EVENT, NEXT_EVENT_ADDRESS, SITE_URL } from "../site";
import { formatarData, noticiasPublicadas } from "./noticias";

export const metadata: Metadata = {
  title: "Notícias do X1 da Norte",
  description:
    "Resultados, cards confirmados e bastidores de cada edição do X1 da Norte, a liga de X1 de futebol de Belo Horizonte (MG).",
  alternates: { canonical: "/noticias" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/noticias`,
    title: "Notícias do X1 da Norte",
    description: "Resultados, cards confirmados e bastidores de cada edição do X1 da Norte.",
  },
};

export default function NoticiasPage() {
  const [lead, ...restantes] = noticiasPublicadas;
  const manchetes = noticiasPublicadas.slice(0, 6);

  return (
    <main className="min-h-screen bg-bg pb-[92px] font-[family-name:var(--font-tag)] text-ink selection:bg-gold selection:text-on-gold md:pb-[118px]">
      <div className="bg-bg-deep">
        <SiteHeader />
        <div className="mx-auto max-w-7xl px-6 pb-10 pt-2 lg:px-8">
          <div className="flex items-center gap-4">
            <span className="h-3 w-3 bg-gold pulse-dot" />
            <p className="text-xs font-bold uppercase tracking-[0.4em] text-faint">Cobertura oficial</p>
          </div>
          <h1 className="mt-4 font-[family-name:var(--font-display)] text-6xl leading-[0.85] text-ink-strong md:text-8xl">
            NOTÍCIAS DA <span className="text-gold">NORTE</span>
          </h1>
        </div>
      </div>

      {/* Faixa de últimas — dá cara de redação */}
      {manchetes.length > 0 ? (
        <div className="ticker-wrap flex items-stretch overflow-hidden border-y-2 border-gold bg-gold">
          <p className="z-10 flex shrink-0 items-center bg-bg-deep px-5 text-xs font-bold uppercase tracking-[0.3em] text-gold">
            Últimas
          </p>
          <div className="relative flex-1 overflow-hidden py-3">
            <div className="ticker">
              {[...manchetes, ...manchetes].map((noticia, i) => (
                <Link
                  key={`${noticia.slug}-${i}`}
                  href={`/noticias/${noticia.slug}`}
                  className="flex shrink-0 items-center gap-3 px-6 text-sm font-bold uppercase tracking-[0.12em] text-on-gold transition hover:opacity-70"
                >
                  <span aria-hidden="true" className="h-1.5 w-1.5 bg-on-gold" />
                  {noticia.titulo}
                </Link>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        {noticiasPublicadas.length === 0 ? (
          <p className="text-faint">Em breve: as notícias da liga aparecem aqui.</p>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[1.55fr_1fr] lg:gap-12">
            {/* Coluna principal */}
            <div>
              <Link href={`/noticias/${lead.slug}`} className="group block">
                <article className="relative isolate overflow-hidden border-2 border-gold">
                  <div className="relative aspect-[16/11] md:aspect-[16/9]">
                    <CapaNoticia
                      noticia={lead}
                      priority
                      sizes={{ width: 1400, height: 800 }}
                      className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-transparent" />
                  </div>

                  <div className="on-photo absolute inset-x-0 bottom-0 p-6 md:p-8">
                    <p className="mb-4 inline-flex bg-gold px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.24em] keep-gold">
                      {lead.categoria}
                      {lead.edicao ? ` · ${lead.edicao}ª edição` : ""}
                    </p>
                    <h2 className="font-[family-name:var(--font-display)] text-4xl leading-[0.92] md:text-6xl">
                      {lead.titulo}
                    </h2>
                    <p className="muted-on-photo mt-4 max-w-2xl text-sm leading-6 md:text-base md:leading-7">
                      {lead.resumo}
                    </p>
                    <p className="muted-on-photo mt-5 text-xs font-bold uppercase tracking-[0.2em]">
                      <time dateTime={lead.data}>{formatarData(lead.data)}</time>
                    </p>
                  </div>
                </article>
              </Link>

              {restantes.length > 0 ? (
                <>
                  <div className="mt-12 flex items-center gap-4">
                    <h2 className="font-[family-name:var(--font-display)] text-3xl text-ink-strong">
                      MAIS NOTÍCIAS
                    </h2>
                    <span className="h-px flex-1 bg-line" />
                  </div>

                  <div className="mt-6 divide-y divide-line border-y border-line">
                    {restantes.map((noticia, i) => (
                      <Link
                        key={noticia.slug}
                        href={`/noticias/${noticia.slug}`}
                        className="group grid grid-cols-[auto_1fr] items-start gap-5 py-6 transition sm:grid-cols-[auto_140px_1fr]"
                      >
                        <span className="font-[family-name:var(--font-display)] text-3xl leading-none text-faint transition group-hover:text-gold">
                          {String(i + 2).padStart(2, "0")}
                        </span>

                        <div className="hidden aspect-[3/4] overflow-hidden bg-surface sm:block">
                          <CapaNoticia
                            noticia={noticia}
                            sizes={{ width: 320, height: 240 }}
                            className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-[1.06]"
                          />
                        </div>

                        <div className="min-w-0">
                          <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-gold">
                            {noticia.categoria}
                            {noticia.edicao ? ` · ${noticia.edicao}ª edição` : ""}
                          </p>
                          <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl leading-tight text-ink-strong transition group-hover:text-gold md:text-3xl">
                            {noticia.titulo}
                          </h3>
                          <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted">{noticia.resumo}</p>
                          <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.2em] text-faint">
                            <time dateTime={noticia.data}>{formatarData(noticia.data)}</time>
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </>
              ) : null}
            </div>

            {/* Barra lateral */}
            <aside className="lg:sticky lg:top-8 lg:self-start">
              <div className="border-2 border-gold bg-surface p-7">
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">Próximo evento</p>
                <p className="mt-3 font-[family-name:var(--font-display)] text-5xl leading-none text-ink-strong">
                  01.11.26
                </p>
                <p className="mt-3 text-sm leading-6 text-muted">
                  Domingo, das 16h às 20h
                  <br />
                  <span className="font-bold text-ink-strong">{NEXT_EVENT.venue}</span>
                  <br />
                  {NEXT_EVENT_ADDRESS}
                </p>
                <a
                  href={NEXT_EVENT.mapa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex text-xs font-bold uppercase tracking-[0.2em] text-gold transition hover:text-ink-strong"
                >
                  Ver no mapa →
                </a>
                <Link
                  href="/noticias/4a-edicao-x1-da-norte-01-11-2026"
                  className="skew-tag mt-6 inline-flex bg-gold px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-on-gold transition hover:bg-ink-strong hover:text-bg"
                >
                  Ver detalhes
                </Link>
              </div>

              <div className="mt-px border border-line bg-surface p-7">
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">Por edição</p>
                <div className="mt-5 grid gap-4">
                  {noticiasPublicadas
                    .filter((n) => n.edicao)
                    .sort((a, b) => (b.edicao ?? 0) - (a.edicao ?? 0))
                    .map((noticia) => (
                      <Link
                        key={noticia.slug}
                        href={`/noticias/${noticia.slug}`}
                        className="group flex items-baseline gap-3"
                      >
                        <span className="font-[family-name:var(--font-display)] text-2xl leading-none text-gold">
                          {noticia.edicao}ª
                        </span>
                        <span className="text-sm leading-6 text-muted transition group-hover:text-gold">
                          {noticia.titulo}
                        </span>
                      </Link>
                    ))}
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>

      <SiteFooter />
      <StickyAdBar />
    </main>
  );
}
