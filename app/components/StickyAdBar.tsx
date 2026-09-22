"use client";

import { useState } from "react";
import { SITE } from "../site";

export function StickyAdBar() {
  const [muted, setMuted] = useState(true);

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t-2 border-[#D9A404] bg-black">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-3 py-2 md:gap-4 md:px-6 md:py-3">
        <span className="hidden shrink-0 bg-[#D9A404] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-black sm:inline-flex">
          Patrocinado
        </span>

        <a
          href={SITE.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Anuncie aqui: fale com a gente no WhatsApp"
          className="relative flex-1 overflow-hidden border border-white/10 bg-[#0a0a0a] transition hover:border-[#D9A404]"
        >
          <video
            className="block h-[56px] w-full object-contain md:hidden"
            src="/anuncios.mp4"
            autoPlay
            muted={muted}
            loop
            playsInline
            preload="metadata"
          />
          <video
            className="hidden h-[76px] w-full object-contain md:block"
            src="/videoparapc.mp4"
            autoPlay
            muted={muted}
            loop
            playsInline
            preload="metadata"
          />
        </a>

        <div className="hidden shrink-0 md:block">
          <button
            type="button"
            onClick={() => setMuted((prev) => !prev)}
            aria-label={muted ? "Ativar som do anúncio" : "Silenciar anúncio"}
            className="footer-icon-button h-11 w-11"
          >
            {muted ? (
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" /><path d="m16 9 4 4M20 9l-4 4" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" /><path d="M16 8a4 4 0 0 1 0 8" /><path d="M18.5 5.5a8 8 0 0 1 0 13" /></svg>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
