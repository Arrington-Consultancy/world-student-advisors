/**
 * Speak to Pedro / Fale com o Pedro: Pedro Bezerra's bilingual landing page
 * for Angola and the Portuguese-speaking countries.
 *
 * AUTHORITY. Tim Hunt to Tom Arrington, 22 November 2026, "Pedro landing
 * pages": his mock-up (30_Pedro_Angola_Landing_Page.png), Pedro's
 * photograph (20. Pedro Bezarra profile image.png; the page spells the
 * name Bezerra, as the mock-up, the Our Team page and the Angola stories
 * do) and Pedro's bilingual Pipedrive form ("Fale com o Pedro"). Tom
 * Arrington asked for it to be built on 23 November 2026. Every English and
 * Portuguese line is Tim's, from the mock-up, except as noted below. His
 * prototype site could not be read (it asks for a sign-in), so the mock-up
 * is the source.
 *
 * ONE PAGE, TWO LANGUAGES, SIDE BY SIDE, as the mock-up lays it out: English
 * on the left, Portuguese on the right, each column marked with its
 * language so a screen reader pronounces it properly. A phone has no room
 * for two columns, so there the mock-up's "English / Português" switch
 * chooses which one shows; the prerendered page carries both.
 *
 * THE ROLE. Pedro is the first contact. When a student is ready to apply,
 * he introduces them to Eldah Therone, their WSA Student Counsellor, as the
 * mock-up's "Meet Eldah Therone" box says.
 *
 * CHANGES TO THE MOCK-UP'S WORDING, for Tim and Pedro to check:
 *  - The Eldah box in Portuguese read "o Pedro apresentá-la-á à Eldah. Ela
 *    ajudá a preparar": the pronoun pointed at Eldah rather than the student
 *    and a word was missing. It reads "o Pedro vai apresentá-lo à Eldah. Ela
 *    vai ajudá-lo a preparar" here.
 *  - "Director Geral" is "Director-Geral", as in the Angola story Tim
 *    approved.
 *  - The privacy line under the form is the site's usual one; its
 *    Portuguese is new and is for Pedro to check.
 *  - The mock-up's note that "The registration form is awaiting connection"
 *    is gone: the form is connected.
 *
 * CONTACT DETAILS. Pedro's number and email are the ones the Our Team and
 * Contact pages already publish, and the ones the mock-up shows.
 *
 * REVISED 16 DECEMBER 2026. Tim Hunt to Pedro, copied to Tom Arrington,
 * "Pedro revised Landing Page": "Here is a visual for your LP." His design
 * is Pedro_Full_Landing_Page.html, with seven pictures, in the folder "Tom
 * update 16 December 2026". Tom Arrington asked for it to be built on
 * 17 December 2026. What it adds, every line of it Tim's in both languages:
 *  - "Thinking about studying abroad or online?" under the introduction.
 *  - "Important information about funding": the advice is free, the family
 *    pays the tuition fees and living expenses, and WSA does not offer full
 *    scholarships. The free line used to sit in the introduction; it lives
 *    here now, in Tim's new wording.
 *  - "What would you like to study?": six kinds of course, each with a
 *    picture.
 *  - "Study Online from Angola", which the funding notice points to.
 *  - A new lead-in above the form, "Ready to discuss your study plans?".
 *  - A WhatsApp link beside Pedro's number.
 * The order is now his: introduction, courses, online study, how we help,
 * destinations, stories, podcast, Eldah, form.
 *
 * WHERE THIS PAGE DELIBERATELY DIFFERS FROM THE 16 DECEMBER DESIGN:
 *  - The design is a single file that cannot play anything, so its podcast
 *    box links to the library ("Find WSA 039 in the podcast library"). This
 *    page already plays WSA 039 in place, so it keeps "Listen in English".
 *  - The design's form is a preview ("Preview only. No details will be
 *    sent."). The page keeps Pedro's real Pipedrive form, exactly as Tim
 *    supplies it. The questions belong to that form and are Tim's to change
 *    in Pipedrive.
 *  - "Director-Geral" keeps its hyphen and the privacy line under the form
 *    keeps the site's wording, both as noted above.
 *  - The flag is the picture file added on 24 November 2026, not the
 *    design's emoji, which does not show on Windows.
 *  - The seven pictures sit in links that a screen reader and the Tab key
 *    skip, because the heading or button beside each one is the same link
 *    with words on it. They carry no alternative text for the same reason.
 */

export const PAGE_PATH = "/speak-to-pedro";

