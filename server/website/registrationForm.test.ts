import { afterEach, describe, expect, it, vi } from "vitest";
import { readFileSync, readdirSync, statSync } from "fs";
import path from "path";
import {
  FIRST_CONTACT,
  ORIGINAL_REGISTRATION_FORM_URL,
  REGISTRATION_FORM_URL,
  REGISTRATION_THANK_YOU,
  REGISTRATION_THANK_YOU_PATH,
  reportRegistrationConversionOnce,
} from "../../client/src/lib/registrationForm";
import { isValidClientRoute } from "../../shared/routes";
import { ALL_PRERENDER_ROUTES } from "../../shared/prerenderRoutes";
import { SEO_MAP, shouldNoindex } from "../../shared/seo";
import { PIPEDRIVE_LOADER_SRC } from "../../client/src/lib/advisorLandingPage";
import { CLAUDIA_PAGE } from "../../client/src/lib/speakToClaudia";

/**
 * Tim Hunt's Pipedrive Website Registration Form (14 November 2026). What
 * these hold: every "Start Your Application" button leads to /contact, where
 * his form is embedded exactly as he sent it; a campaign hand-off still gets
 * the website's own form; the page no longer promises a Student Portal
 * account; /contact/thank-you reports the site's one Google Ads conversion
 * once per arrival, and is private.
 *
 * Since 20 December 2026 the form is his revised one, on /contact and on
 * Claudia's page, the two places he named. The original stays in the code
 * as the backup he asked for. It stayed on the Nigeria page, which he did
 * not name, until 22 December 2026, when it was no longer in Pipedrive and
 * the page was showing "The form you are looking for doesn't exist". No
 * page embeds it now.
 */

const CONTACT = readFileSync("client/src/pages/Contact.tsx", "utf8");
const THANK_YOU_PAGE = readFileSync("client/src/pages/ContactThankYou.tsx", "utf8");
const SITEMAP = readFileSync("client/public/sitemap.xml", "utf8");
const APP = readFileSync("client/src/App.tsx", "utf8");
const MAIN = readFileSync("client/src/main.tsx", "utf8");
const NIGERIA = readFileSync("client/src/pages/NigeriaPostgraduate.tsx", "utf8");

