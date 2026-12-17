import { describe, expect, it } from "vitest";
import { existsSync, readFileSync, statSync } from "fs";
import {
  ANGOLA_FLAG_SRC,
  COPY,
  ELDAH,
  ONLINE_ID,
  ONLINE_PICTURE,
  PAGE_PATH,
  PEDRO,
  PEDRO_FORM_URL,
  PODCAST,
  STORIES_PATHS,
  STUDY_PICTURES,
  THANK_YOU_PATH,
  WHATSAPP_LABEL,
  allRenderedCopy,
} from "../../client/src/lib/speakToPedro";
import {
  LOGO_ONLY_HEADER_PAGES,
  showsLogoOnlyHeader,
} from "../../client/src/lib/landingPageHeader";
import { LIBRARY_RESOURCES } from "../../shared/studentSupportLibrary";
import { SUCCESS_STORY_PATHS } from "../../shared/successStories";
import { isValidClientRoute } from "../../shared/routes";
import { ALL_PRERENDER_ROUTES } from "../../shared/prerenderRoutes";
import { getSeoForPath, shouldNoindex } from "../../shared/seo";
import { getYouTubeVideoId } from "../../client/src/lib/youtube";

/**
 * Speak to Pedro / Fale com o Pedro: Tim Hunt's bilingual page of
 * 22 November 2026 ("Pedro landing pages"). What this guards: his words in
 * both languages, side by side with each column marked with its language;
 * Pedro's own Pipedrive form exactly as supplied; Eldah Therone as the
 * counsellor he introduces; WSA 039 from the library; the Angola stories;
 * the contact details the site already publishes for Pedro; and a real,
 * indexable page with the logo-only header.
 *
 * Revised to his design of 16 December 2026 ("Pedro revised Landing Page"):
 * the funding notice, the six course cards with his pictures, online study,
 * the new lead-in to the form and the WhatsApp link are guarded at the end.
 */

const PAGE = readFileSync("client/src/pages/SpeakToPedro.tsx", "utf8");
const TEAM = readFileSync("client/src/lib/team.ts", "utf8");
const CONTACT = readFileSync("client/src/pages/Contact.tsx", "utf8");
const publicFile = (src: string) => existsSync(`client/public${src}`);

describe("Tim Hunt's mock-up, in English and Portuguese", () => {
  it("names Pedro and his role in both languages", () => {
    expect(COPY.en.hero.headline).toBe("Speak to Pedro");
    expect(COPY.pt.hero.headline).toBe("Fale com o Pedro");
    expect(COPY.en.hero.role).toBe(
      "Director for Portuguese-speaking Countries"
    );
    expect(COPY.pt.hero.role).toBe("Director para os Países Lusófonos");
    expect(COPY.en.hero.intro[0]).toBe(
      "I’m Pedro Bezerra. I was born in Angola, am a British citizen and live in the UK. I speak English and Portuguese fluently."
    );
    expect(COPY.pt.hero.intro[1]).toContain("Universidade de Coventry");
  });

  it("has the same sections in both languages", () => {
    expect(COPY.en.help.items).toHaveLength(3);
    expect(COPY.pt.help.items).toHaveLength(3);
    expect(COPY.en.destinations.list).toHaveLength(
      COPY.pt.destinations.list.length
    );
    expect(COPY.en.destinations.list).toEqual([
      "UK",
      "USA",
      "Canada",
      "Australia",
      "Germany",
      "Cyprus",
      "Hungary",
      "Ireland",
      "Europe",
    ]);
  });

  it("marks each column with its language, so a screen reader reads it properly", () => {
    expect(COPY.en.htmlLang).toBe("en-GB");
    expect(COPY.pt.htmlLang).toBe("pt-AO");
    expect(PAGE).toContain("lang={COPY[l].htmlLang}");
    expect(PAGE).toContain("lang={COPY.en.htmlLang}");
    expect(PAGE).toContain("lang={COPY.pt.htmlLang}");
  });

  it("keeps both languages in the page and lets the phone switch choose one", () => {
    expect(PAGE).toContain("aria-pressed={lang === l}");
    expect(PAGE).toContain('"hidden lg:block"');
    expect(COPY.en.switchLabel).toBe("English");
    expect(COPY.pt.switchLabel).toBe("Português");
  });

  it("carries the corrected Portuguese in the Eldah box, for Pedro to check", () => {
    expect(COPY.pt.eldah.body).toBe(
      "Quando estiver pronto para se candidatar, o Pedro vai apresentá-lo à Eldah. Ela vai ajudá-lo a preparar os documentos e a apresentar a candidatura à universidade."
    );
    expect(allRenderedCopy()).not.toContain("apresentá-la-á");
  });
});