/**
 * Where Pedro's Pipedrive form can send a family once they have submitted
 * it. Tim Hunt tested the form on 23 November 2026 and landed on Eldah's
 * thank-you page ("This response from Pedro's form is my error in
 * Pipedrive?"). The website sends nobody anywhere after a Pipedrive form:
 * the redirect is set on the form in Pipedrive, and Pedro had no page of his
 * own for it to point at. This is that page. Tim changes the redirect.
 */
export const THANK_YOU_PATH = "/speak-to-pedro/thank-you";

/** Pedro's bilingual Pipedrive form, "Fale com o Pedro", as Tim supplied it. */
export const PEDRO_FORM_URL =
  "https://webforms.pipedrive.com/f/ccRoBZeUNXEdCX5jkah4pkwpWOJPWPKi15KSGg9ztZODgnu2uyiKRVutGmpOXy8zmj";

export const PEDRO = Object.freeze({
  name: "Pedro Bezerra",
  phone: "+44 7512 055 433",
  phoneHref: "tel:+447512055433",
  /**
   * Tim Hunt, 1 December 2026: Pedro's WSA address is working, so his
   * personal one comes off the site, here and for the Angola office.
   */
  email: "pedro@worldstudentadvisors.com",
  /**
   * Tim Hunt's design of 16 December 2026 puts "WhatsApp" between the number
   * and the email. It is the same number, which the Our Team list already
   * gives as his WhatsApp.
   */
  whatsappHref: "https://wa.me/447512055433",
  photo: "/team/pedro-bezerra-portrait.jpg",
  photoWidth: 960,
  photoHeight: 960,
});

/** The same word in both languages, as the design has it. */
export const WHATSAPP_LABEL = "WhatsApp";

/** Where the funding notice sends a family who cannot pay to study abroad. */
export const ONLINE_ID = "online";

/**
 * Tim Hunt's seven pictures of 16 December 2026 (01_English.jpg to
 * 07_Online.jpg), resized from 1080 to 800 pixels square for the web. The
 * first six are the course cards, in the order of COPY[l].study.cards; the
 * seventh is "Study Online from Angola".
 */
const PICTURE_SIZE = 800;
export const STUDY_PICTURES: readonly string[] = Object.freeze([
  "/images/pedro/english-language-courses.jpg",
  "/images/pedro/masters-programmes.jpg",
  "/images/pedro/summer-schools-sports-camps.jpg",
  "/images/pedro/foundation-undergraduate.jpg",
  "/images/pedro/medical-foundation.jpg",
  "/images/pedro/boarding-schools-football.jpg",
]);
export const ONLINE_PICTURE = "/images/pedro/online-study-angola.jpg";
export const PICTURE = Object.freeze({
  width: PICTURE_SIZE,
  height: PICTURE_SIZE,
});

/**
 * Tim Hunt, 24 November 2026: "add an Angolan flag". It sits beside the
 * "World Student Advisors Angola" line at the top of each language column.
 * The file is the one the Angola success stories page already uses, so it
 * shows on every device (a flag emoji does not show on Windows).
 */
export const ANGOLA_FLAG_SRC = "/flags/ao.svg";

export const ELDAH = Object.freeze({
  photo: "/team/eldah-therone-portrait.jpg",
  photoWidth: 960,
  photoHeight: 920,
});

/** WSA 039 in the Student Support Library, as on Claudia's page. */
export const PODCAST = Object.freeze({
  youtubeId: "6a7do5dlbOI",
  youtubeUrl: "https://www.youtube.com/watch?v=6a7do5dlbOI",
  libraryPath: "/student-support-library/ten-steps-to-uk-university-success",
});

export const STORIES_PATHS = Object.freeze({
  angola: "/student-success-stories/angola",
  all: "/student-success-stories",
});

export type Lang = "en" | "pt";

