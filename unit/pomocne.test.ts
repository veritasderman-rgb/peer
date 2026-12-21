import { afterEach, describe, expect, it, vi } from "vitest";
import { citelne } from "@/lib/citelne";
import { KOD_MZDA_MAX, KOD_MZDA_MIN, dekoduj, zakoduj } from "@/lib/kviz";

describe("kód výsledku kvízu v adrese", () => {
  it("přežije zakódování a dekódování", () => {
    expect(dekoduj(zakoduj([2, 1, 0, 1, 0], 49215.4))).toEqual({ odpovedi: [2, 1, 0, 1, 0], mzda: 49215 });
  });

  it("mzda je nepovinná a mimo meze se zahodí", () => {
    expect(dekoduj("0-0-0-0-0")?.mzda).toBeNull();
    expect(dekoduj(`0-0-0-0-0-${KOD_MZDA_MIN - 1}`)?.mzda).toBeNull();
    expect(dekoduj(`0-0-0-0-0-${KOD_MZDA_MAX + 1}`)?.mzda).toBeNull();
    expect(dekoduj(`0-0-0-0-0-${KOD_MZDA_MAX}`)?.mzda).toBe(KOD_MZDA_MAX);
  });

  it.each(["", "0-0-0-0", "0-0-0-0-0-20000-1", "9-0-0-0-0", "a-0-0-0-0", "0--0-0-0"])("odmítne %j", (kod) => {
    expect(dekoduj(kod)).toBeNull();
  });
});

describe("citelne", () => {
  it("vrací foneticky psané zkratky na běžný zápis", () => {
    expect(citelne("Dépéhá a dépéhá.")).toBe("DPH a DPH.");
  });
});

describe("media", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it("přesměruje na úložiště jen velké soubory, titulky nechá na webu", async () => {
    vi.stubEnv("NEXT_PUBLIC_MEDIA_URL", "https://media.invalid/");
    vi.resetModules();
    const { media } = await import("@/lib/site");
    expect(media("/video/a.mp4")).toBe("https://media.invalid/video/a.mp4");
    expect(media("/audio/a.mp3")).toBe("https://media.invalid/audio/a.mp3");
    expect(media("/video/a.vtt")).toBe("/video/a.vtt");
    expect(media("/pirati-logo.svg")).toBe("/pirati-logo.svg");
  });
});
