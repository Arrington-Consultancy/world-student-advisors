import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import {
  CAMPAIGN_DESTINATIONS,
  CAMPAIGN_PROGRAMMES,
  DESIRED_LEVEL_VALUES,
  DESTINATION_VALUES,
  PIPEDRIVE_CAMPAIGN_OPTION_IDS,
  PIPEDRIVE_OPTION_GAPS,
  isDesiredLevelValue,
  isDestinationValue,
} from "../../shared/studentEnquiryOptions";
import { CANONICAL_PATHS, NOINDEX_PATHS, SEO_MAP, shouldNoindex } from "../../shared/seo";
import { isValidClientRoute } from "../../shared/routes";
import { PRERENDER_ROUTES } from "../../shared/prerenderRoutes";
import { COUNSELLORS, OTHER_DESTINATIONS_NOTE, toInternationalNigerianNumber } from "../../client/src/lib/nigeriaLanding";
import { existsSync } from "fs";

/** True when a public path like /team/x.jpg is a file that actually ships. */
const publicFile = (p: string) =>
  existsSync(new URL(`../../client/public${p}`, import.meta.url));

/**
 * The Nigeria postgraduate landing page, checked against the two things
 * that would actually do damage: publishing a claim WSA cannot evidence,
 * and letting the page's publication state (index, sitemap, prerender, banner) drift out of step.
 *
 * The page's content lives in a React-free module, but the component is
 * read as source here, because "this sentence is not on the page" is the
 * assertion that matters and only the source can prove it.
 */

const read = (p: string) => readFileSync(new URL(p, import.meta.url), "utf8");

/**
 * Comments explain why a claim is absent, and naturally quote the claim.
 * Asserting against raw source therefore fails on the explanation rather
 * than on the page. These strip comments so the assertions run against
 * what actually ships to a reader.
 */
