import type { MetadataRoute } from "next";
import { abs } from "@/lib/site";

/* Roboti vyhledávačů s generovanými odpověďmi a asistentů. Pravidlo pro „*“ je pouští taky; jmenovitě tu jsou,
   aby bylo z robots.txt na první pohled vidět, že je web chce (a kdyby se „*“ někdy zpřísnilo, zůstanou povolení). */
const AI_ROBOTI = [
  "GPTBot", "OAI-SearchBot", "ChatGPT-User",
  "ClaudeBot", "Claude-SearchBot", "Claude-User",
  "PerplexityBot", "Perplexity-User",
  "Google-Extended", "Applebot-Extended", "CCBot",
];

/* Skrytá stránka pro garanty. Zákaz musí být u obou skupin: jmenovaný robot se řídí jen tou svou. */
const ZAKAZANO = "/overeni";

/* Vše ostatní je veřejné; vyhledávače a asistenti dostanou i llms.txt (viz app/llms.txt/route.ts). */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ZAKAZANO },
      { userAgent: AI_ROBOTI, allow: "/", disallow: ZAKAZANO },
    ],
    sitemap: abs("/sitemap.xml"),
  };
}