describe("what the page links to", () => {
  it("embeds Pedro's own bilingual Pipedrive form, once, exactly as supplied", () => {
    expect(PEDRO_FORM_URL).toBe(
      "https://webforms.pipedrive.com/f/ccRoBZeUNXEdCX5jkah4pkwpWOJPWPKi15KSGg9ztZODgnu2uyiKRVutGmpOXy8zmj"
    );
    expect(PAGE.match(/<PipedriveFormEmbed /g)).toHaveLength(1);
    expect(PAGE).toContain("embedUrl={PEDRO_FORM_URL}");
    expect(PAGE).not.toContain("<form");
  });

  it("plays WSA 039 from the Student Support Library", () => {
    const wsa039 = LIBRARY_RESOURCES.find(r => r.code === "WSA 039")!;
    expect(getYouTubeVideoId(wsa039.youtubeUrl)).toBe(PODCAST.youtubeId);
    expect(PODCAST.libraryPath).toBe(`/student-support-library/${wsa039.slug}`);
    expect(COPY.en.podcast.title).toContain(wsa039.title);
  });

  it("links to the Angola stories, which are published, and to all stories", () => {
    expect(SUCCESS_STORY_PATHS).toContain(STORIES_PATHS.angola);
    expect(isValidClientRoute(STORIES_PATHS.all)).toBe(true);
  });

  it("introduces Eldah Therone, with her Our Team photograph", () => {
    expect(COPY.en.eldah.heading).toBe("Meet Eldah Therone");
    expect(publicFile(ELDAH.photo)).toBe(true);
  });

  it("uses Pedro's photograph from Tim, and the contact details the site already publishes for him", () => {
    expect(publicFile(PEDRO.photo)).toBe(true);
    expect(CONTACT).toContain(`phone: "${PEDRO.phone}"`);
    expect(CONTACT).toContain(`email: "${PEDRO.email}"`);
    expect(TEAM).toContain('name: "Pedro Bezerra"');
    expect(PEDRO.phoneHref).toBe(`tel:${PEDRO.phone.replace(/ /g, "")}`);
  });

  // Tim Hunt, 24 November 2026: "add an Angolan flag".
  it("shows the Angolan flag beside the Angola line in each language column", () => {
    expect(ANGOLA_FLAG_SRC).toBe("/flags/ao.svg");
    expect(publicFile(ANGOLA_FLAG_SRC)).toBe(true);
    expect(PAGE).toContain("src={ANGOLA_FLAG_SRC}");
    // Inside heroText, which is rendered once per language.
    const hero = PAGE.slice(PAGE.indexOf("const heroText"), PAGE.indexOf("return (", PAGE.indexOf("const heroText") + 200));
    expect(hero).toContain("src={ANGOLA_FLAG_SRC}");
    expect(hero).toContain("{c.hero.eyebrow}");
    // An image, not an emoji: a flag emoji does not show on Windows.
    expect(PAGE).not.toMatch(/\u{1F1E6}\u{1F1F4}/u);
  });

  // Tim Hunt, 1 December 2026: his WSA address works, so the personal one
  // comes off the site, on his page and for the Angola office.
  it("gives his WSA address and no personal one, on his page, his thank-you page, the Contact page and the team list", () => {
    expect(PEDRO.email).toBe("pedro@worldstudentadvisors.com");
    for (const src of [CONTACT, TEAM, PAGE]) {
      expect(src).not.toMatch(/hotmail/i);
    }
    expect(TEAM).toContain(`email: "${PEDRO.email}"`);
    for (const file of ["client/src/pages/SpeakToPedro.tsx", "client/src/pages/SpeakToPedroThankYou.tsx"]) {
      const src = readFileSync(file, "utf8");
      expect(src, file).toContain("[PEDRO.email].map");
      expect(src, file).toContain("href={`mailto:${address}`}");
    }
  });
});

/**
 * Tim Hunt to Pedro, copied to Tom Arrington, 16 December 2026, "Pedro
 * revised Landing Page": "Here is a visual for your LP." Every line below is
 * his, in both languages. Tom Arrington asked for it to be built on
 * 17 December 2026.
 */