export interface PedroCopy {
  /** BCP 47, set on the column so it is read in the right language. */
  htmlLang: string;
  switchLabel: string;
  hero: {
    eyebrow: string;
    headline: string;
    role: string;
    intro: readonly string[];
    photoAlt: string;
  };
  /** Tim Hunt, 16 December 2026: who the page is for, under the introduction. */
  thinking: { heading: string; body: string };
  /**
   * Tim Hunt, 16 December 2026: "Important information about funding". The
   * last sentence is in three parts because its middle words are the link to
   * the online study section.
   */
  funding: {
    heading: string;
    free: string;
    responsibility: string;
    noFullScholarships: string;
    online: { before: string; link: string; after: string };
  };
  /** The green button under the funding notice. It goes to the form. */
  registerCta: string;
  /** Six cards, in the order of STUDY_PICTURES. */
  study: {
    heading: string;
    cards: ReadonlyArray<{ title: string; body: string }>;
  };
  online: {
    heading: string;
    lead: string;
    paragraphs: readonly string[];
    cta: string;
  };
  help: {
    heading: string;
    items: ReadonlyArray<{ title: string; body: string }>;
  };
  destinations: { heading: string; list: readonly string[] };
  podcast: { heading: string; title: string; body: string; cta: string };
  stories: {
    heading: string;
    body: string;
    angolaLink: string;
    allLink: string;
  };
  eldah: { heading: string; role: string; body: string; photoAlt: string };
  form: { heading: string; intro: readonly string[]; privacy: string };
  contactLabel: string;
  /** The page a family sees after sending the form. Wording follows the other thank-you pages. */
  thankYou: { headline: string; body: string; back: string };
}

