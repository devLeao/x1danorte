"use client";

import { useSyncExternalStore } from "react";

export type Tema = "dark" | "light";

/**
 * Roda antes da página pintar, para o tema salvo não "piscar" no carregamento.
 * É injetado como script inline no <head> pelo layout.
 */
export const scriptAntiPiscada = `
(function(){try{var t=localStorage.getItem('x1-tema');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();
`;

/** O tema mora no atributo data-theme do <html>; aqui só observamos ele. */
function assinar(aoMudar: () => void) {
  const observador = new MutationObserver(aoMudar);
  observador.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observador.disconnect();
}

function lerTema(): Tema {
  return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  // No servidor o tema é sempre o escuro (o padrão do <html> no layout).
  const tema = useSyncExternalStore(assinar, lerTema, () => "dark" as Tema);

  const trocar = () => {
    const novo: Tema = tema === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", novo);
    try {
      localStorage.setItem("x1-tema", novo);
    } catch {
      // navegação privada: só não guarda a preferência
    }
  };

  return (
    <button
      type="button"
      onClick={trocar}
      className={`theme-toggle ${className}`}
      aria-label={tema === "dark" ? "Mudar para o tema claro" : "Mudar para o tema escuro"}
      title={tema === "dark" ? "Tema claro" : "Tema escuro"}
    >
      {tema === "light" ? (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4.2" />
          <path d="M12 2.6v2.2M12 19.2v2.2M21.4 12h-2.2M4.8 12H2.6M18.6 5.4l-1.6 1.6M7 17l-1.6 1.6M18.6 18.6 17 17M7 7 5.4 5.4" />
        </svg>
      )}
    </button>
  );
}