describe("Tim Hunt's revised design of 16 December 2026", () => {
  it("says who the page is for, under the introduction", () => {
    expect(COPY.en.thinking.heading).toBe(
      "Thinking about studying abroad or online?"
    );
    expect(COPY.pt.thinking.heading).toBe(
      "Está a pensar estudar no estrangeiro ou online?"
    );
    expect(COPY.en.thinking.body).toContain(
      "match your qualifications, ambitions and budget"
    );
    expect(COPY.pt.thinking.body).toContain(
      "adequadas às suas qualificações, ambições e orçamento"
    );
  });

  it("says plainly what is free, what the family pays for, and that there are no full scholarships", () => {
    expect(COPY.en.funding).toEqual({
      heading: "Important information about funding",
      free: "Our advice and application support are free.",
      responsibility:
        "Students and their families are responsible for tuition fees and living expenses.",
      noFullScholarships: "WSA does not offer full scholarships.",
      online: {
        before:
          "If studying abroad is beyond your current budget, ask me about ",
        link: "online study",
        after: ".",
      },
    });
    expect(COPY.pt.funding.heading).toBe(
      "Informação importante sobre o financiamento dos estudos"
    );
    expect(COPY.pt.funding.free).toBe(
      "O nosso aconselhamento e apoio às candidaturas são gratuitos."
    );
    expect(COPY.pt.funding.responsibility).toBe(
      "Os estudantes e as suas famílias são responsáveis pelo pagamento das propinas e das despesas de subsistência."
    );
    expect(COPY.pt.funding.noFullScholarships).toBe(
      "A WSA não oferece bolsas de estudo integrais."
    );
    expect(Object.values(COPY.pt.funding.online).join("")).toBe(
      "Se estudar no estrangeiro estiver fora do seu orçamento actual, fale comigo sobre a formação online."
    );
    // In the brand red, as in the design, and marked as important.
    expect(PAGE).toMatch(
      /<strong className="[^"]*text-wsa-red[^"]*">\s*\{c\.funding\.noFullScholarships\}/
    );
  });

  it("points the funding notice at online study, and every button at the form", () => {
    expect(ONLINE_ID).toBe("online");
    expect(PAGE).toContain("id={ONLINE_ID}");
    expect(PAGE).toContain("href={`#${ONLINE_ID}`}");
    expect(PAGE).toContain('const FORM_ID = "register"');
    expect(PAGE).toContain("id={FORM_ID}");
    expect(COPY.en.registerCta).toBe("Register your interest");
    expect(COPY.pt.registerCta).toBe("Registe o seu interesse");
    expect(PAGE).toContain("{c.registerCta}");
  });

  it("offers six kinds of course in both languages, each with one of Tim's pictures", () => {
    expect(COPY.en.study.heading).toBe("What would you like to study?");
    expect(COPY.pt.study.heading).toBe("O que gostaria de estudar?");
    expect(COPY.en.study.cards.map(c => c.title)).toEqual([
      "English Language Courses",
      "Master’s and Pre-Master’s Programmes",
      "UK Summer Schools and Sports Camps",
      "Foundation and Undergraduate Programmes",
      "Medical Foundation Programmes",
      "UK Boarding Schools with Football",
    ]);
    expect(COPY.pt.study.cards.map(c => c.title)).toEqual([
      "Cursos de Inglês no Estrangeiro",
      "Mestrados e Programas de Preparação para Mestrados",
      "Escolas de Verão e Campos Desportivos no Reino Unido",
      "Cursos Preparatórios Universitários e Licenciaturas",
      "Programas de Preparação para Medicina",
      "Internatos no Reino Unido com Futebol",
    ]);
    expect(STUDY_PICTURES).toHaveLength(6);
    expect(new Set(STUDY_PICTURES).size).toBe(6);
    // Both languages sit inside each card, each marked with its language.
    expect(PAGE).toContain("STUDY_PICTURES.map((src, i) =>");
    expect(PAGE).toContain("COPY[l].study.cards[i]");
  });

  it("does not promise a place in medicine", () => {
    expect(COPY.en.study.cards[4].body).toContain(
      "Progression to medicine is subject to meeting the relevant admission requirements."
    );
    expect(COPY.pt.study.cards[4].body).toContain(
      "O ingresso em Medicina está sujeito ao cumprimento dos respectivos requisitos de admissão."
    );
  });

  it("has Study Online from Angola, with its picture and a button to the form", () => {
    expect(COPY.en.online.heading).toBe("Study Online from Angola");
    expect(COPY.pt.online.heading).toBe("Estude Online a partir de Angola");
    expect(COPY.en.online.lead).toBe(
      "An international education without leaving home."
    );
    expect(COPY.pt.online.lead).toBe(
      "Uma educação internacional sem sair de casa."
    );
    expect(COPY.en.online.paragraphs).toHaveLength(3);
    expect(COPY.pt.online.paragraphs).toHaveLength(3);
    expect(COPY.en.online.cta).toBe("Explore Online Study");
    expect(COPY.pt.online.cta).toBe("Explore as Opções de Formação Online");
    expect(PAGE).toContain("src={ONLINE_PICTURE}");
  });

  it("ships all seven pictures, at a size a phone in Angola can load", () => {
    for (const src of [...STUDY_PICTURES, ONLINE_PICTURE]) {
      expect(src).toMatch(/^\/images\/pedro\/[a-z-]+\.jpg$/);
      expect(publicFile(src), src).toBe(true);
      expect(statSync(`client/public${src}`).size, src).toBeLessThan(200_000);
    }
  });

  // Each picture links to the form, as in the design. The heading or button
  // beside it is the same link with words on it, so the picture's own link
  // is hidden from a screen reader and skipped by the Tab key.
  it("keeps the picture links out of the way of a screen reader", () => {
    const pictureLink = PAGE.slice(
      PAGE.indexOf("function PictureLink"),
      PAGE.indexOf("export default function")
    );
    expect(pictureLink).toContain("aria-hidden");
    expect(pictureLink).toContain("tabIndex={-1}");
    expect(pictureLink).toContain('alt=""');
    expect(PAGE.match(/<PictureLink\s/g)).toHaveLength(2);
  });

  it("leads into the form with his new words, above the one real Pipedrive form", () => {
    expect(COPY.en.form.heading).toBe("Ready to discuss your study plans?");
    expect(COPY.pt.form.heading).toBe(
      "Está pronto para conversar sobre os seus planos de estudo?"
    );
    expect(COPY.en.form.intro).toEqual([
      "Tell me a little about your educational background, what you would like to study, your preferred destination and how you intend to finance your education.",
      "This will help me recommend realistic opportunities that suit your circumstances and budget.",
    ]);
    expect(COPY.pt.form.intro).toEqual([
      "Fale-me um pouco sobre a sua formação académica, o que gostaria de estudar, o seu destino preferido e como pretende financiar os seus estudos.",
      "Estas informações vão ajudar-me a recomendar oportunidades realistas e adequadas às suas circunstâncias e ao seu orçamento.",
    ]);
    // The design's form is a preview. None of its preview wording is here.
    expect(allRenderedCopy()).not.toMatch(
      /preview only|no details will be sent|nenhum dado será enviado/i
    );
  });

  it("adds WhatsApp between the number and the email, on the same number", () => {
    expect(WHATSAPP_LABEL).toBe("WhatsApp");
    expect(PEDRO.whatsappHref).toBe(
      `https://wa.me/${PEDRO.phone.replace(/\D/g, "")}`
    );
    expect(TEAM).toMatch(
      /name: "Pedro Bezerra",[\s\S]{0,200}whatsapp: "\+44 7512 055433"/
    );
    const contact = PAGE.slice(PAGE.indexOf("href={PEDRO.phoneHref}"));
    expect(contact.indexOf("href={PEDRO.whatsappHref}")).toBeGreaterThan(0);
    expect(contact.indexOf("href={PEDRO.whatsappHref}")).toBeLessThan(
      contact.indexOf("[PEDRO.email].map")
    );
  });

  it("has moved the free line into the funding notice, in his new wording", () => {
    const copy = allRenderedCopy();
    expect(copy).not.toContain(
      "Our advice and university application support are free."
    );
    expect(copy).not.toContain("Prefer Pedro to contact you?");
    expect(
      copy.match(/Our advice and application support are free\./g)
    ).toHaveLength(1);
  });

  // The design is a single file that cannot play anything, so its podcast
  // box links to the library and spells "Director Geral" without the hyphen.
  it("still plays the podcast in place and keeps Director-Geral", () => {
    expect(COPY.en.podcast.cta).toBe("Listen in English");
    expect(COPY.pt.podcast.cta).toBe("Ouvir em inglês");
    expect(COPY.pt.podcast.body).toContain("Director-Geral");
    expect(PAGE).toContain("onClick={() => setPlaying(true)}");
  });

  it("follows his order: courses, online study, help, destinations, stories, podcast, Eldah, form", () => {
    const order = [
      "{c.study.heading}",
      "id={ONLINE_ID}",
      "{c.help.heading}",
      "{c.destinations.heading}",
      "{c.stories.heading}",
      "{c.podcast.heading}",
      "{COPY[l].eldah.heading}",
      "{c.form.heading}",
      "{c.contactLabel}",
    ].map(marker => PAGE.indexOf(marker));
    expect(order.every(i => i > 0)).toBe(true);
    expect(order).toEqual([...order].sort((a, b) => a - b));
  });
});

