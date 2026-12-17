import { useState, type ReactNode } from "react";
import { Link } from "wouter";
import { Mail, MessageCircle, Phone, PlayCircle } from "lucide-react";
import PipedriveFormEmbed from "@/components/PipedriveFormEmbed";
import VideoModal from "@/components/VideoModal";
import {
  ANGOLA_FLAG_SRC,
  COPY,
  ELDAH,
  ONLINE_ID,
  ONLINE_PICTURE,
  PEDRO,
  PEDRO_FORM_URL,
  PICTURE,
  PODCAST,
  STORIES_PATHS,
  STUDY_PICTURES,
  WHATSAPP_LABEL,
  type Lang,
  type PedroCopy,
} from "@/lib/speakToPedro";

/**
 * Speak to Pedro / Fale com o Pedro: Tim Hunt's bilingual page of
 * 22 November 2026, revised to his design of 16 December 2026 ("Pedro
 * revised Landing Page"). All words live in client/src/lib/speakToPedro.ts,
 * which also lists where this page deliberately differs from that design.
 *
 * Every section is two columns, English then Portuguese, each with its own
 * lang attribute. On a large screen both show, as in the design. On a
 * phone only one fits, so the "English / Português" switch at the top
 * (from the first mock-up) chooses it; the other stays in the page, hidden,
 * so the prerendered HTML carries both languages for search engines. The
 * same holds inside each course card.
 */

const FORM_ID = "register";

/** The design's green button, in the green the other landing pages use. */
const BUTTON =
  "inline-flex min-h-[3rem] items-center justify-center rounded-lg bg-emerald-700 px-5 py-3 text-base font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wsa-navy";

/** One section in both languages; `lang` decides which shows on a phone. */
function Bilingual({
  lang,
  render,
}: {
  lang: Lang;
  render: (c: PedroCopy) => ReactNode;
}) {
  return (
    <div className="grid gap-x-12 gap-y-6 lg:grid-cols-2">
      {(["en", "pt"] as const).map(l => (
        <div
          key={l}
          lang={COPY[l].htmlLang}
          className={`min-w-0 ${l === lang ? "" : "hidden lg:block"}`}
        >
          {render(COPY[l])}
        </div>
      ))}
    </div>
  );
}

function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-2xl font-bold tracking-tight text-wsa-navy">
      {children}
    </h2>
  );
}

/** The smaller heading the design gives the two notes under the introduction. */
function NoteHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-lg font-bold leading-snug tracking-tight text-wsa-navy">
      {children}
    </h2>
  );
}

/**
 * One of Tim's pictures, linked to the form as in his design. The heading
 * or button beside it is the same link with words on it, so this one is
 * kept out of the way of a screen reader and the Tab key.
 */
function PictureLink({
  src,
  className,
  imgClassName,
}: {
  src: string;
  className?: string;
  imgClassName: string;
}) {
  return (
    <a
      href={`#${FORM_ID}`}
      aria-hidden
      tabIndex={-1}
      className={`block ${className ?? ""}`}
    >
      <img
        src={src}
        alt=""
        width={PICTURE.width}
        height={PICTURE.height}
        loading="lazy"
        decoding="async"
        className={imgClassName}
      />
    </a>
  );
}