const stripComments = (src: string) => src.replace(/\/\*[\s\S]*?\*\//g, " ").replace(/(^|[^:])\/\/.*$/gm, "$1");

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap(name => {
    const full = path.join(dir, name);
    return statSync(full).isDirectory() ? sourceFiles(full) : /\.tsx$/.test(name) ? [full] : [];
  });
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("Tim's form", () => {
  it("is the revised one he sent on 20 December 2026, exactly", () => {
    expect(REGISTRATION_FORM_URL).toBe(
      "https://webforms.pipedrive.com/f/6FCGCDPyHvrRVv46h4R7PYk50MMABsPCxZTJSC0gkVtplQPrBqvO52LnaWa14g6ZNh",
    );
    // His embed code names Pipedrive's loader; the site loads the same one.
    expect(PIPEDRIVE_LOADER_SRC).toBe("https://webforms.pipedrive.com/f/loader");
  });

  it("is what every Start Your Application button leads to: all of them go to /contact", () => {
    let buttons = 0;
    for (const file of sourceFiles("client/src")) {
      const lines = stripComments(readFileSync(file, "utf8")).split("\n");
      lines.forEach((line, i) => {
        if (!/>\s*Start your application\s*</i.test(line) && !/^\s*Start your application\s*$/i.test(line)) return;
        // The Contact page's own heading is not a button.
        if (/<h2/.test(lines[i - 1] ?? "") || /<h2/.test(line)) return;
        const before = lines.slice(Math.max(0, i - 8), i + 1).join("\n");
        // The website form's own submit button, kept for campaign hand-offs, is not a link.
        if (before.includes("Submitting")) return;
        const hrefs = [...before.matchAll(/href=\{?"([^"]+)"/g)].map(m => m[1]);
        expect(hrefs.at(-1), `${file}:${i + 1}`).toBe("/contact");
        buttons++;
      });
    }
    expect(buttons).toBeGreaterThanOrEqual(10);
  });

  it("is embedded on /contact, through Pipedrive's loader", () => {
    expect(CONTACT).toContain("embedUrl={REGISTRATION_FORM_URL}");
    expect(CONTACT).toContain('import PipedriveFormEmbed from "@/components/PipedriveFormEmbed"');
  });

  it("leaves a campaign hand-off with the website's own form, so it still reaches that campaign's staff", () => {
    const code = stripComments(CONTACT);
    expect(code).toContain("campaignHandoff ? (\n                  <StudentForm />");
    expect(code).toContain('isCampaignSlug(fromUrl) || recallCampaign() !== ""');
  });

  it("no longer promises a Student Portal account, which a Pipedrive form cannot create", () => {
    expect(CONTACT).not.toContain("You'll also get your own Student Portal account");
    expect(CONTACT).toContain("a member of our team will contact you personally");
  });
});

describe("Tim's revised form of 20 December 2026", () => {
  // Tim Hunt, 20 December 2026: "Please replace the existing Pipedrive
  // registration form in both locations: 1. Main WSA website registration
  // page. 2. Claudia's personal landing page."
  it("is on the two pages he named, /contact and Claudia's page", () => {
    expect(stripComments(CONTACT).match(/embedUrl=\{REGISTRATION_FORM_URL\}/g)).toHaveLength(1);
    expect(CLAUDIA_PAGE.form.embedUrl).toBe(REGISTRATION_FORM_URL);
  });

  // "The original embed code is retained as a backup."
  it("keeps the original form of 14 November 2026 as the backup, exactly as he sent it", () => {
    expect(ORIGINAL_REGISTRATION_FORM_URL).toBe(
      "https://webforms.pipedrive.com/f/ctvQhNxYDb7IJn9tWaOdddYbPkg4UqRGmkTf7T91AfKENzMr8pOcVbBKsWgerujteP",
    );
    expect(ORIGINAL_REGISTRATION_FORM_URL).not.toBe(REGISTRATION_FORM_URL);
  });

  // He named two places, so the Nigeria page kept the original. On
  // 22 December 2026 the original was no longer in Pipedrive ("The form you
  // are looking for doesn't exist") and the page had no working form.
  it("has the Nigeria page on the revised form, now the original is gone from Pipedrive", () => {
    const code = stripComments(NIGERIA);
    expect(code.match(/embedUrl=\{REGISTRATION_FORM_URL\}/g)).toHaveLength(1);
    expect(code).not.toContain("ORIGINAL_REGISTRATION_FORM_URL");
  });

  // A page that embeds a form Pipedrive no longer has shows Pipedrive's
  // error where the form should be, and takes no registrations.
  it("embeds the original form on no page at all", () => {
    const original = ORIGINAL_REGISTRATION_FORM_URL.split("/").at(-1)!;
    const everySource = (dir: string): string[] =>
      readdirSync(dir).flatMap(name => {
        const full = path.join(dir, name);
        return statSync(full).isDirectory() ? everySource(full) : /\.tsx?$/.test(name) ? [full] : [];
      });
    // The one file that may name it is the one that keeps it as the backup.
    const keeper = path.join("client", "src", "lib", "registrationForm.ts");
    const users = everySource("client/src").filter(file => {
      if (file === keeper) return false;
      const code = stripComments(readFileSync(file, "utf8"));
      return code.includes("ORIGINAL_REGISTRATION_FORM_URL") || code.includes(original);
    });
    expect(users).toEqual([]);
  });

  // "The existing Google Ads tracking arrangements, including wbraid,
  // gbraid and gclid, are preserved." They are handed to every Pipedrive
  // form on the site before any page renders, whichever form it is.
  it("keeps the Google Ads click IDs going to whichever form is embedded", () => {
    const code = stripComments(MAIN);
    expect(code).toContain("captureAdClickIds();");
    expect(code).toContain("exposeAdClickIdsToPipedriveForms();");
    expect(code.indexOf("exposeAdClickIdsToPipedriveForms();")).toBeLessThan(code.indexOf("createRoot("));
  });

  // "The existing registration confirmation page is retained."
  it("keeps the confirmation page where it was, for both pages", () => {
    expect(REGISTRATION_THANK_YOU_PATH).toBe("/contact/thank-you");
    expect(CLAUDIA_PAGE.thankYouPath).toBe(REGISTRATION_THANK_YOU_PATH);
  });

  // "Claudia's WhatsApp number is displayed correctly as +44 7341 905 979".
  it("shows Claudia's WhatsApp number as he wrote it, on her page and on the confirmation page", () => {
    expect(CLAUDIA_PAGE.person.whatsapp).toBe("+44 7341 905 979");
    expect(CLAUDIA_PAGE.person.whatsappDigits).toBe("447341905979");
    expect(FIRST_CONTACT.whatsapp).toBe("+44 7341 905 979");
    expect(FIRST_CONTACT.whatsappDigits).toBe("447341905979");
  });
});

describe("/contact/thank-you", () => {
  it("is a real route, private: noindex, out of the sitemap, not prerendered", () => {
    expect(REGISTRATION_THANK_YOU_PATH).toBe("/contact/thank-you");
    expect(isValidClientRoute(REGISTRATION_THANK_YOU_PATH)).toBe(true);
    expect(APP).toContain('<Route path={"/contact/thank-you"} component={ContactThankYou} />');
    expect(shouldNoindex(REGISTRATION_THANK_YOU_PATH)).toBe(true);
    expect(SEO_MAP[REGISTRATION_THANK_YOU_PATH]?.title).toBeTruthy();
    expect(SITEMAP).not.toContain("/contact/thank-you");
    expect(ALL_PRERENDER_ROUTES).not.toContain("/contact/thank-you");
  });

  it("captures nothing and reports the conversion once on arrival", () => {
    const code = stripComments(THANK_YOU_PAGE);
    expect(code).not.toMatch(/<form|<input|trpc\.|fetch\(/);
    expect(code.match(/reportRegistrationConversionOnce\(\)/g)).toHaveLength(1);
  });

  it("offers Claudia on WhatsApp, the number Tim gave", () => {
    expect(FIRST_CONTACT.whatsapp).toBe("+44 7341 905 979");
    expect(FIRST_CONTACT.whatsapp.replace(/\D/g, "")).toBe(FIRST_CONTACT.whatsappDigits);
    expect(REGISTRATION_THANK_YOU.body).not.toMatch(/within \d+|24 hours|guarantee/i);
  });
});

describe("the conversion", () => {
  function browser(opts: { type?: string; store?: Map<string, string> | null; gtag?: ReturnType<typeof vi.fn> }) {
    const store = opts.store === undefined ? new Map<string, string>() : opts.store;
    const sessionStorage = store
      ? { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => { store.set(k, v); } }
      : { getItem: () => { throw new Error("blocked"); }, setItem: () => { throw new Error("blocked"); } };
    const dataLayer: unknown[][] = [];
    const win: Record<string, unknown> = { sessionStorage, dataLayer };
    if (opts.gtag) win.gtag = opts.gtag;
    vi.stubGlobal("window", win);
    vi.stubGlobal("performance", { getEntriesByType: () => [{ type: opts.type ?? "navigate" }] });
    return { dataLayer, store };
  }

  it("reports the site's established Submit lead form conversion once for a fresh arrival", async () => {
    const gtag = vi.fn();
    browser({ gtag });
    expect(reportRegistrationConversionOnce()).toBe("reported");
    await Promise.resolve();
    expect(gtag).toHaveBeenCalledWith("event", "conversion", { send_to: "AW-946725823/hviLCPiHkOMcEL_Ht8MD" });
  });

  it("does not report again in the same session, or for a reload or a back/forward return", () => {
    const gtag = vi.fn();
    const { store } = browser({ gtag });
    expect(reportRegistrationConversionOnce()).toBe("reported");
    browser({ gtag, store });
    expect(reportRegistrationConversionOnce()).toBe("already-reported");
    browser({ gtag, type: "reload" });
    expect(reportRegistrationConversionOnce()).toBe("not-an-arrival");
    browser({ gtag, type: "back_forward" });
    expect(reportRegistrationConversionOnce()).toBe("not-an-arrival");
  });

  it("still reports when storage is blocked, and does nothing outside the browser", async () => {
    const { dataLayer } = browser({ store: null });
    expect(reportRegistrationConversionOnce()).toBe("reported");
    await Promise.resolve();
    // Queued as an `arguments` object, the only form gtag.js runs as a
    // command. It was an Array, which gtag.js ignores, until 23 November
    // 2026 (client/src/lib/googleAdsTag.ts, THE BUG).
    expect(dataLayer).toHaveLength(1);
    expect(Object.prototype.toString.call(dataLayer[0])).toBe("[object Arguments]");
    expect(Array.from(dataLayer[0] as ArrayLike<unknown>)).toEqual([
      "event",
      "conversion",
      { send_to: "AW-946725823/hviLCPiHkOMcEL_Ht8MD" },
    ]);
    vi.stubGlobal("window", undefined);
    expect(reportRegistrationConversionOnce()).toBe("unavailable");
  });
});
