import Image from "next/image";
import type { Noticia } from "../noticias/noticias";

/**
 * Capa de uma notícia. Se a notícia tem foto, usa a foto; se não tem,
 * desenha um card da marca com o número da edição — fica melhor do que
 * repetir a mesma foto em várias matérias.
 */
export function CapaNoticia({
  noticia,
  className = "",
  priority = false,
  sizes,
}: {
  noticia: Noticia;
  className?: string;
  priority?: boolean;
  sizes?: { width: number; height: number };
}) {
  if (noticia.imagem) {
    return (
      <Image
        src={noticia.imagem}
        alt={noticia.imagemAlt ?? noticia.titulo}
        width={sizes?.width ?? 1200}
        height={sizes?.height ?? 800}
        priority={priority}
        className={className}
      />
    );
  }

  return (
    <div
      className={`flex items-center justify-center bg-bg-deep ${className}`}
      style={{
        backgroundImage:
          "radial-gradient(circle at 70% 30%, rgba(217,164,4,.3), transparent 60%)",
      }}
      aria-hidden="true"
    >
      <div className="flex flex-col items-center px-4 text-center">
        {noticia.edicao ? (
          <span className="font-[family-name:var(--font-display)] text-6xl leading-none text-gold md:text-7xl">
            {noticia.edicao}ª
          </span>
        ) : null}
        <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.3em] text-white/55">
          {noticia.edicao ? "Edição" : "X1 da Norte"}
        </span>
      </div>
    </div>
  );
}