export default function SpeakToPedro() {
  const [lang, setLang] = useState<Lang>("en");
  const [playing, setPlaying] = useState(false);

  const heroText = (c: PedroCopy) => (
    <>
      <p className="flex items-center gap-2 text-sm text-gray-700">
        <img
          src={ANGOLA_FLAG_SRC}
          alt=""
          width={28}
          height={21}
          className="h-[1.05rem] w-7 shrink-0 rounded-[2px] border border-black/10 object-cover"
        />
        {c.hero.eyebrow}
      </p>
      <h1 className="mt-1 text-4xl font-bold tracking-tight text-wsa-navy">
        {c.hero.headline}
      </h1>
      <p className="mt-2 text-base font-medium text-gray-800">{c.hero.role}</p>
      <div className="mt-4 space-y-3">
        {c.hero.intro.map(p => (
          <p
            key={p.slice(0, 30)}
            className="text-base leading-relaxed text-gray-700"
          >
            {p}
          </p>
        ))}
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-white">
      {/* 1190 pixels of content at most, the width of Tim's design. */}
      <div className="mx-auto max-w-[1238px] px-4 pb-16 pt-24 sm:px-6 lg:pt-28">
        {/* The mock-up's language switch. Both languages show on a large screen. */}
        <div
          className="flex justify-end lg:hidden"
          role="group"
          aria-label="Language / Idioma"
        >
          {(["en", "pt"] as const).map((l, i) => (
            <span key={l} className="flex items-center">
              {i > 0 && (
                <span className="px-2 text-gray-400" aria-hidden>
                  /
                </span>
              )}
              <button
                type="button"
                lang={COPY[l].htmlLang}
                aria-pressed={lang === l}
                onClick={() => setLang(l)}
                className={`text-sm font-semibold uppercase tracking-wider ${
                  lang === l
                    ? "text-emerald-700 underline underline-offset-4"
                    : "text-gray-500 hover:text-wsa-navy"
                }`}
              >
                {COPY[l].switchLabel}
              </button>
            </span>
          ))}
        </div>

        {/*
          The introduction, as one section in Tim's design of 16 December
          2026: Pedro between the two languages, who the page is for, the
          funding notice, then the button to the form. The two text columns
          start level, so the headlines line up when one language runs to
          more lines than the other.
        */}
        <section className="mt-4 border-b border-wsa-navy/10 pb-10 lg:mt-0">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_minmax(0,300px)_1fr]">
            <div
              lang={COPY.en.htmlLang}
              className={`min-w-0 ${lang === "en" ? "" : "hidden lg:block"} lg:order-1 lg:self-start`}
            >
              {heroText(COPY.en)}
            </div>
            <img
              src={PEDRO.photo}
              alt={COPY[lang].hero.photoAlt}
              width={PEDRO.photoWidth}
              height={PEDRO.photoHeight}
              decoding="async"
              className="order-first mx-auto h-auto w-full max-w-[260px] lg:order-2 lg:max-w-none"
            />
            <div
              lang={COPY.pt.htmlLang}
              className={`min-w-0 ${lang === "pt" ? "" : "hidden lg:block"} lg:order-3 lg:self-start`}
            >
              {heroText(COPY.pt)}
            </div>
          </div>

          <div className="mt-8">
            <Bilingual
              lang={lang}
              render={c => (
                <>
                  <NoteHeading>{c.thinking.heading}</NoteHeading>
                  <p className="mt-2 text-base leading-relaxed text-gray-700">
                    {c.thinking.body}
                  </p>
                </>
              )}
            />
          </div>

          {/*
            Important information about funding. The sentence about
            scholarships is in the brand red, as in the design, so nobody
            fills in the form expecting one.
          */}
          <div className="mt-6 rounded-xl bg-sky-50 px-5 py-4">
            <Bilingual
              lang={lang}
              render={c => (
                <>
                  <NoteHeading>{c.funding.heading}</NoteHeading>
                  <p className="mt-2 text-base font-bold text-wsa-navy">
                    {c.funding.free}
                  </p>
                  <p className="mt-1 text-[15px] leading-relaxed text-gray-700">
                    {c.funding.responsibility}
                  </p>
                  <p className="mt-2 text-base">
                    <strong className="font-bold text-wsa-red">
                      {c.funding.noFullScholarships}
                    </strong>
                  </p>
                  <p className="mt-1 text-[15px] leading-relaxed text-gray-700">
                    {c.funding.online.before}
                    <a
                      href={`#${ONLINE_ID}`}
                      className="font-semibold text-emerald-700 underline underline-offset-2 hover:text-emerald-800"
                    >
                      {c.funding.online.link}
                    </a>
                    {c.funding.online.after}
                  </p>
                </>
              )}
            />
          </div>

          <div className="mt-5">
            <Bilingual
              lang={lang}
              render={c => (
                <a href={`#${FORM_ID}`} className={BUTTON}>
                  {c.registerCta}
                </a>
              )}
            />
          </div>
        </section>

        {/* What would you like to study? Six cards, then online study. */}
        <section className="border-b border-wsa-navy/10 py-10">
          <Bilingual
            lang={lang}
            render={c => <SectionHeading>{c.study.heading}</SectionHeading>}
          />
          {/*
            Three to a row on a large screen, two on a tablet, one on a
            phone, as in the design. On a large screen each card borrows its
            rows from the grid, so the pictures, the English and the
            Portuguese line up across a row however long each text runs.
          */}
          <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-0">
            {STUDY_PICTURES.map((src, i) => (
              <article
                key={src}
                className="flex flex-col overflow-hidden rounded-xl border border-wsa-navy/10 bg-white lg:row-span-3 lg:mb-6 lg:grid lg:grid-rows-subgrid"
              >
                <PictureLink
                  src={src}
                  imgClassName="h-auto w-full object-cover object-[center_32%] max-sm:max-h-[300px]"
                />
                {(["en", "pt"] as const).map(l => {
                  const card = COPY[l].study.cards[i];
                  return (
                    <div
                      key={l}
                      lang={COPY[l].htmlLang}
                      className={`px-[18px] py-[15px] ${l === "pt" ? "flex-1 bg-sky-50" : ""} ${l === lang ? "" : "hidden lg:block"}`}
                    >
                      <h3 className="text-lg font-bold leading-snug tracking-tight">
                        <a
                          href={`#${FORM_ID}`}
                          className="text-emerald-700 underline-offset-2 hover:underline"
                        >
                          {card.title}
                        </a>
                      </h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-gray-700">
                        {card.body}
                      </p>
                    </div>
                  );
                })}
              </article>
            ))}
          </div>

          {/* Study Online from Angola: the funding notice links here. */}
          <div
            id={ONLINE_ID}
            className="mt-8 grid scroll-mt-24 items-center gap-6 rounded-2xl bg-sky-50 p-6 lg:mt-2 lg:grid-cols-[1fr_minmax(0,26%)_1fr] lg:gap-8"
          >
            {(["en", "pt"] as const).map((l, i) => (
              <div
                key={l}
                lang={COPY[l].htmlLang}
                className={`min-w-0 ${l === lang ? "" : "hidden lg:block"} ${i === 0 ? "lg:order-1" : "lg:order-3"} lg:self-start`}
              >
                <h2 className="text-2xl font-bold tracking-tight text-wsa-navy">
                  {COPY[l].online.heading}
                </h2>
                <p className="mt-1 text-base font-bold text-wsa-navy">
                  {COPY[l].online.lead}
                </p>
                {COPY[l].online.paragraphs.map(p => (
                  <p
                    key={p.slice(0, 30)}
                    className="mt-3 text-[15px] leading-relaxed text-gray-700"
                  >
                    {p}
                  </p>
                ))}
                <a href={`#${FORM_ID}`} className={`mt-4 ${BUTTON}`}>
                  {COPY[l].online.cta}
                </a>
              </div>
            ))}
            <PictureLink
              src={ONLINE_PICTURE}
              className="order-first mx-auto w-full max-w-[260px] lg:order-2 lg:max-w-none"
              imgClassName="h-auto w-full rounded-xl"
            />
          </div>
        </section>

        {/* How we can help you */}
        <section className="border-b border-wsa-navy/10 py-10">
          <Bilingual
            lang={lang}
            render={c => (
              <>
                <SectionHeading>{c.help.heading}</SectionHeading>
                <ul className="mt-4 space-y-3">
                  {c.help.items.map(item => (
                    <li
                      key={item.title}
                      className="rounded-xl bg-sky-50 px-4 py-3"
                    >
                      <h3 className="text-base font-semibold text-wsa-navy">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[15px] leading-relaxed text-gray-700">
                        {item.body}
                      </p>
                    </li>
                  ))}
                </ul>
              </>
            )}
          />
        </section>

        {/* Popular study destinations */}
        <section className="border-b border-wsa-navy/10 py-10">
          <Bilingual
            lang={lang}
            render={c => (
              <>
                <SectionHeading>{c.destinations.heading}</SectionHeading>
                <p className="mt-2 text-base leading-relaxed text-gray-800">
                  {c.destinations.list.join(" • ")}
                </p>
              </>
            )}
          />
        </section>

        {/* Student success stories */}
        <section className="border-b border-wsa-navy/10 py-10">
          <Bilingual
            lang={lang}
            render={c => (
              <>
                <SectionHeading>{c.stories.heading}</SectionHeading>
                <p className="mt-2 text-base leading-relaxed text-gray-700">
                  {c.stories.body}
                </p>
                <p className="mt-2">
                  <Link
                    href={STORIES_PATHS.angola}
                    className="font-medium text-wsa-navy underline underline-offset-2 hover:text-wsa-red"
                  >
                    {c.stories.angolaLink}
                  </Link>
                </p>
                <p className="mt-1">
                  <Link
                    href={STORIES_PATHS.all}
                    className="font-medium text-wsa-navy underline underline-offset-2 hover:text-wsa-red"
                  >
                    {c.stories.allLink}
                  </Link>
                </p>
              </>
            )}
          />
        </section>

        {/*
          Podcast. The design links to the library because a single file
          cannot play anything; this page plays WSA 039 in place.
        */}
        <section className="border-b border-wsa-navy/10 py-10">
          <Bilingual
            lang={lang}
            render={c => (
              <>
                <SectionHeading>{c.podcast.heading}</SectionHeading>
                <div className="mt-3 rounded-xl bg-sky-50 px-4 py-3">
                  <h3 className="text-base font-semibold text-wsa-navy">
                    {c.podcast.title}
                  </h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-gray-700">
                    {c.podcast.body}
                  </p>
                  <button
                    type="button"
                    onClick={() => setPlaying(true)}
                    className="mt-2 inline-flex items-center gap-1.5 font-semibold text-emerald-700 hover:underline"
                  >
                    <PlayCircle className="h-4 w-4" aria-hidden />
                    {c.podcast.cta}
                  </button>
                </div>
              </>
            )}
          />
        </section>

        {/* Meet Eldah Therone, with her photograph between the two languages. */}
        <section className="py-10">
          <div className="grid items-center gap-6 rounded-2xl bg-sky-50 p-6 lg:grid-cols-[1fr_minmax(0,180px)_1fr]">
            {(["en", "pt"] as const).map((l, i) => (
              <div
                key={l}
                lang={COPY[l].htmlLang}
                className={`min-w-0 ${l === lang ? "" : "hidden lg:block"} ${i === 0 ? "lg:order-1" : "lg:order-3"}`}
              >
                <h2 className="text-2xl font-bold tracking-tight text-wsa-navy">
                  {COPY[l].eldah.heading}
                </h2>
                <p className="mt-1 text-sm font-semibold text-wsa-navy">
                  {COPY[l].eldah.role}
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-gray-700">
                  {COPY[l].eldah.body}
                </p>
              </div>
            ))}
            <img
              src={ELDAH.photo}
              alt={COPY[lang].eldah.photoAlt}
              width={ELDAH.photoWidth}
              height={ELDAH.photoHeight}
              loading="lazy"
              decoding="async"
              className="order-first mx-auto h-auto w-full max-w-[180px] rounded-xl lg:order-2"
            />
          </div>
        </section>

        {/*
          Ready to discuss your study plans? Pedro's own bilingual Pipedrive
          form. The design shows a preview of it; the questions themselves
          are set in Pipedrive.
        */}
        <section
          id={FORM_ID}
          className="scroll-mt-24 border-t border-wsa-navy/10 pt-10"
        >
          <Bilingual
            lang={lang}
            render={c => (
              <>
                <SectionHeading>{c.form.heading}</SectionHeading>
                <div className="mt-2 space-y-3">
                  {c.form.intro.map(p => (
                    <p
                      key={p.slice(0, 30)}
                      className="text-base leading-relaxed text-gray-700"
                    >
                      {p}
                    </p>
                  ))}
                </div>
              </>
            )}
          />
          <PipedriveFormEmbed embedUrl={PEDRO_FORM_URL} className="mt-6" />
          <div className="mt-3">
            <Bilingual
              lang={lang}
              render={c => (
                <p className="text-xs leading-relaxed text-gray-500">
                  {c.form.privacy}
                </p>
              )}
            />
          </div>
        </section>

        {/* Pedro's number, WhatsApp and email, as at the foot of the design. */}
        <section className="mt-10 rounded-2xl border border-wsa-navy/10 p-5">
          <Bilingual
            lang={lang}
            render={c => (
              <p className="text-sm font-semibold uppercase tracking-wider text-gray-600">
                {c.contactLabel}
              </p>
            )}
          />
          <p className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-base font-semibold text-wsa-navy sm:text-lg">
            <a
              href={PEDRO.phoneHref}
              className="inline-flex items-center gap-2 hover:text-wsa-red"
            >
              <Phone className="h-5 w-5" aria-hidden />
              {PEDRO.phone}
            </a>
            <a
              href={PEDRO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-wsa-red"
            >
              <MessageCircle className="h-5 w-5" aria-hidden />
              {WHATSAPP_LABEL}
            </a>
            {[PEDRO.email].map(address => (
              <a
                key={address}
                href={`mailto:${address}`}
                className="inline-flex min-w-0 max-w-full items-center gap-2 hover:text-wsa-red"
              >
                <Mail className="h-5 w-5 shrink-0" aria-hidden />
                {/* A long address may wrap after the @ on a narrow phone, and never pushes the page sideways. */}
                <span className="min-w-0 [overflow-wrap:anywhere]">
                  {address.split("@")[0]}@<wbr />
                  {address.split("@")[1]}
                </span>
              </a>
            ))}
          </p>
        </section>
      </div>

      <VideoModal
        resource={
          playing
            ? {
                title: COPY[lang].podcast.title,
                videoId: PODCAST.youtubeId,
                url: PODCAST.youtubeUrl,
              }
            : null
        }
        onOpenChange={open => setPlaying(open)}
      />
    </div>
  );
}