describe("a real page", () => {
  it("is routed, indexable, prerendered and in the sitemap, with a bilingual title", () => {
    expect(isValidClientRoute(PAGE_PATH)).toBe(true);
    expect(shouldNoindex(PAGE_PATH)).toBe(false);
    expect(ALL_PRERENDER_ROUTES).toContain(PAGE_PATH);
    expect(readFileSync("client/public/sitemap.xml", "utf8")).toContain(
      `<loc>https://www.worldstudentadvisors.com${PAGE_PATH}</loc>`
    );
    expect(getSeoForPath(PAGE_PATH).title).toContain("Fale com o Pedro");
  });

  it("shows the logo-only header, as the mock-up does", () => {
    expect(LOGO_ONLY_HEADER_PAGES).toContain(PAGE_PATH);
  });
});

/**
 * Tim Hunt, 23 November 2026: he tested Pedro's form and landed on Eldah's
 * thank-you page. The redirect is set on the form in Pipedrive, and Pedro
 * had no page of his own for it to point at.
 */
describe("Pedro's own thank-you page", () => {
  const THANK_YOU = readFileSync(
    "client/src/pages/SpeakToPedroThankYou.tsx",
    "utf8"
  );
  const APP = readFileSync("client/src/App.tsx", "utf8");

  it("is a real route under Pedro's page, private like the other thank-you pages", () => {
    expect(THANK_YOU_PATH).toBe("/speak-to-pedro/thank-you");
    expect(isValidClientRoute(THANK_YOU_PATH)).toBe(true);
    expect(APP).toContain(
      '<Route path={"/speak-to-pedro/thank-you"} component={SpeakToPedroThankYou} />'
    );
    expect(shouldNoindex(THANK_YOU_PATH)).toBe(true);
    expect(ALL_PRERENDER_ROUTES).not.toContain(THANK_YOU_PATH);
    expect(readFileSync("client/public/sitemap.xml", "utf8")).not.toContain(
      THANK_YOU_PATH
    );
    expect(showsLogoOnlyHeader(THANK_YOU_PATH)).toBe(true);
    expect(getSeoForPath(THANK_YOU_PATH).title).toContain("Pedro");
  });

  it("thanks the family in both languages and names Pedro, never Eldah", () => {
    expect(COPY.en.thankYou.headline).toBe(
      "Thank you. Your details are with Pedro."
    );
    expect(COPY.pt.thankYou.headline).toBe(
      "Obrigado. Os seus dados estão com o Pedro."
    );
    for (const l of ["en", "pt"] as const) {
      const text = Object.values(COPY[l].thankYou).join(" ");
      expect(text).toContain("Pedro");
      expect(text).not.toContain("Eldah");
      expect(text).not.toMatch(/within \d+|24 hours|guarantee|garant/i);
    }
    expect(THANK_YOU).toContain('(["en", "pt"] as const).map');
    expect(THANK_YOU).toContain("lang={c.htmlLang}");
  });

  it("captures nothing, and leads back to Pedro's page, the Angola stories and his own contact details", () => {
    const code = THANK_YOU.replace(/\/\*[\s\S]*?\*\//g, " ");
    expect(code).not.toMatch(/<form|<input|trpc\.|fetch\(/);
    expect(code).toContain("href={PAGE_PATH}");
    expect(code).toContain("href={STORIES_PATHS.angola}");
    expect(code).toContain("href={PEDRO.phoneHref}");
    expect(code).toContain("[PEDRO.email].map");
    expect(code).not.toMatch(/eldah/i);
  });
});
