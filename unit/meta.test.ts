import { describe, expect, it } from "vitest";
import { zakladObrazku } from "@/lib/meta";

describe("zakladObrazku", () => {
  it("na náhledu míří na adresu náhledu", () => {
    expect(zakladObrazku({ VERCEL_ENV: "preview", VERCEL_BRANCH_URL: "vetev.example", VERCEL_URL: "nasazeni.example" })).toBe("https://vetev.example");
    expect(zakladObrazku({ VERCEL_ENV: "preview", VERCEL_URL: "nasazeni.example" })).toBe("https://nasazeni.example");
  });

  it("jinde nechá cestu relativní, doplní ji metadataBase", () => {
    expect(zakladObrazku({})).toBe("");
    expect(zakladObrazku({ VERCEL_ENV: "production", VERCEL_URL: "nasazeni.example" })).toBe("");
  });
});
