import type { MetadataRoute } from "next";
import { topics } from "@/topics";
import { abs, media } from "@/lib/site";
import { kapitoly } from "@/lib/strategie";
import { RUBRIKA_CESTA, cestaKomentare, serazeneKomentare } from "@/lib/komentare";

/* Sitemapa: úvodka, přehledové stránky a všech 14 témat (s obrázky a videi, ať je indexují i vyhledávače videí). */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const staticke: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/pribeh", priority: 0.9 },
    { path: "/videa", priority: 0.8 },
    { path: "/dopad", priority: 0.8 },
    { path: "/kolik-ti-to-prinese", priority: 0.8 },
    { path: "/moje-obec", priority: 0.7 },
    { path: "/otazky", priority: 0.7 },
    { path: "/en", priority: 0.6 },
    { path: "/kdo-je-kdo", priority: 0.7 },
    { path: "/strategie", priority: 0.9 },
    { path: "/hospodarska-strategie", priority: 0.8 },
    ...kapitoly.map((k) => ({ path: `/strategie/${k.slug}`, priority: 0.8 })),
    { path: "/o-webu", priority: 0.5 },
    { path: RUBRIKA_CESTA, priority: 0.8 },
    { path: "/hledat", priority: 0.4 },
  ];
  return [
    ...staticke.map((s) => ({ url: abs(s.path), lastModified, changeFrequency: "weekly" as const, priority: s.priority })),
    ...topics.map((t) => ({
      url: abs(`/${t.slug}`),
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.9,
      images: [abs(`/${t.slug}/opengraph-image`)],
      videos: t.video
        ? [
            {
              title: t.video.titulek,
              thumbnail_loc: abs(t.video.poster ?? media(`/video/${t.slug}-poster.jpg`)),
              description: t.popisMeta,
              content_loc: abs(t.video.wide),
            },
          ]
        : undefined,
    })),
    /* komentáře rubriky „Co si o tom myslíme“: datum poslední změny = datum zveřejnění */
    ...serazeneKomentare.map((k) => ({
      url: abs(cestaKomentare(k)),
      lastModified: new Date(k.datum),
      changeFrequency: "monthly" as const,
      priority: 0.6,
      images: [abs(k.obrazek.src)],
    })),
  ];
}
