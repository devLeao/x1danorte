import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter, SiteHeader } from "../../components/SiteChrome";
import { StickyAdBar } from "../../components/StickyAdBar";
import { SITE, SITE_URL } from "../../site";
import { formatarData, getNoticia, noticias, noticiasPublicadas } from "../noticias";

export function generateStaticParams() {
  return noticias.map((noticia) => ({ slug: noticia.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const noticia = getNoticia(slug);

  if (!noticia) return {};

  const url = `${SITE_URL}/noticias/${noticia.slug}`;

  return {
    title: noticia.titulo,
    description: noticia.resumo,
    alternates: { canonical: `/noticias/${noticia.slug}` },
    // Rascunho fica fora do Google até você apagar a flag no arquivo de notícias.
    robots: noticia.rascunho ? { index: false, follow: false } : undefined,
    openGraph: {
      type: "article",
      url,
      title: noticia.titulo,
      description: noticia.resumo,
      publishedTime: noticia.data,
      modifiedTime: noticia.atualizadaEm ?? noticia.data,
      authors: [SITE.name],
      images: noticia.imagem ? [{ url: noticia.imagem }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: noticia.titulo,
      description: noticia.resumo,
    },
  };
}

export default async function NoticiaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const noticia = getNoticia(slug);

  if (!noticia) notFound();

  const outras = noticiasPublicadas.filter((item) => item.slug !== noticia.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: noticia.titulo,
    description: noticia.resumo,
    datePublished: noticia.data,
    dateModified: noticia.atualizadaEm ?? noticia.data,
    inLanguage: "pt-BR",
    mainEntityOfPage: `${SITE_URL}/noticias/${noticia.slug}`,
    image: noticia.imagem ? [`${SITE_URL}${noticia.imagem}`] : undefined,
    author: { "@type": "Organization", name: SITE.name, url: SITE_URL },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png` },
    },
  };

  return (
    <main className="min-h-screen bg-[#0A0A0A] pb-[92px] font-[family-name:var(--font-tag)] text-[#F5F5F5] selection:bg-[#D9A404] selection:text-black md:pb-[118px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="border-b-4 border-[#D9A404] bg-black">
        <SiteHeader />
        <div className="mx-auto max-w-3xl px-6 pb-14 pt-4 lg:px-8">
          <nav aria-label="Você está aqui" className="text-xs font-bold uppercase tracking-[0.2em] text-white/35">
            <Link href="/" className="transition hover:text-[#D9A404]">Início</Link>
            <span className="px-2">/</span>
            <Link href="/noticias" className="transition hover:text-[#D9A404]">Notícias</Link>
          </nav>

          {noticia.rascunho ? (
            <p className="mt-6 border-2 border-[#D9A404] bg-[#D9A404]/10 px-5 py-3 text-xs font-bold uppercase tracking-[0.2em] text-[#D9A404]">
              Rascunho — não aparece na listagem nem no Google
            </p>
          ) : null}

          <p className="mt-6 text-xs font-bold uppercase tracking-[0.3em] text-[#D9A404]">
            {noticia.categoria}
            {noticia.edicao ? ` · ${noticia.edicao}ª edição` : ""}
          </p>
          <h1 className="mt-4 font-[family-name:var(--font-display)] text-5xl leading-[0.9] text-white md:text-7xl">
            {noticia.titulo}
          </h1>
          <p className="mt-6 text-lg leading-8 text-white/65">{noticia.resumo}</p>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-white/35">
            <time dateTime={noticia.data}>{formatarData(noticia.data)}</time>
            {noticia.atualizadaEm ? (
              <> · Atualizada em <time dateTime={noticia.atualizadaEm}>{formatarData(noticia.atualizadaEm)}</time></>
            ) : null}
          </p>
        </div>
      </div>

      {noticia.imagem ? (
        <div className="mx-auto max-w-5xl px-6 pt-12 lg:px-8">
          <div className="relative aspect-[16/10] overflow-hidden bg-[#0e0e0e] md:aspect-[16/8]">
            <Image
              src={noticia.imagem}
              alt={noticia.imagemAlt ?? noticia.titulo}
              width={1400}
              height={900}
              priority
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      ) : null}

      <article className="mx-auto max-w-3xl px-6 py-14 lg:px-8">
        {noticia.conteudo.map((bloco, index) => {
          if (bloco.tipo === "subtitulo") {
            return (
              <h2
                key={index}
                className="mt-12 font-[family-name:var(--font-display)] text-4xl leading-none text-[#D9A404] first:mt-0 md:text-5xl"
              >
                {bloco.texto}
              </h2>
            );
          }

          if (bloco.tipo === "lista") {
            return (
              <ul key={index} className="mt-6 grid gap-3">
                {bloco.itens.map((item) => (
                  <li key={item} className="flex gap-3 text-base leading-7 text-white/70">
                    <span aria-hidden="true" className="mt-[10px] h-2 w-2 shrink-0 bg-[#D9A404]" />
                    {item}
                  </li>
                ))}
              </ul>
            );
          }

          if (bloco.tipo === "destaque") {
            return (
              <p
                key={index}
                className="mt-8 border-l-4 border-[#D9A404] bg-white/[.03] px-6 py-5 font-[family-name:var(--font-display)] text-2xl leading-tight text-white md:text-3xl"
              >
                {bloco.texto}
              </p>
            );
          }

          return (
            <p key={index} className="mt-6 text-base leading-8 text-white/70 first:mt-0 md:text-lg">
              {bloco.texto}
            </p>
          );
        })}

        <div className="mt-14 border-2 border-[#D9A404] p-8">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#D9A404]">Entre no radar</p>
          <p className="mt-4 text-lg leading-8 text-white/70">
            Faz um vídeo, posta no Instagram marcando{" "}
            <span className="font-bold text-white">@x1_danorte</span> e desafia o jogador que você quer enfrentar ou nos chame na DM.
          </p>
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="skew-tag mt-7 inline-flex bg-[#D9A404] px-7 py-4 text-sm font-bold uppercase tracking-[0.2em] text-black transition hover:bg-white"
          >
            Marcar no Instagram
          </a>
        </div>
      </article>

      {outras.length > 0 ? (
        <section className="border-t border-white/10 bg-[#0e0e0e] py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="font-[family-name:var(--font-display)] text-4xl text-white md:text-5xl">
              MAIS DA <span className="text-[#D9A404]">NORTE</span>
            </h2>
            <div className="mt-8 grid gap-px bg-white/10 md:grid-cols-3">
              {outras.map((item) => (
                <Link key={item.slug} href={`/noticias/${item.slug}`} className="group bg-[#0e0e0e] p-7">
                  <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#D9A404]">{item.categoria}</p>
                  <p className="mt-3 font-[family-name:var(--font-display)] text-2xl leading-tight text-white transition group-hover:text-[#D9A404]">
                    {item.titulo}
                  </p>
                  <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-white/30">
                    <time dateTime={item.data}>{formatarData(item.data)}</time>
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <SiteFooter />
      <StickyAdBar />
    </main>
  );
}
