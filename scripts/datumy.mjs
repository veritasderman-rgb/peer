#!/usr/bin/env node
/* Data zveřejnění a poslední změny obsahu z historie gitu → data/datumy.json (čte lib/datumy.ts).
   Jde do strukturovaných dat (datePublished, dateModified), og:article a sitemapy.
   Spouští se ručně po úpravě obsahu (`npm run datumy`) a výsledek se commituje: build na Vercelu má jen
   mělký klon, z něj by všechna data vyšla jako den posledního commitu. Proto skript v mělkém klonu skončí chybou. */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const git = (...args) => execFileSync("git", args, { cwd: ROOT, encoding: "utf8" }).trim();

if (git("rev-parse", "--is-shallow-repository") === "true") {
  console.error("datumy: mělký klon bez historie. Spusť `git fetch --unshallow` a zkus to znovu.");
  process.exit(1);
}

/* dny (RRRR-MM-DD) všech commitů, které se dotkly některého ze souborů; od nejnovějšího.
   --follow nejde použít pro víc souborů najednou, přejmenování se tu neřeší. */
function dny(soubory) {
  const existujici = soubory.filter((f) => fs.existsSync(path.join(ROOT, f)));
  if (!existujici.length) return [];
  return git("log", "--format=%ad", "--date=short", "--", ...existujici).split("\n").filter(Boolean);
}

const slugy = fs
  .readdirSync(path.join(ROOT, "topics"))
  .filter((f) => f.endsWith(".tsx"))
  .map((f) => f.replace(/\.tsx$/, ""))
  .sort();

const temata = {};
const kapitoly = {};
for (const slug of slugy) {
  const t = dny([`topics/${slug}.tsx`, `data/${slug}.json`]);
  if (t.length) temata[slug] = { zverejneno: t.at(-1), zmeneno: t[0] };
  const k = dny([`content/${slug}-plne-zneni.ts`]);
  if (k.length) kapitoly[slug] = k[0];
}
const evaluace = dny(["content/evaluace.ts"]);
if (evaluace.length) kapitoly.evaluace = evaluace[0];
const strategie = Object.values(kapitoly).sort().at(-1);

const out = path.join(ROOT, "data", "datumy.json");
fs.writeFileSync(out, JSON.stringify({ temata, kapitoly, strategie }, null, 2) + "\n");
console.log(`data/datumy.json: ${Object.keys(temata).length} témat, ${Object.keys(kapitoly).length} kapitol, strategie ${strategie}`);
