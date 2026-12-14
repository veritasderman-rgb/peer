import data from "@/data/datumy.json";

/* Data zveřejnění a poslední změny obsahu pro strukturovaná data (datePublished, dateModified),
   og:article a sitemapu. data/datumy.json vyrábí `npm run datumy` z historie gitu: build na Vercelu
   má jen mělký klon bez historie, proto je soubor v repu. Po úpravě obsahu tématu nebo kapitoly
   skript spusť znovu a změnu commitni. */
export const STRATEGIE_VYDANA = "2026-09-02";

export const datumy = data as {
  /* stránka tématu: topics/<slug>.tsx + data/<slug>.json */
  temata: Record<string, { zverejneno: string; zmeneno: string }>;
  /* plné znění kapitoly: content/<slug>-plne-zneni.ts */
  kapitoly: Record<string, string>;
  /* nejnovější změna v plném znění */
  strategie: string;
};
