import { describe, expect, it } from "vitest";
import { jsonLdText } from "@/lib/json-ld";

describe("jsonLdText", () => {
  it("data neukončí skript a po parsování zůstanou stejná", () => {
    const data = { name: "</script><script>alert(1)</script>", text: "<!-- <SCRIPT>", "</klic>": ["a < b"] };
    const text = jsonLdText(data);
    expect(text).not.toContain("<");
    expect(text).toContain("\\u003c/script>");
    expect(JSON.parse(text)).toEqual(data);
  });
});
