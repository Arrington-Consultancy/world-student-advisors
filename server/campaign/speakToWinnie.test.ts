import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "fs";
import {
  BOOKS,
  COPY,
  ELDAH_PHOTO,
  FORM_ANCHOR,
  KENYA_FLAG_SRC,
  PAGE_PATH,
  PORTRAIT,
  SUCCESS_STORIES_PATH,
  THANK_YOU_PATH,
  WINNIE,
  WINNIE_FORM_URL,
  allRenderedCopy,
} from "../../client/src/lib/speakToWinnie";
import { showsLogoOnlyHeader } from "../../client/src/lib/landingPageHeader";
import { REGIONAL_REPRESENTATIVES } from "../../client/src/lib/team";
import { isValidClientRoute } from "../../shared/routes";
import { ALL_PRERENDER_ROUTES } from "../../shared/prerenderRoutes";
import { getSeoForPath, shouldNoindex } from "../../shared/seo";

/**
 * Speak to Winnie, the Kenya page, built on 15 December 2026 to Tim Hunt's
 * mock-up of that day. What these hold: the form is his, exactly; the
 * wording is the mock-up's; her details are the ones he gives; she has her
 * own thank-you page; and the page is published, since Winnie has approved
 * it (Tom Arrington, 15 December 2026), while its thank-you page stays out
 * of search.
 */

const PAGE = readFileSync("client/src/pages/SpeakToWinnie.tsx", "utf8");
const THANK_YOU = readFileSync(
  "client/src/pages/SpeakToWinnieThankYou.tsx",
  "utf8"
);
const APP = readFileSync("client/src/App.tsx", "utf8");
const SITEMAP = readFileSync("client/public/sitemap.xml", "utf8");

const publicFile = (src: string) => existsSync(`client/public${src}`);

describe("Tim Hunt's form", () => {
  it("is embedded once, exactly as supplied, where the hero's link jumps to", () => {
    expect(WINNIE_FORM_URL).toBe(
      "https://webforms.pipedrive.com/f/6OtN80JSAcRBnRkivkvdu7FIW6mncYd24v0snPa51MmX4tsuESnPKcPq6zTNb8s9Gz"
    );
    expect(PAGE.match(/<PipedriveFormEmbed/g)).toHaveLength(1);
    expect(PAGE).toContain("embedUrl={WINNIE_FORM_URL}");
    expect(PAGE).toContain("id={FORM_ANCHOR}");
    expect(PAGE).toContain("href={`#${FORM_ANCHOR}`}");
    expect(FORM_ANCHOR).toBe("enquiry");
  });

  it("is not introduced twice, and is never called a preview", () => {
    // His form shows its own "Speak to Winnie" title and introduction, so
    // the page's heading is for screen readers only.
    expect(PAGE).toContain('<h2 className="sr-only">{c.form.heading}</h2>');
    // "Enquiry form preview, no details will be sent" described the mock-up.
    expect(allRenderedCopy()).not.toMatch(/preview|no details will be sent/i);
  });
});

describe("the wording of his mock-up", () => {
  it("opens as he wrote it", () => {
    expect(COPY.hero.eyebrow).toBe("For Kenyan students and families");
    expect(COPY.hero.headline).toBe("Thinking about studying abroad?");
    expect(COPY.hero.headlineAccent).toBe("Speak to Winnie.");
    expect(COPY.hero.lead).toBe(
      "What would you like to do next? Tell Winnie about your plans, your qualifications and your budget. She’ll help you compare your options."
    );
    expect(COPY.hero.support).toBe(
      "Free advice and application support from Winnie and our Nairobi team, backed by WSA’s UK Head Office."
    );
    expect(COPY.hero.whatsappCta).toBe("Message Winnie on WhatsApp");
    expect(COPY.hero.formCta).toBe("Ask Winnie to contact me");
  });

  it("has his five interests, each with the question a family asks", () => {
    expect(COPY.interests.heading).toBe("What are you interested in?");
    expect(COPY.interests.items.map(i => i.title)).toEqual([
      "Undergraduate and top up degrees",
      "UK boarding schools",
      "Taught master’s degrees",
      "PhD opportunities",
      "UK summer schools and sports camps",
    ]);
    for (const item of COPY.interests.items) {
      expect(item.question, item.title).toMatch(/\?$/);
    }
    expect(COPY.interests.items[0].question).toBe(
      "Will my KCSE results get me in?"
    );
  });

  it("has his four questions before applying, and says plainly that a visa cannot be promised", () => {
    expect(COPY.questions.heading).toBe("Before you apply");
    expect(COPY.questions.items.map(i => i.title)).toEqual([
      "What if my grades fall short?",
      "What will our family need to budget for?",
      "How can I prepare for a visa application?",
      "Where can I study?",
    ]);
    expect(COPY.questions.items[2].body).toContain(
      "WSA cannot guarantee a visa."
    );
  });

  it("has his five steps, in order", () => {
    expect(COPY.timeline.heading).toBe("When should I start?");
    expect(COPY.timeline.steps.map(s => s.title)).toEqual([
      "Plan",
      "Apply",
      "Offer",
      "Visa",
      "Departure",
    ]);
  });

  it("introduces Winnie and Eldah as he does, and closes as he does", () => {
    expect(COPY.meet.eyebrow).toBe("Meet your first contact in Kenya");
    expect(COPY.meet.body).toContain(
      "Executive Director of International Renaissance Centre in Kenya"
    );
    expect(COPY.counsellor.body).toBe(
      "When you’re ready to apply, Winnie will introduce you to Eldah, our Team Leader and Senior Student Counsellor in Nairobi. Winnie stays involved throughout your application and beyond."
    );
    expect(COPY.closing.heading).toBe("Prefer to talk first?");
    expect(COPY.closing.note).toBe(
      "WSA advice is free. Tuition and other study costs apply."
    );
  });

  it("has no em dash (server/siteCopy.test.ts checks the rest)", () => {
    expect(allRenderedCopy()).not.toContain("—");
  });
});

