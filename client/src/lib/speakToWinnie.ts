/**
 * Speak to Winnie: the Kenya landing page for Winnie Kamuya, WSA's Director
 * of Kenya.
 *
 * Built to Tim Hunt's mock-up of 15 December 2026 ("Winnies landing Page":
 * the laptop version as a PDF, the phone version as a picture, his Pipedrive
 * form and her portrait). The wording below is his, word for word, in the
 * order he laid it out: the hero, what a family might be interested in, who
 * Winnie is, the questions to ask before applying, when to start, Eldah,
 * his enquiry form, and a closing invitation to talk first.
 *
 * WHAT IS NOT FROM THE MOCK-UP, and why:
 *  - The mock-up labels its form "Enquiry form preview, no details will be
 *    sent". That described the mock-up. The page embeds his real form.
 *  - His form carries its own title and introduction, so
 *    the page does not print them a second time above it.
 *  - The mock-up's top bar shows three links (Study options, Our team,
 *    Contact Winnie). The page keeps the logo-only header every personal
 *    landing page has had since Tim's instruction of 17 November 2026, so a
 *    student cannot wander to the general sign-up form, which belongs to
 *    Claudia. See client/src/lib/landingPageHeader.ts.
 *  - The line under the form about where details go is the one every other
 *    form on the site carries.
 *
 * PUBLISHED. Tim's email of 14 December 2026 asked for nothing to be done
 * "until Winnie agrees and I create her form". The form followed on 15
 * December, and Tom Arrington confirmed the same day that Winnie has
 * approved the page. So it is open to search engines, in the sitemap and
 * prerendered, like the other representatives' pages. Its thank-you page
 * stays noindex and unlinked, as every thank-you page is.
 *
 * As on every landing page, the enquiry form is Pipedrive's own, embedded by
 * Pipedrive's loader. A submission goes from the visitor's browser to
 * Pipedrive and never touches this server.
 */

export const PAGE_PATH = "/speak-to-winnie";

/** Where the form can send a student after they submit it. Tim sets that redirect in Pipedrive. */
export const THANK_YOU_PATH = "/speak-to-winnie/thank-you";

/**
 * Tim's rebuilt form, exactly as he sent it on 29 December 2026 ("Winnie and
 * Juliet Gold Standard Registration Forms"). Its published definition, read the
 * same day, sends the student to THANK_YOU_PATH and has hidden gclid, gbraid and
 * wbraid fields, which the site fills (client/src/lib/adClickIds.ts).
 *
 * His first form, supplied on 15 December 2026 and kept here because he asked to
 * "keep the original form links available for reference". It no longer existed in
 * Pipedrive by 28 December 2026, so do not embed it:
 *   https://webforms.pipedrive.com/f/6OtN80JSAcRBnRkivkvdu7FIW6mncYd24v0snPa51MmX4tsuESnPKcPq6zTNb8s9Gz
 */
export const WINNIE_FORM_URL =
  "https://webforms.pipedrive.com/f/6rGnl3rTVqg1erurARkl1VetqgID0g1a2N0OCKBNgCugJJKwnIpKpXT2BVhLgrbMNZ";

/** The id the "Ask Winnie to contact me" link jumps to. */
export const FORM_ANCHOR = "enquiry";

export const SUCCESS_STORIES_PATH = "/student-success-stories";

/**
 * Her details, as Tim gives them in his mock-up, except the email address.
 * The mock-up printed it ending .com. Tim's own emails to her of 15 December
 * 2026 go to the .co.uk address and say that is where her leads are sent,
 * as Madalitso's and Babatunde's are, so the page shows that one.
 */
export const WINNIE = Object.freeze({
  name: "Winnie Kamuya",
  role: "Director of Kenya, World Student Advisors",
  phone: "+254 723 507 357",
  phoneHref: "tel:+254723507357",
  whatsappHref: "https://wa.me/254723507357",
  email: "winnie@worldstudentadvisors.co.uk",
});

/** The set the country pages use, so the flag shows on every device. */
export const KENYA_FLAG_SRC = "/flags/ke.svg";

/** Her portrait, the one Tim attached for this page on 15 December 2026. */
export const PORTRAIT = Object.freeze({
  src: "/team/winnie-kamuya-portrait.jpg",
  alt: "Winnie Kamuya, Director of Kenya at World Student Advisors",
  width: 1024,
  height: 1536,
});

/** The two book covers, cropped as Tim's mock-up crops them. */
export const BOOKS = Object.freeze({
  src: "/images/winnie/books.jpg",
  alt: "Book covers from Winnie’s profile including Shatter Your Glass Ceiling and Voices of the 21st Century",
  width: 600,
  height: 380,
});

/** Eldah's portrait, the one already on the site and the one in his mock-up. */
export const ELDAH_PHOTO = Object.freeze({
  src: "/team/eldah-therone-portrait.jpg",
  alt: "Eldah Therone, Team Leader and Senior Student Counsellor at World Student Advisors",
  width: 960,
  height: 920,
});

export interface Topic {
  title: string;
  /** The question a family asks, set in bold ahead of the answer. */
  question?: string;
  body: string;
}