export const COPY: Readonly<Record<Lang, PedroCopy>> = Object.freeze({
  en: {
    htmlLang: "en-GB",
    switchLabel: "English",
    hero: {
      eyebrow: "World Student Advisors Angola",
      headline: "Speak to Pedro",
      role: "Director for Portuguese-speaking Countries",
      intro: [
        "I’m Pedro Bezerra. I was born in Angola, am a British citizen and live in the UK. I speak English and Portuguese fluently.",
        "I studied Business Management as an undergraduate and Digital Marketing at master’s level, both at Coventry University in England.",
      ],
      photoAlt:
        "Pedro Bezerra, Director for Portuguese-speaking Countries at World Student Advisors",
    },
    thinking: {
      heading: "Thinking about studying abroad or online?",
      body: "Whether you are a parent planning your child’s education, a school leaver or a graduate looking to advance your career, I can help you explore international education opportunities that match your qualifications, ambitions and budget.",
    },
    funding: {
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
    },
    registerCta: "Register your interest",
    study: {
      heading: "What would you like to study?",
      cards: [
        {
          title: "English Language Courses",
          body: "Improve your English for academic, professional or personal development. Courses are available for 3, 6, 9 or 12 months.",
        },
        {
          title: "Master’s and Pre-Master’s Programmes",
          body: "Advance your career with an international master’s degree. Academic preparation and additional English language support are available where required.",
        },
        {
          title: "UK Summer Schools and Sports Camps",
          body: "An opportunity for boys and girls aged 12 to 17 to improve their English, enjoy sporting activities, develop independence and make international friendships.",
        },
        {
          title: "Foundation and Undergraduate Programmes",
          body: "Explore direct entry to an undergraduate degree or a university foundation programme with academic and English language preparation.",
        },
        {
          title: "Medical Foundation Programmes",
          body: "Prepare for an application to study medicine through a foundation programme combining science subjects, academic skills and English language development. Progression to medicine is subject to meeting the relevant admission requirements.",
        },
        {
          title: "UK Boarding Schools with Football",
          body: "Combine a British boarding school education with structured football training, personal development and preparation for university.",
        },
      ],
    },
    online: {
      heading: "Study Online from Angola",
      lead: "An international education without leaving home.",
      paragraphs: [
        "Would you like to gain an international qualification whilst continuing to work and live in Angola?",
        "Online study can provide a more affordable and flexible alternative to studying overseas, without the additional expense of international travel and overseas accommodation.",
        "Speak to Pedro about available courses, entry requirements, tuition fees and payment arrangements.",
      ],
      cta: "Explore Online Study",
    },
    help: {
      heading: "How we can help you",
      items: [
        {
          title: "Choose your course and destination",
          body: "Find a course and country that fit your interests, budget and goals.",
        },
        {
          title: "Prepare your applications",
          body: "Get step by step help with your applications and supporting documents.",
        },
        {
          title: "Get ready to travel",
          body: "Plan your accommodation and prepare for departure and arrival.",
        },
      ],
    },
    destinations: {
      heading: "Popular study destinations",
      list: [
        "UK",
        "USA",
        "Canada",
        "Australia",
        "Germany",
        "Cyprus",
        "Hungary",
        "Ireland",
        "Europe",
      ],
    },
    podcast: {
      heading: "Podcast",
      title: "WSA 039 · Ten Steps to UK University Success",
      body: "Tim Hunt, Managing Director of WSA, shares ten practical steps for preparing for university in the UK.",
      cta: "Listen in English",
    },
    stories: {
      heading: "Student success stories",
      body: "Read about two students from Angola. One pursued a master’s degree and the other took an English language course.",
      angolaLink: "Read the Angola success stories",
      allLink: "See all student success stories",
    },
    eldah: {
      heading: "Meet Eldah Therone",
      role: "Your WSA Student Counsellor",
      body: "When you’re ready to apply, Pedro will introduce you to Eldah. She’ll help you prepare your documents and submit your university application.",
      photoAlt: "Eldah Therone, WSA Student Counsellor",
    },
    form: {
      heading: "Ready to discuss your study plans?",
      intro: [
        "Tell me a little about your educational background, what you would like to study, your preferred destination and how you intend to finance your education.",
        "This will help me recommend realistic opportunities that suit your circumstances and budget.",
      ],
      privacy:
        "Your details go to WSA’s student records system so that Pedro can contact you.",
    },
    contactLabel: "Call or email Pedro",
    thankYou: {
      headline: "Thank you. Your details are with Pedro.",
      body: "Pedro will be in touch with you shortly.",
      back: "Back to Pedro's page",
    },
  },
  pt: {
    htmlLang: "pt-AO",
    switchLabel: "Português",
    hero: {
      eyebrow: "World Student Advisors Angola",
      headline: "Fale com o Pedro",
      role: "Director para os Países Lusófonos",
      intro: [
        "Sou Pedro Bezerra. Nasci em Angola, tenho cidadania britânica e vivo no Reino Unido. Falo português e inglês fluentemente.",
        "Concluí a licenciatura em Gestão de Empresas e o mestrado em Marketing Digital na Universidade de Coventry, em Inglaterra.",
      ],
      photoAlt:
        "Pedro Bezerra, Director para os Países Lusófonos na World Student Advisors",
    },
    thinking: {
      heading: "Está a pensar estudar no estrangeiro ou online?",
      body: "Quer seja um pai ou uma mãe a planear a educação do seu filho, um finalista do ensino secundário ou um licenciado que pretende progredir na carreira, posso ajudar a encontrar oportunidades de educação internacional adequadas às suas qualificações, ambições e orçamento.",
    },
    funding: {
      heading: "Informação importante sobre o financiamento dos estudos",
      free: "O nosso aconselhamento e apoio às candidaturas são gratuitos.",
      responsibility:
        "Os estudantes e as suas famílias são responsáveis pelo pagamento das propinas e das despesas de subsistência.",
      noFullScholarships: "A WSA não oferece bolsas de estudo integrais.",
      online: {
        before:
          "Se estudar no estrangeiro estiver fora do seu orçamento actual, fale comigo sobre a ",
        link: "formação online",
        after: ".",
      },
    },
    registerCta: "Registe o seu interesse",
    study: {
      heading: "O que gostaria de estudar?",
      cards: [
        {
          title: "Cursos de Inglês no Estrangeiro",
          body: "Melhore o seu inglês para fins académicos, profissionais ou pessoais. Estão disponíveis cursos de 3, 6, 9 ou 12 meses.",
        },
        {
          title: "Mestrados e Programas de Preparação para Mestrados",
          body: "Desenvolva a sua carreira com um mestrado internacional. Estão disponíveis programas de preparação académica e apoio adicional em inglês, quando necessário.",
        },
        {
          title: "Escolas de Verão e Campos Desportivos no Reino Unido",
          body: "Uma oportunidade para rapazes e raparigas dos 12 aos 17 anos melhorarem o seu inglês, praticarem desporto, desenvolverem a sua autonomia e fazerem amizades internacionais.",
        },
        {
          title: "Cursos Preparatórios Universitários e Licenciaturas",
          body: "Explore a possibilidade de ingresso directo numa licenciatura ou num curso preparatório universitário com preparação académica e formação em inglês.",
        },
        {
          title: "Programas de Preparação para Medicina",
          body: "Prepare a sua candidatura ao curso de Medicina através de um programa que combina disciplinas científicas, competências académicas e formação em inglês. O ingresso em Medicina está sujeito ao cumprimento dos respectivos requisitos de admissão.",
        },
        {
          title: "Internatos no Reino Unido com Futebol",
          body: "Combine uma educação num internato britânico com treino estruturado de futebol, desenvolvimento pessoal e preparação para a universidade.",
        },
      ],
    },
    online: {
      heading: "Estude Online a partir de Angola",
      lead: "Uma educação internacional sem sair de casa.",
      paragraphs: [
        "Gostaria de obter uma qualificação internacional enquanto continua a trabalhar e a viver em Angola?",
        "A formação online pode proporcionar uma alternativa mais económica e flexível aos estudos no estrangeiro, evitando os custos adicionais das viagens internacionais e do alojamento no estrangeiro.",
        "Fale com o Pedro sobre os cursos disponíveis, requisitos de admissão, propinas e modalidades de pagamento.",
      ],
      cta: "Explore as Opções de Formação Online",
    },
    help: {
      heading: "Como podemos ajudar",
      items: [
        {
          title: "Escolha o curso e o destino",
          body: "Encontre um curso e um país que se ajustem aos seus interesses, orçamento e objectivos.",
        },
        {
          title: "Prepare as suas candidaturas",
          body: "Receba apoio em cada etapa da candidatura e na preparação dos documentos necessários.",
        },
        {
          title: "Prepare a sua viagem",
          body: "Planeie o alojamento e prepare a sua partida e chegada.",
        },
      ],
    },
    destinations: {
      heading: "Destinos de estudo populares",
      list: [
        "Reino Unido",
        "EUA",
        "Canadá",
        "Austrália",
        "Alemanha",
        "Chipre",
        "Hungria",
        "Irlanda",
        "Europa",
      ],
    },
    podcast: {
      heading: "Podcast",
      title: "WSA 039 · Dez passos para o sucesso universitário no Reino Unido",
      body: "Tim Hunt, Director-Geral da WSA, apresenta dez passos práticos para se preparar para estudar numa universidade britânica.",
      cta: "Ouvir em inglês",
    },
    stories: {
      heading: "Histórias de sucesso dos estudantes",
      body: "Conheça o percurso de dois estudantes angolanos. Uma estudante frequentou um mestrado e o outro estudante fez um curso de inglês.",
      angolaLink: "Ler as histórias de sucesso de Angola",
      allLink: "Ver todas as histórias de sucesso",
    },
    eldah: {
      heading: "Conheça a Eldah Therone",
      role: "A sua orientadora de estudos na WSA",
      body: "Quando estiver pronto para se candidatar, o Pedro vai apresentá-lo à Eldah. Ela vai ajudá-lo a preparar os documentos e a apresentar a candidatura à universidade.",
      photoAlt: "Eldah Therone, orientadora de estudos da WSA",
    },
    form: {
      heading: "Está pronto para conversar sobre os seus planos de estudo?",
      intro: [
        "Fale-me um pouco sobre a sua formação académica, o que gostaria de estudar, o seu destino preferido e como pretende financiar os seus estudos.",
        "Estas informações vão ajudar-me a recomendar oportunidades realistas e adequadas às suas circunstâncias e ao seu orçamento.",
      ],
      privacy:
        "Os seus dados ficam no sistema de registo de estudantes da WSA, para que o Pedro possa contactá-lo.",
    },
    contactLabel: "Telefone ou envie um email ao Pedro",
    thankYou: {
      headline: "Obrigado. Os seus dados estão com o Pedro.",
      body: "O Pedro vai entrar em contacto consigo em breve.",
      back: "Voltar à página do Pedro",
    },
  },
});

/** Every string the page renders, for the copy guards. */
export function allRenderedCopy(): string {
  return (["en", "pt"] as const)
    .flatMap(l => {
      const c = COPY[l];
      return [
        c.switchLabel,
        ...Object.values(c.hero).flat(),
        ...Object.values(c.thinking),
        c.funding.heading,
        c.funding.free,
        c.funding.responsibility,
        c.funding.noFullScholarships,
        // As a family reads it: one sentence, with the link's words inside.
        Object.values(c.funding.online).join(""),
        c.registerCta,
        c.study.heading,
        ...c.study.cards.flatMap(card => [card.title, card.body]),
        c.online.heading,
        c.online.lead,
        ...c.online.paragraphs,
        c.online.cta,
        WHATSAPP_LABEL,
        c.help.heading,
        ...c.help.items.flatMap(i => [i.title, i.body]),
        c.destinations.heading,
        ...c.destinations.list,
        ...Object.values(c.podcast),
        ...Object.values(c.stories),
        ...Object.values(c.eldah),
        c.form.heading,
        ...c.form.intro,
        c.form.privacy,
        c.contactLabel,
        ...Object.values(c.thankYou),
      ];
    })
    .join("\n");
}
