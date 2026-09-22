// Dados centrais do site. Usados na metadata, no sitemap e nos dados estruturados.
export const SITE_URL = "https://x1danorte.vercel.app";

export const SITE = {
  name: "X1 da Norte",
  shortName: "X1 da Norte",
  city: "Belo Horizonte",
  state: "MG",
  region: "Belo Horizonte e região metropolitana",
  instagram: "https://www.instagram.com/x1_danorte/",
  youtube: "https://www.youtube.com/@X1Danorte",
  whatsapp: "https://wa.me/5531987373781",
  phone: "+55 31 98737-3781",
  email: "leandrofls16@gmail.com",
} as const;

// Próximo evento — mantenha em sincronia com NEXT_EVENT_DATE em app/page.tsx.
export const NEXT_EVENT = {
  name: "X1 da Norte — 4ª Edição",
  startDate: "2026-11-01T00:00:00-03:00",
  venue: "Arena Águia Dourada",
  city: "Belo Horizonte",
  state: "MG",
} as const;