export const COPY = Object.freeze({
  hero: {
    eyebrow: "For Kenyan students and families",
    headline: "Thinking about studying abroad?",
    headlineAccent: "Speak to Winnie.",
    lead: "What would you like to do next? Tell Winnie about your plans, your qualifications and your budget. She’ll help you compare your options.",
    support:
      "Free advice and application support from Winnie and our Nairobi team, backed by WSA’s UK Head Office.",
    whatsappCta: "Message Winnie on WhatsApp",
    formCta: "Ask Winnie to contact me",
  },
  interests: {
    eyebrow: "Explore your options",
    heading: "What are you interested in?",
    items: [
      {
        title: "Undergraduate and top up degrees",
        question: "Will my KCSE results get me in?",
        body: "Tell Winnie your subjects and grades, whether you follow KCSE or an international curriculum. She can compare direct entry with a foundation year, or explore a top up degree if you already hold a diploma.",
      },
      {
        title: "UK boarding schools",
        question: "Can my child combine school and football?",
        body: "Discuss GCSEs, A levels, boarding arrangements and optional football training. Winnie can help you compare the school day, pastoral care and total fees.",
      },
      {
        title: "Taught master’s degrees",
        question: "Which course will help me change career?",
        body: "Start with the role you want. Compare course modules, entry requirements and the cost of studying abroad or online while you work.",
      },
      {
        title: "PhD opportunities",
        question: "Where could I pursue my research?",
        body: "Describe your research question and previous work. Discuss potential supervisors, proposal requirements and funding with Winnie and the WSA team.",
      },
      {
        title: "UK summer schools and sports camps",
        question: "Which programme would suit my child?",
        body: "Share your child’s age, interests and holiday dates. Ask about supervision, accommodation, activities and what the fee covers.",
      },
    ] as ReadonlyArray<Topic>,
  },
  meet: {
    eyebrow: "Meet your first contact in Kenya",
    heading: "Winnie Kamuya",
    body: "Winnie is an author, executive coach and mentor. As Executive Director of International Renaissance Centre in Kenya, she draws on her experience in business and mentoring university students to help you connect your studies with the work you want to do.",
    cta: "Talk to Winnie about your plans",
  },
  questions: {
    eyebrow: "Questions from students and parents",
    heading: "Before you apply",
    items: [
      {
        title: "What if my grades fall short?",
        body: "Winnie can check the subjects and grades required for your preferred course and explore alternatives with you, including a foundation programme.",
      },
      {
        title: "What will our family need to budget for?",
        body: "Compare tuition, accommodation, travel and everyday costs. Ask about partial scholarships and how much you would still need to fund.",
      },
      {
        title: "How can I prepare for a visa application?",
        body: "Eldah can help you review your documents and financial evidence, and practise explaining your study plans in a mock interview. WSA cannot guarantee a visa.",
      },
      {
        title: "Where can I study?",
        body: "Explore the UK, USA, Canada, Australia, Germany, Cyprus, Hungary and other European destinations. You can also ask about studying online from Kenya.",
      },
    ] as ReadonlyArray<Topic>,
  },
  timeline: {
    heading: "When should I start?",
    intro:
      "Tell Winnie when you hope to start. Together you can work back from that date and identify the deadlines for your course.",
    steps: [
      { title: "Plan", body: "Discuss your goals, results and budget." },
      { title: "Apply", body: "Prepare your documents with Eldah." },
      { title: "Offer", body: "Compare offers, conditions and fees." },
      {
        title: "Visa",
        body: "Review your evidence and prepare for interviews.",
      },
      {
        title: "Departure",
        body: "Plan housing, travel and arrival support.",
      },
    ] as ReadonlyArray<{ title: string; body: string }>,
  },
  counsellor: {
    eyebrow: "Your dedicated WSA Student Counsellor",
    name: "Eldah Therone",
    body: "When you’re ready to apply, Winnie will introduce you to Eldah, our Team Leader and Senior Student Counsellor in Nairobi. Winnie stays involved throughout your application and beyond.",
    storiesCta: "Read our students’ stories",
  },
  form: {
    /** For screen readers only: the form shows its own title. */
    heading: "Speak to Winnie",
    privacy:
      "Your details go to WSA’s student records system so that Winnie can contact you.",
  },
  closing: {
    heading: "Prefer to talk first?",
    note: "WSA advice is free. Tuition and other study costs apply.",
  },
  thankYou: {
    eyebrow: "Speak to Winnie",
    headline: "Thank you. Your details are with Winnie.",
    body: "Winnie will be in touch with you shortly.",
    sooner: "Would you like to talk sooner?",
    back: "Back to Winnie’s page",
  },
});

/** Every string the two pages render, for the copy guards. */
export function allRenderedCopy(): string {
  const c = COPY;
  return [
    ...Object.values(c.hero),
    c.interests.eyebrow,
    c.interests.heading,
    ...c.interests.items.flatMap(i => [i.title, i.question ?? "", i.body]),
    ...Object.values(c.meet),
    c.questions.eyebrow,
    c.questions.heading,
    ...c.questions.items.flatMap(i => [i.title, i.body]),
    c.timeline.heading,
    c.timeline.intro,
    ...c.timeline.steps.flatMap(s => [s.title, s.body]),
    ...Object.values(c.counsellor),
    ...Object.values(c.form),
    ...Object.values(c.closing),
    ...Object.values(c.thankYou),
    WINNIE.name,
    WINNIE.role,
    PORTRAIT.alt,
    BOOKS.alt,
    ELDAH_PHOTO.alt,
  ].join("\n");
}
