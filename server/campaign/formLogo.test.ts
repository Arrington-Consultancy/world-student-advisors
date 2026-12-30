import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "fs";

/**
 * Tim Hunt, 30 December 2026: "I added the logo onto the forms, could this be
 * seen on the Landing pages?" Pipedrive leaves a form's logo out when the form
 * is embedded, so the two pages show it themselves, above the form.
 */
const read = (path: string) => readFileSync(path, "utf8");
const LOGO = read("client/src/components/WsaFormLogo.tsx");

describe("the logo above Juliet's and Winnie's forms", () => {
  it("is the site's own logo file with his strapline", () => {
    const src = LOGO.match(/src="([^"]+)"/)?.[1] ?? "";
    expect(existsSync(`client/public${src}`)).toBe(true);
    expect(LOGO).toContain('"Your Future is Our Mission"');
    expect(LOGO).toContain('alt="World Student Advisors"');
  });

  it("is shown once on each page, directly before the form", () => {
    for (const [page, form] of [
      ["client/src/pages/SpeakToJuliet.tsx", 'className="pipedriveWebForms'],
      ["client/src/pages/SpeakToWinnie.tsx", "<PipedriveFormEmbed"],
    ]) {
      const source = read(page);
      expect(source.match(/<WsaFormLogo/g), page).toHaveLength(1);
      const gap = source.indexOf(form) - source.indexOf("<WsaFormLogo");
      expect(gap, page).toBeGreaterThan(0);
      expect(gap, page).toBeLessThan(120);
    }
  });
});