const withoutComments = (src: string) =>
  src.replace(/\/\*[\s\S]*?\*\//g, " ").replace(/^\s*\/\/.*$/gm, " ");

const pageSrc = read("../../client/src/pages/NigeriaPostgraduate.tsx");
const contentSrc = read("../../client/src/lib/nigeriaLanding.ts");
const page = withoutComments(pageSrc);
/**
 * Page copy only. EVIDENCE_NEEDED names the claims WSA cannot make, and a
 * benefit's `source` cites the instruction it came from ("prefer X to Y"),
 * so both quote wording that must not appear to a reader. Neither is
 * rendered; both are cut before the claim assertions run.
 */
const content = withoutComments(contentSrc)
  .slice(0, withoutComments(contentSrc).indexOf("EVIDENCE_NEEDED"))
  .replace(/source: "[^"]*"/g, "");
const options = read("../../shared/studentEnquiryOptions.ts");
const pipedrive = read("../../server/pipedrive.ts");
const contact = read("../../client/src/pages/Contact.tsx");
const sitemap = read("../../client/public/sitemap.xml");
const prerender = read("../../shared/prerenderRoutes.ts");

describe("nothing on the page claims what WSA cannot evidence", () => {
  it("never says the British Council recognises, accredits or endorses WSA", () => {
    for (const claim of [
      /British Council[- ]recognised/i,
      /British Council[- ]accredited/i,
      /accredited by the British Council/i,
      /endorsed by the British Council/i,
    ]) {
      expect(page).not.toMatch(claim);
      expect(content).not.toMatch(claim);
    }
  });

  it("states the non-endorsement point wherever a credential is shown, and keeps it short", () => {
    expect(content).toMatch(/does not endorse, accredit or validate agents/);
    expect(pageSrc).toContain("credential.disclaimer");
    // Short enough to read on a phone: one sentence and a clause, not an essay.
    const disclaimer = content.match(/BRITISH_COUNCIL_DISCLAIMER =\s*\n?\s*"([^"]+)"/)![1];
    expect(disclaimer.length).toBeLessThan(200);
    // Still says the two things that matter.
    expect(disclaimer).toMatch(/not endorse/);
    expect(disclaimer).toMatch(/individual/);
  });

  it("keeps the credential to what it is and when it expires", () => {
    expect(pageSrc).toContain("credential.label");
    expect(pageSrc).toContain("credential.validUntil");
  });

  it("carries no unfinished-looking placeholder on a public page", () => {
    // Case-sensitive and with the colon: a lowercase "placeholder" is the
    // ordinary HTML input attribute and is fine.
    expect(page).not.toContain("PLACEHOLDER:");
    expect(page).not.toMatch(/border-dashed border-amber/);
    expect(page).not.toMatch(/not yet published here/);
  });

  it("does not say the counsellors are all based in Nigeria, because one is not", () => {
    // The page once said "Real people, based in Nigeria" beside Eldah
    // Therone's card, which was simply untrue. The standfirst that replaced
    // it was itself replaced by Tim on 16 September; the claim stays gone.
    expect(page).not.toMatch(/based in Nigeria/);
  });

  /**
   * Tim Hunt set both of these word for word in the landing page review of
   * 14 September 2026. They are the paid campaign's promise, so they are
   * asserted exactly rather than left to drift under later copy edits.
   */
  it("carries the headline and standfirst as they were given, narrowed to taught Master's", () => {
    // Tim Hunt, 2 October 2026: "don't promote research postgraduate MRes,
    // MPhil and PhD. Concentrate on taught masters." Approved by Tom
    // Arrington the same day. PhD leaves the headline, the research
    // programmes leave the standfirst, the rest of his wording stands.
    expect(page).toContain("Study for Your Master&rsquo;s Abroad");
    expect(page).not.toContain("or PhD Abroad");
    expect(page).toContain(
      "Taught Master&rsquo;s opportunities for Nigerian graduates, with your own WSA Student",
    );
    expect(page).not.toMatch(/MRes, MPhil and PhD opportunities/);
    expect(page).toContain("Counsellor from course selection through to visa preparation.");
    // The headline it replaced is gone, not merely demoted.
    expect(page).not.toContain("Postgraduate study abroad, planned with one person who knows your case");
  });

  it("does not claim the UK is where most applicants go or where WSA knows best", () => {
    expect(options).not.toMatch(/where most WSA postgraduate applicants go/i);
    expect(options).not.toMatch(/know the admissions and visa route best/i);
    const uk = CAMPAIGN_DESTINATIONS.find(d => d.value === "uk")!;
    // Tim's wording of 16 September 2026, which supersedes "Our main
    // destination for this campaign." It still claims no more than a
    // network of partners, so the two assertions above continue to hold.
    expect(uk.note).toBe(
      "Our main destination, supported by WSA\u2019s strong network of UK universities and education partners.",
    );
  });

  it("credits the individual, and only where WSA holds the certificate", () => {
    // Counted on the data, not the interface declaration above it. Every
    // credential shown is one WSA holds, and no profile invents one.
    const data = content.slice(content.indexOf("export const COUNSELLORS"));
    const shown = (data.match(/credential: \{/g) ?? []).length;
    const withheld = (data.match(/credential: null/g) ?? []).length;
    const profiles = (data.match(/^    name: /gm) ?? []).length;
    expect(shown + withheld).toBe(profiles);
    expect(shown).toBe(1);
  });

  it("carries no testimonial, no founding date and no response-time promise", () => {
    for (const claim of [/Established 2012/i, /within 24 hours/i, /what our students say/i, /testimonial/i]) {
      expect(page).not.toMatch(claim);
    }
  });

  it("claims no success rate and makes no guarantee", () => {
    for (const claim of [/success rate/i, /guarantee/i, /guaranteed/i]) {
      expect(page).not.toMatch(claim);
      expect(content).not.toMatch(claim);
    }
  });

  it("says visa preparation, never full visa support", () => {
    expect(content).toContain("Student Visa preparation support");
    expect(page).not.toMatch(/full visa support/i);
    expect(content).not.toMatch(/full visa support/i);
  });

  it("does not present Europe as a country, and leads with the UK", () => {
    const labels = CAMPAIGN_DESTINATIONS.map(d => d.label);
    expect(labels).not.toContain("Europe");
    expect(labels[0]).toBe("United Kingdom");
    // "Other European destinations" is allowed as a note, a bare "Europe" is not.
    // The undertaking not to lump Europe together survives Tim's rewrite of
    // 16 September 2026: "We do not treat Europe as a single country" became
    // "We consider each country individually", which is the same commitment
    // in his words. It moved from the closing note into the Europe entry.
    expect(CAMPAIGN_DESTINATIONS.find(d => d.value === "europe")!.note)
      .toContain("We consider each country individually");
  });

  it("publishes no phone number until one is verified", () => {
    expect(page).not.toMatch(/\+\d{2,}[\d\s]{6,}/);
  });

  it("keeps the outstanding evidence list honest rather than empty", () => {
    expect(contentSrc).toContain("EVIDENCE_NEEDED");
    expect(contentSrc).toMatch(/Established 2012/);
    expect(contentSrc).toMatch(/within 24 hours/);
    expect(contentSrc).toMatch(/Accredited by the British Council/);
  });
});

describe("a published campaign page is indexable, discoverable and carries no draft marking", () => {
  /**
   * Tom Arrington gave the GO on 12 September 2026. The brief requires the
   * banner and noindex to move together, and a page in the sitemap that a
   * crawler is told not to index (or the reverse) is a contradiction, so
   * all four states are asserted as one.
   */
  it("is indexable", () => {
    expect(NOINDEX_PATHS.has("/nigeria-postgraduate")).toBe(false);
    expect(shouldNoindex("/nigeria-postgraduate")).toBe(false);
  });
  it("is in the sitemap", () => expect(sitemap).toContain("https://www.worldstudentadvisors.com/nigeria-postgraduate</loc>"));
  it("is prerendered", () => expect(PRERENDER_ROUTES).toContain("/nigeria-postgraduate"));
  it("has its own title and description for search results", () => {
    const seo = SEO_MAP["/nigeria-postgraduate"];
    expect(seo?.title).toMatch(/Nigerian/);
    expect(seo?.title).toMatch(/Taught Master's/);
    expect(seo?.description).toMatch(/^Taught Master's abroad for Nigerian graduates/);
    expect(seo?.description).not.toMatch(/MPhil|MRes|PhD/);
  });
  it("shows no draft banner or approval wording", () => {
    expect(page).not.toMatch(/Working draft/i);
    expect(page).not.toMatch(/Not published for paid traffic/i);
    expect(page).not.toMatch(/pending approval/i);
  });
  it("does not claim the Google Ads brief conflicts with this page", () => {
    expect(page).not.toMatch(/brief covers taught Master/i);
    expect(page).not.toMatch(/needs reconciling/i);
  });
});

describe("the page embeds Tim Hunt's Pipedrive Website Registration Form (14 November 2026)", () => {
  // Tim Hunt: "Replace the existing registration form on the Nigeria landing
  // page with the same Pipedrive form, embedded within the page." Until then
  // a short form here handed over to the website's own sign-up on /contact.
  it("does not create a lead itself", () => {
    expect(page).not.toMatch(/createStudentLead|submitStudent|useMutation/);
  });

  // His revised form of 20 December 2026 since 22 December, when his form
  // of 14 November was no longer in Pipedrive and this page showed "The
  // form you are looking for doesn't exist" (client/src/lib/registrationForm.ts).
  it("embeds Tim's registration form once, through Pipedrive's loader", () => {
    expect(page).toContain("embedUrl={REGISTRATION_FORM_URL}");
    expect(page).not.toContain("ORIGINAL_REGISTRATION_FORM_URL");
    expect(page.match(/<RegistrationForm id=/g)).toHaveLength(1);
    expect(page).not.toContain("EnquiryForm");
  });

  it("no longer hands anything over to the website's own form", () => {
    expect(page).not.toContain("/contact?");
    expect(page).not.toContain("params.set(");
  });

  it("points the lower call to action back to the same form rather than loading it twice", () => {
    expect(page).toContain('href="#registration-form"');
  });

  // The website form still serves campaign hand-offs (Sarkin Fulani), so its
  // own option and prefill guarantees still hold.

  it("only ever emits values the signup form accepts", () => {
    for (const p of CAMPAIGN_PROGRAMMES) expect(isDesiredLevelValue(p.value)).toBe(true);
    for (const d of CAMPAIGN_DESTINATIONS) expect(isDestinationValue(d.value)).toBe(true);
  });

  it("the signup form accepts a prefill only from its own option list", () => {
    expect(contact).toContain("isDesiredLevelValue(desiredLevel)");
    expect(contact).toContain("isDestinationValue(preferredDestination)");
  });

  it("prefill only writes into form state and cannot submit or skip the bot check", () => {
    expect(contact).toContain("turnstileToken");
    // The prefill effect, from its explanatory comment to the end of the
    // effect. Sliced by the effect's own closing rather than a fixed length,
    // which stopped fitting when the Sarkin Fulani page added two fields on
    // 8 October 2026.
    const start = contact.indexOf("Plain prefill from a campaign landing page");
    const block = contact.slice(start, contact.indexOf("}, []);", start));
    expect(block).toContain("setFormData");
    expect(block).not.toContain("mutate");
  });
});

describe("the campaign programme scope and five destinations stay separate into the CRM", () => {
  /**
   * Google Ads Brief v2.1 (14 September 2026) approved Taught Master's,
   * MPhil, MRes and PhD. On 2 October 2026 Tim Hunt instructed "don't
   * promote research postgraduate MRes, MPhil and PhD. Concentrate on
   * taught masters", and Tom Arrington approved the same day, moving the
   * brief to v2.2. The campaign form therefore offers Taught Master's and
   * Other only. Other stays last, as Tim asked in September. Asserted in
   * full and in order, so a research programme cannot quietly come back.
   */
  it("the campaign scope is taught Master's, with Other last", () => {
    expect(CAMPAIGN_PROGRAMMES.map(p => p.label)).toEqual(["Taught Master's", "Other"]);
    expect(CAMPAIGN_PROGRAMMES.at(-1)!.label).toBe("Other");
  });

  it("no research programme is offered on the campaign page", () => {
    const values = CAMPAIGN_PROGRAMMES.map(p => p.value);
    for (const research of ["mphil", "mres", "doctorate"]) expect(values).not.toContain(research);
    expect(page).not.toContain('value="mphil"');
    expect(page).not.toContain('value="mres"');
    expect(page).not.toContain('value="doctorate"');
  });

  it("each programme records as its own value, with nothing collapsed", () => {
    const values = CAMPAIGN_PROGRAMMES.map(p => p.value);
    expect(new Set(values).size).toBe(CAMPAIGN_PROGRAMMES.length);
    expect(values).toEqual(["postgraduate", "other"]);
    for (const v of values) expect(isDesiredLevelValue(v)).toBe(true);
  });

  /**
   * "Other" is a real Pipedrive option (46, "Other / Not Sure"), not a
   * value rounded to a neighbouring programme. If it were rounded, an
   * enquiry from someone who does not yet know what they want would be
   * recorded as one who does.
   */
  it("Other is recorded as Other, and reaches the signup form intact", () => {
    expect(PIPEDRIVE_CAMPAIGN_OPTION_IDS.other).toBe(46);
    expect(isDesiredLevelValue("other")).toBe(true);
    expect(contact).toContain('value="other"');
    expect(pipedrive).toMatch(/\bother: 46\b/);
  });

  /**
   * The research programmes left the campaign page on 2 October 2026, but
   * they stay valid values with their own Pipedrive options: the main
   * signup form still offers them, and an existing record or a late
   * submission must still map to MPhil 44, MRes 314 or PhD 45 rather than
   * collapsing into taught Master's.
   */
  it("MPhil, MRes and PhD still reach the signup form and the CRM as their own options", () => {
    for (const v of ["mphil", "mres", "doctorate"] as const) {
      expect(isDesiredLevelValue(v)).toBe(true);
      expect(contact).toContain(`value="${v}"`);
    }
    expect(pipedrive).toMatch(/\bmphil: 44,/);
    expect(pipedrive).toMatch(/\bmres: 314,/);
    expect(pipedrive).toMatch(/\bdoctorate: 45,/);
  });

  /**
   * Widened on Tim Hunt's review of 14 September 2026 ("We have USA and
   * Europe") from UK, Germany and Canada to five. The list is asserted in
   * full and in order, so a destination cannot be added to the page
   * without the Pipedrive option check below being applied to it.
   */
  it("destinations are the five WSA works with, each recorded as itself", () => {
    expect(CAMPAIGN_DESTINATIONS.map(d => d.label)).toEqual([
      "United Kingdom", "United States", "Canada", "Germany", "Other European destinations",
    ]);
    const values = CAMPAIGN_DESTINATIONS.map(d => d.value);
    expect(values).toEqual(["uk", "usa", "canada", "germany", "europe"]);
    expect(new Set(values).size).toBe(5);
    for (const v of values) expect(isDestinationValue(v)).toBe(true);
  });

  it("Germany is never recorded as Europe", () => {
    const germany = CAMPAIGN_DESTINATIONS.find(d => d.label === "Germany")!;
    expect(germany.value).not.toBe("europe");
    expect(germany.value).not.toBe("multiple");
  });

  it("the old collapsing map is gone", () => {
    expect(page).not.toContain("recordedAs");
  });

  it("the signup form really offers every campaign value", () => {
    for (const p of CAMPAIGN_PROGRAMMES) expect(contact).toContain(`value="${p.value}"`);
    for (const d of CAMPAIGN_DESTINATIONS) expect(contact).toContain(`value="${d.value}"`);
  });

  it("every campaign value maps to its own Pipedrive option, in the live code", () => {
    for (const p of CAMPAIGN_PROGRAMMES) {
      const id = (PIPEDRIVE_CAMPAIGN_OPTION_IDS as Record<string, number>)[p.value];
      expect(id, `${p.label} has no Pipedrive option id`).toBeGreaterThan(0);
      expect(pipedrive).toMatch(new RegExp(`\\b${p.value}: ${id},`));
    }
    for (const d of CAMPAIGN_DESTINATIONS) {
      const id = (PIPEDRIVE_CAMPAIGN_OPTION_IDS as Record<string, number>)[d.value];
      expect(id, `${d.label} has no Pipedrive option id`).toBeGreaterThan(0);
      expect(pipedrive).toMatch(new RegExp(`\\b${d.value}: ${id}\\b`));
    }
  });

  it("no two campaign values share a Pipedrive option id", () => {
    const ids = Object.values(PIPEDRIVE_CAMPAIGN_OPTION_IDS);
    expect(new Set(ids).size).toBe(ids.length);
    // Ten values: five programme options (Taught Master's, the three research
    // programmes kept for mapping, and Other) and five destinations. The map
    // deliberately stays wider than CAMPAIGN_PROGRAMMES since 2 October 2026.
    expect(ids).toHaveLength(10);
    for (const p of CAMPAIGN_PROGRAMMES) expect(PIPEDRIVE_CAMPAIGN_OPTION_IDS[p.value]).toBeGreaterThan(0);
  });

  it("Germany is not recorded as Other European Counties", () => {
    const europe = 84;
    expect(PIPEDRIVE_CAMPAIGN_OPTION_IDS.germany).not.toBe(europe);
    expect(PIPEDRIVE_CAMPAIGN_OPTION_IDS.germany).toBe(315);
  });

  it("Other is not recorded as a taught Master's", () => {
    expect(PIPEDRIVE_CAMPAIGN_OPTION_IDS.other).not.toBe(PIPEDRIVE_CAMPAIGN_OPTION_IDS.postgraduate);
    expect(PIPEDRIVE_CAMPAIGN_OPTION_IDS.other).toBe(46);
  });

  it("anything still listed as a Pipedrive gap is genuinely unmapped", () => {
    // Empty today. If a future campaign adds one, it must not be quietly
    // rounded to a neighbouring option instead.
    for (const gap of PIPEDRIVE_OPTION_GAPS) {
      expect(pipedrive).not.toMatch(new RegExp(`\\b${gap.value}: \\d+`));
    }
  });

  it("refuses a value the form does not offer", () => {
    for (const bad of ["masters", "phd", "deutschland", "nigeria", ""]) {
      expect(isDesiredLevelValue(bad)).toBe(false);
      expect(isDestinationValue(bad)).toBe(false);
    }
  });

  it("every canonical value is one the live form really offers", () => {
    for (const v of DESIRED_LEVEL_VALUES) expect(contact).toContain(`value="${v}"`);
    for (const v of DESTINATION_VALUES) expect(contact).toContain(`value="${v}"`);
  });
});

/**
 * Tim Hunt's instruction of 15 September 2026, item 6: "Nigeria Landing
 * Page — Replace Eldah with this, please", with the four people, job titles,
 * WhatsApp numbers and emails given in WSA Team 4 girls.docx.
 *
 * The rule these tests defend has not changed, only what satisfies it: a
 * profile is published on recorded evidence, never on assumption. The
 * evidence is now the Managing Director's own controlled document, so all
 * four appear. What still may not happen is a credential nobody holds, or a
 * number that appears in the data and nowhere in that document.
 */
describe("a profile is published only on the evidence WSA holds", () => {
  const APPROVED = {
    "Eldah Therone": { role: "Team Leader", whatsapp: "+44 7470 689 849", email: "eldah@worldstudentadvisors.com" },
    "Glenice Owino": { role: "Senior Student Counsellor", whatsapp: "+44 7459 720 726", email: "glenice@worldstudentadvisors.com" },
    "Manet Khamayo": { role: "Student Counsellor, Non-UK", whatsapp: "+44 7555 546016", email: "manet@worldstudentadvisors.com" },
    "Claudia Ingado": { role: "Student Recruitment & Relationship Manager", whatsapp: "+44 7341 905 979", email: "claudia@worldstudentadvisors.com" },
  } as const;

  it("publishes exactly the four people Tim named, in his order", () => {
    expect(COUNSELLORS.map(p => p.name)).toEqual(Object.keys(APPROVED));
  });

  it("gives each of them the job title, number and email from his document", () => {
    for (const person of COUNSELLORS) {
      const approved = APPROVED[person.name as keyof typeof APPROVED];
      expect(person.role, person.name).toBe(approved.role);
      expect(person.contact?.whatsapp, person.name).toBe(approved.whatsapp);
      expect(person.contact?.email, person.name).toBe(approved.email);
    }
  });

  it("every WhatsApp link resolves to the number printed beside it", () => {
    for (const person of COUNSELLORS) {
      const digits = person.contact!.whatsapp.replace(/\D/g, "");
      expect(person.contact!.whatsappHref, person.name).toBe(`https://wa.me/${digits}`);
    }
  });

  it("records where each published profile's permission comes from", () => {
    for (const person of COUNSELLORS) {
      expect(person.consentSource, person.name).toBeTruthy();
    }
  });

  it("shows a photograph WSA actually holds for every person on the page", () => {
    for (const person of COUNSELLORS) {
      expect(person.photo, person.name).toMatch(/^\/team\//);
      expect(publicFile(person.photo), `${person.name} photograph`).toBe(true);
    }
  });

  it("credits a British Council certificate only where WSA holds one", () => {
    // Eldah's is in the repository. Nobody else's is, so nobody else's card
    // may carry one.
    const withCredential = COUNSELLORS.filter(p => p.credential).map(p => p.name);
    expect(withCredential).toEqual(["Eldah Therone"]);
    expect(content).toContain("28 April 2027");
    expect(content).toContain("67976");
  });

  it("publishes no telephone number that is not one of the four", () => {
    const allowed = new Set(Object.values(APPROVED).map(a => a.whatsapp.replace(/\s/g, "")));
    const inContent = Array.from(content.matchAll(/\+\d[\d\s]{7,}/g)).map(m => m[0].trim());
    for (const n of inContent) expect(allowed.has(n.replace(/\s/g, "")), n).toBe(true);
    // The component itself still hard-codes no number at all.
    expect(page).not.toMatch(/\+\d{2,}[\d\s]{6,}/);
  });
});

/**
 * The taught Master's page at /uk-masters-nigeria is not the campaign's
 * Final URL and must not become a second one. Brief v2.0 names exactly one
 * destination, /nigeria-postgraduate, in sections 19 and 30.
 *
 * It still had a job to do, though. Until 14 September 2026 it told every
 * research applicant "It is not aimed at MRes, MPhil, PhD or doctorate
 * applicants", which turned away organically the very enquiries the
 * approved scope now wants. It keeps its taught Master's focus and sends
 * those students on instead.
 */
describe("the taught Master's page points research applicants onward without duplicating the campaign page", () => {
  const oldPage = withoutComments(read("../../client/src/pages/UKMastersNigeria.tsx"));

  it("no longer rejects research applicants", () => {
    expect(oldPage).not.toMatch(/not aimed at MRes, MPhil, PhD or doctorate applicants/i);
    expect(oldPage).not.toMatch(/not a research route/i);
  });

  it("names the research routes honestly and links to the campaign page", () => {
    // Since 2 October 2026 the campaign page is taught Master's only, so
    // this page may no longer say WSA "supports ... all four" or send
    // research applicants to it as a research page.
    expect(oldPage).toContain('href="/nigeria-postgraduate"');
    expect(oldPage).toMatch(/MRes, MPhil or PhD/);
    expect(oldPage).not.toMatch(/applying for all four/);
    expect(oldPage).not.toMatch(/Taught Master's, MPhil, MRes and PhD/);
  });

  it("stays a taught Master's page rather than becoming a second campaign page", () => {
    // The enquiry form, the programme picker and the destination picker are
    // what make the campaign page the campaign page. None may appear here.
    expect(oldPage).not.toContain("CAMPAIGN_PROGRAMMES");
    expect(oldPage).not.toContain("CAMPAIGN_DESTINATIONS");
    expect(oldPage).not.toContain("Get my study options");
    expect(oldPage).toMatch(/taught Master's/i);
  });

  it("is still its own indexable route, neither redirected nor removed", () => {
    expect(isValidClientRoute("/uk-masters-nigeria")).toBe(true);
    expect(shouldNoindex("/uk-masters-nigeria")).toBe(false);
    expect(PRERENDER_ROUTES).toContain("/uk-masters-nigeria");
    expect(CANONICAL_PATHS["/uk-masters-nigeria"]).toBeUndefined();
  });
});

/**
 * Brief v2.0 section 15, and open point 2, forbid advertising three
 * research services until WSA confirms in writing that it provides them:
 * supervisor matching, research proposal writing and studentship
 * placement. Section 29 forbids guaranteeing a supervisor, a studentship or
 * a research place at all. This holds both Nigeria pages to that.
 */
describe("neither Nigeria page advertises unconfirmed research services", () => {
  const pages = {
    "nigeria-postgraduate": page,
    "uk-masters-nigeria": withoutComments(read("../../client/src/pages/UKMastersNigeria.tsx")),
  };

  for (const [name, source] of Object.entries(pages)) {
    it(`${name} promises no supervisor matching, proposal writing or studentship placement`, () => {
      expect(source).not.toMatch(/supervisor match/i);
      expect(source).not.toMatch(/(match|find|secure)( you)?( a| your)? supervisor/i);
      expect(source).not.toMatch(/(write|writing|draft|drafting) (your |a )?research proposal/i);
      expect(source).not.toMatch(/studentship (placement|guidance|matching)/i);
      // "should not be treated as guaranteed" is a disclaimer, not a
      // promise. What section 29 forbids is WSA guaranteeing an outcome.
      expect(source).not.toMatch(/we guarantee/i);
      expect(source).not.toMatch(/guaranteed (admission|place|offer|visa|supervisor|studentship|funding|scholarship)/i);
    });
  }
});

/**
 * Tim Hunt's instructions of 16 September 2026, from "Nigeria Landing Page -
 * changes 16 Sept 2026.docx". His copy is asserted character for character,
 * because the whole point of a supplied wording is that it is not edited,
 * and because the previous wording in each case was also his and was also
 * pinned here.
 */
describe("Tim's landing page changes of 16 September 2026", () => {
  it("carries his team heading and standfirst, and not the ones they replaced", () => {
    expect(page).toContain("Meet the team who will support you");
    expect(page).toContain(
      "Real people. Personal support. Your dedicated WSA advisor will be with you throughout your journey.",
    );
    expect(page).not.toContain("Who you will be dealing with");
    expect(page).not.toContain("Real people. Your counsellor is named and stays with you.");
  });

  it("shows every counsellor as UK Head Office, with no Nairobi line left on the page", () => {
    expect(COUNSELLORS.map(c => c.location)).toEqual([
      "UK Head Office", "UK Head Office", "UK Head Office", "UK Head Office",
    ]);
    expect(content).not.toContain("Nairobi, Kenya");
  });

  it("carries his destination copy verbatim, in his order, with his labels", () => {
    expect(CAMPAIGN_DESTINATIONS.map(d => d.placementLabel)).toEqual([
      "United Kingdom", "USA", "Canada", "Germany", "Other European destinations",
    ]);
    const note = (v: string) => CAMPAIGN_DESTINATIONS.find(d => d.value === v)!.note;
    expect(note("usa")).toBe(
      "The land of opportunity, with world leading universities and an enormous choice of postgraduate programmes.",
    );
    expect(note("canada")).toBe(
      "A major international study destination with opportunities for talented graduates and skilled professionals.",
    );
    expect(note("germany")).toBe(
      "An excellent option for postgraduate study, with a wide range of Master\u2019s programmes taught entirely in English and many competitively priced study options. (www.daad.de)",
    );
    expect(note("europe")).toBe(
      "WSA has strong links across Europe, particularly in Cyprus, Hungary, France and the Netherlands, as well as other EU countries. We consider each country individually to find the right course, university and budget for you.",
    );
    expect(OTHER_DESTINATIONS_NOTE).toBe(
      "Your WSA counsellor will help you compare countries, universities, courses and costs to find the options that best fit your ambitions and budget.",
    );
    // Every destination leads with a flag, as his document does.
    for (const d of CAMPAIGN_DESTINATIONS) expect(d.flag.length).toBeGreaterThan(0);
  });

  it("keeps the enquiry form's own destination wording, which a submission records", () => {
    // He renamed the destination to "USA" in his copy. The form still says
    // "United States", because that string is what reaches Pipedrive and he
    // did not ask for the form to change.
    expect(CAMPAIGN_DESTINATIONS.find(d => d.value === "usa")!.label).toBe("United States");
  });

  it("frames each counsellor photograph so nothing of the head is cropped away", () => {
    // The card showed an 80x80 circle with object-cover over a 3:4 portrait,
    // which discarded a quarter of the height and then the corners, taking
    // the top of the head with it. A 3:4 box crops nothing, because it is
    // the shape the asset already is.
    expect(page).toMatch(/aspect-\[3\/4\][^"]*object-cover object-top/);
    expect(page).not.toMatch(/h-20 w-20 shrink-0 rounded-full[^"]*object-cover/);
  });

  it("ships a real image file for all four counsellors", () => {
    for (const c of COUNSELLORS) expect(publicFile(c.photo)).toBe(true);
  });
});