describe("her details and the pictures", () => {
  it("are the ones Tim gives", () => {
    expect(WINNIE.name).toBe("Winnie Kamuya");
    expect(WINNIE.role).toBe("Director of Kenya, World Student Advisors");
    expect(WINNIE.phone).toBe("+254 723 507 357");
    expect(WINNIE.phoneHref).toBe(`tel:${WINNIE.phone.replace(/ /g, "")}`);
    expect(WINNIE.whatsappHref).toBe(
      `https://wa.me/${WINNIE.phone.replace(/\D/g, "")}`
    );
    // Not the .com address his mock-up printed: his emails to her of 15
    // December 2026 use .co.uk and say her leads are sent there.
    expect(WINNIE.email).toBe("winnie@worldstudentadvisors.co.uk");
  });

  it("carries the same title in the site's team records (Tim Hunt, 15 December 2026)", () => {
    const record = REGIONAL_REPRESENTATIVES.find(p => p.name === WINNIE.name);
    expect(record?.role).toBe("Director of Kenya");
    expect(WINNIE.role.startsWith(record!.role)).toBe(true);
  });

  it("are on the site: her portrait, the book covers, Eldah's portrait and the Kenyan flag", () => {
    for (const image of [PORTRAIT, BOOKS, ELDAH_PHOTO]) {
      expect(publicFile(image.src), image.src).toBe(true);
      expect(image.alt.length, image.src).toBeGreaterThan(10);
    }
    expect(KENYA_FLAG_SRC).toBe("/flags/ke.svg");
    expect(publicFile(KENYA_FLAG_SRC)).toBe(true);
    expect(PAGE).toContain("src={PORTRAIT.src}");
    expect(PAGE).toContain("src={BOOKS.src}");
    expect(PAGE).toContain("src={ELDAH_PHOTO.src}");
    expect(PAGE).toContain("src={KENYA_FLAG_SRC}");
    // Tim Hunt, 15 December 2026: "can you add a Kenya flag". It was on the
    // page but too small to notice, so it is the size Juliet's page uses.
    const flag = PAGE.slice(PAGE.indexOf("src={KENYA_FLAG_SRC}")).slice(0, 220);
    expect(flag).toContain("width={40}");
    expect(flag).toContain("height={30}");
  });

  it("gives no contact details for Eldah: Winnie is the contact until the student goes ahead", () => {
    const code = PAGE.replace(/\/\*[\s\S]*?\*\//g, " ");
    expect(code).not.toMatch(/eldah@|KenyaOffice@/i);
    expect(isValidClientRoute(SUCCESS_STORIES_PATH)).toBe(true);
    expect(PAGE).toContain("href={SUCCESS_STORIES_PATH}");
  });
});

describe("how the two lists behave", () => {
  it("shows every answer on a laptop and opens one at a time on a phone, without needing script to be readable", () => {
    // Visibility is CSS, so the answers are in the page before script runs.
    expect(PAGE).toContain('isOpen ? "" : "hidden lg:block"');
    expect(PAGE).toContain("aria-expanded={isOpen}");
    expect(PAGE).toContain("aria-controls={panelId}");
    // His phone version opens the first interest and none of the questions.
    expect(PAGE).toContain("<TopicList items={c.interests.items} openFirst />");
    expect(PAGE).toContain("<TopicList items={c.questions.items} />");
  });
});

describe("a published page with its own thank-you page", () => {
  it("routes both with the logo-only header", () => {
    for (const path of [PAGE_PATH, THANK_YOU_PATH]) {
      expect(isValidClientRoute(path), path).toBe(true);
      expect(APP, path).toContain(`<Route path={"${path}"}`);
      expect(showsLogoOnlyHeader(path), path).toBe(true);
      expect(getSeoForPath(path).title, path).toContain("Winnie");
    }
  });

  it("is open to search, in the sitemap and prerendered, now that Winnie has approved it", () => {
    expect(shouldNoindex(PAGE_PATH)).toBe(false);
    expect(ALL_PRERENDER_ROUTES).toContain(PAGE_PATH);
    expect(SITEMAP).toContain(
      `<loc>https://www.worldstudentadvisors.com${PAGE_PATH}</loc>`
    );
  });

  it("keeps the thank-you page out of search, the sitemap and the prerender list", () => {
    expect(shouldNoindex(THANK_YOU_PATH)).toBe(true);
    expect(ALL_PRERENDER_ROUTES).not.toContain(THANK_YOU_PATH);
    expect(SITEMAP).not.toContain(THANK_YOU_PATH);
  });

  it("thanks the student, names Winnie and nobody else, and captures nothing", () => {
    expect(COPY.thankYou.headline).toBe(
      "Thank you. Your details are with Winnie."
    );
    const code = THANK_YOU.replace(/\/\*[\s\S]*?\*\//g, " ");
    expect(code).not.toMatch(/<form|<input|trpc\.|fetch\(/);
    expect(code).not.toMatch(/eldah|pedro|lamango/i);
    expect(code).toContain("href={PAGE_PATH}");
    expect(code).toContain("href={WINNIE.whatsappHref}");
  });
});
