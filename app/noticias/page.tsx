import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "../components/SiteChrome";
import { StickyAdBar } from "../components/StickyAdBar";
import { SITE_URL } from "../site";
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
    description:
      "Resultados, cards confirmados e bastidores de cada edição do X1 da Norte.",
  },
};

export default function NoticiasPage() {
  const [destaque, ...demais] = noticiasPublicadas;

  return (
    <main className="min-h-screen bg-[#0A0A0A] pb-[92px] font-[family-name:var(--font-tag)] text-[#F5F5F5] selection:bg-[#D9A404] selection:text-black md:pb-[118px]">
      <div className="border-b-4 border-[#D9A404] bg-black">
        <SiteHeader />
        <div className="mx-auto max-w-7xl px-6 pb-16 pt-4 lg:px-8">
          <div className="flex items-center gap-4">
            <span className="h-3 w-3 bg-[#D9A404] pulse-dot" />
            <p className="text-xs font-bold uppercase tracking-[0.4em] text-white/50">Cobertura oficial</p>
          </div>
          <h1 className="mt-4 font-[family-name:var(--font-display)] text-6xl leading-[0.85] text-white md:text-8xl">
            NOTÍCIAS DA <span className="text-[#D9A404]">NORTE</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/65 md:text-lg">
            Tudo o que acontece na liga: cards confirmados, resultados de cada edição e o caminho dos cinturões do Rei e da Rainha da Norte.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        {noticiasPublicadas.length === 0 ? (
          <p className="text-white/40">Em breve: as notícias da liga aparecem aqui.</p>
        ) : (
          <>
            <Link href={`/noticias/${destaque.slug}`} className="group block">
              <article className="grid gap-px overflow-hidden bg-white/10 lg:grid-cols-[1.05fr_.95fr]">
                <div className="relative min-h-[300px] overflow-hidden bg-[#0e0e0e] md:min-h-[420px]">
                  {destaque.imagem ? (
                    <Image
                      src={destaque.imagem}
                      alt={destaque.imagemAlt ?? destaque.titulo}
                      width={1200}
                      height={900}
                      priority
                      className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                  ) : null}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <p className="absolute left-0 top-0 bg-[#D9A404] px-5 py-2 text-xs font-bold uppercase tracking-[0.3em] text-black">
                    Destaque
                  </p>
                </div>

                <div className="flex flex-col justify-center bg-[#0e0e0e] p-8 md:p-10">
                  <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#D9A404]">
                    {destaque.categoria}
                    {destaque.edicao ? ` · ${destaque.edicao}ª edição` : ""}
                  </p>
                  <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl leading-[0.95] text-white transition group-hover:text-[#D9A404] md:text-5xl">
                    {destaque.titulo}
                  </h2>
                  <p className="mt-5 max-w-xl text-base leading-7 text-white/60">{destaque.resumo}</p>
                  <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-white/35">
                    <time dateTime={destaque.data}>{formatarData(destaque.data)}</time>
                  </p>
                  <span className="skew-tag mt-7 w-fit border-2 border-[#D9A404] px-7 py-3 text-xs font-bold uppercase tracking-[0.2em] text-[#D9A404] transition group-hover:bg-[#D9A404] group-hover:text-black">
                    Ler notícia
                  </span>
                </div>
              </article>
            </Link>

            {demais.length > 0 && (
              <div className="mt-px grid gap-px bg-white/10 md:grid-cols-2 lg:grid-cols-3">
                {demais.map((noticia) => (
                  <Link key={noticia.slug} href={`/noticias/${noticia.slug}`} className="group block bg-[#0e0e0e]">
                    <article className="flex h-full flex-col">
                      {noticia.imagem ? (
                        <div className="relative aspect-[16/10] overflow-hidden">
                          <Image
                            src={noticia.imagem}
                            alt={noticia.imagemAlt ?? noticia.titulo}
                            width={800}
                            height={500}
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                          />
                        </div>
                      ) : null}
                      <div className="flex flex-1 flex-col p-7">
                        <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#D9A404]">
                          {noticia.categoria}
                          {noticia.edicao ? ` · ${noticia.edicao}ª edição` : ""}
                        </p>
                        <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl leading-[0.95] text-white transition group-hover:text-[#D9A404]">
                          {noticia.titulo}
                        </h2>
                        <p className="mt-4 flex-1 text-sm leading-6 text-white/55">{noticia.resumo}</p>
                        <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-white/30">
                          <time dateTime={noticia.data}>{formatarData(noticia.data)}</time>
                        </p>
                      </div>
                    </article>
                  </Link>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      <SiteFooter />
      <StickyAdBar />
    </main>
  );
}
