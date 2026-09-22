import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter, SiteHeader } from "../../components/SiteChrome";
import { StickyAdBar } from "../../components/StickyAdBar";
import { SITE, SITE_URL } from "../../site";
import { medirImagem } from "../medidas";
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
  const capa = noticia.imagem ? medirImagem(noticia.imagem) : null;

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
    <main className="min-h-screen bg-bg pb-[92px] font-[family-name:var(--font-tag)] text-ink selection:bg-gold selection:text-on-gold md:pb-[118px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="border-b-4 border-gold bg-bg-deep">
        <SiteHeader />
        <div className="mx-auto max-w-3xl px-6 pb-14 pt-4 lg:px-8">
          <nav aria-label="Você está aqui" className="text-xs font-bold uppercase tracking-[0.2em] text-faint">
            <Link href="/" className="transition hover:text-gold">Início</Link>
            <span className="px-2">/</span>
            <Link href="/noticias" className="transition hover:text-gold">Notícias</Link>
          </nav>

          {noticia.rascunho ? (
            <p className="mt-6 border-2 border-gold bg-gold/10 px-5 py-3 text-xs font-bold uppercase tracking-[0.2em] text-gold">
              Rascunho — não aparece na listagem nem no Google
            </p>
          ) : null}

          <p className="mt-6 text-xs font-bold uppercase tracking-[0.3em] text-gold">
            {noticia.categoria}
            {noticia.edicao ? ` · ${noticia.edicao}ª edição` : ""}
          </p>
          <h1 className="mt-4 font-[family-name:var(--font-display)] text-5xl leading-[0.9] text-ink-strong md:text-7xl">
            {noticia.titulo}
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted">{noticia.resumo}</p>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-faint">
            <time dateTime={noticia.data}>{formatarData(noticia.data)}</time>
            {noticia.atualizadaEm ? (
              <> · Atualizada em <time dateTime={noticia.atualizadaEm}>{formatarData(noticia.atualizadaEm)}</time></>
            ) : null}
          </p>
        </div>
      </div>

      {/* A capa aparece inteira: foto em pé fica numa coluna estreita e
          foto deitada ocupa a largura toda. Sem foto, a matéria começa
          direto no texto — um card vazio fica pior do que capa nenhuma. */}
      {noticia.imagem ? (
        <div className="mx-auto max-w-5xl px-6 pt-12 lg:px-8">
          <div
            className={`overflow-hidden bg-surface ${
              capa!.retrato ? "mx-auto max-w-[540px]" : ""
            }`}
          >
            <Image
              src={noticia.imagem}
              alt={noticia.imagemAlt ?? noticia.titulo}
              width={capa!.largura}
              height={capa!.altura}
              priority
              sizes={capa!.retrato ? "(max-width: 640px) 100vw, 540px" : "(max-width: 1024px) 100vw, 1024px"}
              className="h-auto w-full"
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
                className="mt-12 font-[family-name:var(--font-display)] text-4xl leading-none text-gold first:mt-0 md:text-5xl"
              >
                {bloco.texto}
              </h2>
            );
          }

          if (bloco.tipo === "lista") {
            return (
              <ul key={index} className="mt-6 grid gap-3">
                {bloco.itens.map((item) => (
                  <li key={item} className="flex gap-3 text-base leading-7 text-muted">
                    <span aria-hidden="true" className="mt-[10px] h-2 w-2 shrink-0 bg-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            );
          }

          if (bloco.tipo === "foto") {
            const medida = medirImagem(bloco.src);
            return (
              <figure key={index} className={`mt-10 ${medida.retrato ? "mx-auto max-w-[520px]" : ""}`}>
                <div className="overflow-hidden bg-surface">
                  <Image
                    src={bloco.src}
                    alt={bloco.alt}
                    width={medida.largura}
                    height={medida.altura}
                    sizes={medida.retrato ? "(max-width: 640px) 100vw, 520px" : "(max-width: 768px) 100vw, 768px"}
                    className="h-auto w-full"
                  />
                </div>
                {bloco.legenda ? (
                  <figcaption className="mt-3 border-l-2 border-gold pl-4 text-sm leading-6 text-faint">
                    {bloco.legenda}
                  </figcaption>
                ) : null}
              </figure>
            );
          }

          if (bloco.tipo === "placar") {
            return (
              <div key={index} className="mt-8 border-2 border-gold bg-surface">
                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 p-6 md:p-7">
                  <p className="font-[family-name:var(--font-display)] text-2xl leading-tight text-ink-strong md:text-3xl">
                    {bloco.casa}
                  </p>
                  <p className="bg-gold px-5 py-2 text-center font-[family-name:var(--font-display)] text-2xl leading-none text-on-gold md:text-3xl">
                    {bloco.resultado}
                  </p>
                  <p className="text-right font-[family-name:var(--font-display)] text-2xl leading-tight text-ink-strong md:text-3xl">
                    {bloco.visitante}
                  </p>
                </div>
                {bloco.nota ? (
                  <p className="border-t border-line px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-faint md:px-7">
                    {bloco.nota}
                  </p>
                ) : null}
              </div>
            );
          }

          if (bloco.tipo === "destaque") {
            return (
              <p
                key={index}
                className="mt-8 border-l-4 border-gold bg-veil px-6 py-5 font-[family-name:var(--font-display)] text-2xl leading-tight text-ink-strong md:text-3xl"
              >
                {bloco.texto}
              </p>
            );
          }

          return (
            <p key={index} className="mt-6 text-base leading-8 text-muted first:mt-0 md:text-lg">
              {bloco.texto}
            </p>
          );
        })}

        <div className="mt-14 border-2 border-gold p-8">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">Entre no radar</p>
          <p className="mt-4 text-lg leading-8 text-muted">
            Faz um vídeo, posta no Instagram marcando{" "}
            <span className="font-bold text-ink-strong">@x1_danorte</span> e desafia o jogador que você quer enfrentar ou nos chame na DM.
          </p>
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="skew-tag mt-7 inline-flex bg-gold px-7 py-4 text-sm font-bold uppercase tracking-[0.2em] text-on-gold transition hover:bg-ink-strong hover:text-bg"
          >
            Marcar no Instagram
          </a>
        </div>
      </article>

      {outras.length > 0 ? (
        <section className="border-t border-line bg-surface py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="font-[family-name:var(--font-display)] text-4xl text-ink-strong md:text-5xl">
              MAIS DA <span className="text-gold">NORTE</span>
            </h2>
            <div className="mt-8 grid gap-px bg-line md:grid-cols-3">
              {outras.map((item) => (
                <Link key={item.slug} href={`/noticias/${item.slug}`} className="group bg-surface p-7">
                  <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">{item.categoria}</p>
                  <p className="mt-3 font-[family-name:var(--font-display)] text-2xl leading-tight text-ink-strong transition group-hover:text-gold">
                    {item.titulo}
                  </p>
                  <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-faint">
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
