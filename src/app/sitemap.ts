import type { MetadataRoute } from "next";
import { DECKS } from "@/data/decks";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const estaticas: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/mazos`, changeFrequency: "monthly", priority: 0.9 },
  ];

  const mazos: MetadataRoute.Sitemap = DECKS.map((d) => ({
    url: `${SITE_URL}/mazos/${d.id}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const juego: MetadataRoute.Sitemap = DECKS.map((d) => ({
    url: `${SITE_URL}/deck/${d.id}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...estaticas, ...mazos, ...juego];
}
