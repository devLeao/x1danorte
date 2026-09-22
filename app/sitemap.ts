import type { MetadataRoute } from "next";
import { noticiasPublicadas } from "./noticias/noticias";
import { SITE_URL } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  const maisRecente = noticiasPublicadas[0]?.data;

  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/noticias`,
      lastModified: maisRecente ? new Date(`${maisRecente}T12:00:00-03:00`) : new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...noticiasPublicadas.map((noticia) => ({
      url: `${SITE_URL}/noticias/${noticia.slug}`,
      lastModified: new Date(`${noticia.atualizadaEm ?? noticia.data}T12:00:00-03:00`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
