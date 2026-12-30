import { useEffect, useId, useState } from "react";
import { Link } from "wouter";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import PipedriveFormEmbed from "@/components/PipedriveFormEmbed";
import WsaFormLogo from "@/components/WsaFormLogo";
import {
  BOOKS,
  COPY,
  ELDAH_PHOTO,
  FORM_ANCHOR,
  KENYA_FLAG_SRC,
  PORTRAIT,
  SUCCESS_STORIES_PATH,
  WINNIE,
  WINNIE_FORM_URL,
  type Topic,
} from "@/lib/speakToWinnie";

/**
 * Speak to Winnie, the Kenya page, laid out as Tim Hunt's mock-up of 15
 * December 2026 has it. On a laptop the two lists of questions are shown in
 * full; on a phone each is a list of headings that open one at a time, as
 * his phone version shows. The wording is in client/src/lib/speakToWinnie.ts.
 */

const WRAP = "mx-auto w-full max-w-6xl px-4 sm:px-6";
const EYEBROW =
  "text-xs font-bold uppercase tracking-[0.14em] text-wsa-red sm:text-[13px]";
const H2 =
  "mt-3 text-3xl font-bold leading-tight tracking-tight text-wsa-navy sm:text-4xl";
const TEXT_LINK =
  "inline-flex items-center gap-1 font-semibold text-emerald-800 underline underline-offset-4 hover:text-emerald-900";
const BUTTON =
  "inline-flex min-h-[3rem] items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-3 text-base font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wsa-navy";

/** True once the screen is laptop width, where the lists are shown in full. */
function useIsWide(): boolean {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const query = window.matchMedia("(min-width: 1024px)");
    const update = () => setWide(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return wide;
}

/**
 * A list of headings with their answers. The answer's visibility is decided
 * by CSS (always shown from laptop width), so the page reads correctly
 * before any script runs; the script only adds the phone's open and close.
 */
function TopicList({
  items,
  openFirst = false,
}: {
  items: ReadonlyArray<Topic>;
  openFirst?: boolean;
}) {
  const [open, setOpen] = useState<number | null>(openFirst ? 0 : null);
  const wide = useIsWide();
  const baseId = useId();

  return (
    <div className="mt-6 border-t border-wsa-navy/20">
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `${baseId}-panel-${i}`;
        return (
          <div key={item.title} className="border-b border-wsa-navy/20 py-4">
            <h3 className="text-lg font-semibold text-wsa-navy sm:text-xl">
              {wide ? (
                item.title
              ) : (
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  {item.title}
                  {isOpen ? (
                    <Minus
                      className="h-5 w-5 shrink-0 text-emerald-700 lg:hidden"
                      aria-hidden
                    />
                  ) : (
                    <Plus
                      className="h-5 w-5 shrink-0 text-emerald-700 lg:hidden"
                      aria-hidden
                    />
                  )}
                </button>
              )}
            </h3>
            <p
              id={panelId}
              className={`mt-2 max-w-4xl text-base leading-relaxed text-gray-800 ${
                isOpen ? "" : "hidden lg:block"
              }`}
            >
              {item.question && (
                <strong className="font-semibold text-wsa-navy">
                  {item.question}{" "}
                </strong>
              )}
              {item.body}
            </p>
          </div>
        );
      })}
    </div>
  );
}

function WhatsAppButton() {
  return (
    <a
      href={WINNIE.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      className={BUTTON}
    >
      {COPY.hero.whatsappCta}
      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden />
    </a>
  );
}

function PhoneAndEmail() {
  return (
    <p className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[15px] font-semibold text-emerald-800">
      <a
        href={WINNIE.phoneHref}
        className="whitespace-nowrap underline underline-offset-4 hover:text-emerald-900"
      >
        {WINNIE.phone}
      </a>
      <a
        href={`mailto:${WINNIE.email}`}
        className="min-w-0 underline underline-offset-4 [overflow-wrap:anywhere] hover:text-emerald-900"
      >
        {/* A long address may wrap after the @ on a narrow phone. */}
        {WINNIE.email.split("@")[0]}@<wbr />
        {WINNIE.email.split("@")[1]}
      </a>
    </p>
  );
}

export default function SpeakToWinnie() {
  const c = COPY;

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-[#f5f4ef] pt-20 lg:pt-24">
        <div
          className={`${WRAP} grid items-center gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:gap-14 lg:py-14`}
        >
          <div className="min-w-0">
            {/* Tim Hunt, 15 December 2026: "can you add a Kenya flag". His
                mock-up's flag was there but too small to notice, so it is
                now the size it is on Juliet's and Madalitso's pages. */}
            <p className={`flex items-center gap-3 ${EYEBROW}`}>
              <img
                src={KENYA_FLAG_SRC}
                alt=""
                width={40}
                height={30}
                className="h-[1.875rem] w-10 shrink-0 rounded-[3px] border border-black/10 object-cover"
              />
              {c.hero.eyebrow}
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-[1.06] tracking-tight text-wsa-navy sm:text-5xl lg:text-6xl">
              {c.hero.headline}{" "}
              <span className="block text-emerald-700">
                {c.hero.headlineAccent}
              </span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-wsa-navy sm:text-xl">
              {c.hero.lead}
            </p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray-800">
              {c.hero.support}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <WhatsAppButton />
              <a href={`#${FORM_ANCHOR}`} className={TEXT_LINK}>
                {c.hero.formCta}
              </a>
            </div>
            <PhoneAndEmail />
          </div>

          <figure className="mx-auto w-full max-w-[24rem] min-w-0">
            <div className="aspect-[392/426] overflow-hidden rounded-t-[999px] bg-[#e2e2e2]">
              <img
                src={PORTRAIT.src}
                alt={PORTRAIT.alt}
                width={PORTRAIT.width}
                height={PORTRAIT.height}
                className="h-full w-full object-cover object-[50%_8%]"
              />
            </div>
            <figcaption className="rounded-b-lg bg-wsa-navy px-5 py-4 text-white">
              <span className="block text-xl font-semibold">{WINNIE.name}</span>
              <span className="mt-0.5 block text-[15px] text-white/90">
                {WINNIE.role}
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* What are you interested in? */}
      <section className={`${WRAP} py-12 lg:py-14`}>
        <p className={EYEBROW}>{c.interests.eyebrow}</p>
        <h2 className={H2}>{c.interests.heading}</h2>
        <TopicList items={c.interests.items} openFirst />
      </section>

      {/* Meet Winnie */}
      <section className="bg-[#e6f4ef]">
        <div
          className={`${WRAP} grid items-start gap-8 py-12 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-16 lg:py-14`}
        >
          <div className="min-w-0">
            <p className={EYEBROW}>{c.meet.eyebrow}</p>
            <h2 className={H2}>{c.meet.heading}</h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-gray-800 sm:text-[17px]">
              {c.meet.body}
            </p>
            <a
              href={WINNIE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-4 ${TEXT_LINK}`}
            >
              {c.meet.cta}
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden />
            </a>
          </div>
          <img
            src={BOOKS.src}
            alt={BOOKS.alt}
            width={BOOKS.width}
            height={BOOKS.height}
            loading="lazy"
            className="mx-auto h-auto w-full max-w-[20rem] rounded-xl lg:mt-2"
          />
        </div>
      </section>

      {/* Before you apply */}
      <section className={`${WRAP} py-12 lg:py-14`}>
        <p className={EYEBROW}>{c.questions.eyebrow}</p>
        <h2 className={H2}>{c.questions.heading}</h2>
        <TopicList items={c.questions.items} />
      </section>

      {/* When should I start? */}
      <section className="bg-wsa-navy text-white">
        <div className={`${WRAP} py-12 lg:py-14`}>
          <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            {c.timeline.heading}
          </h2>
          <p className="mt-4 max-w-4xl text-base leading-relaxed text-white/90 sm:text-[17px]">
            {c.timeline.intro}
          </p>
          <ol className="mt-8 grid gap-x-5 gap-y-6 sm:grid-cols-2 lg:grid-cols-5">
            {c.timeline.steps.map((step, i) => (
              <li
                key={step.title}
                className="border-t-2 border-emerald-300 pt-4"
              >
                <h3 className="text-base font-semibold text-emerald-300 sm:text-[17px]">
                  {/* A real space, so a screen reader says "01 Plan". */}
                  <span className="mr-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>{" "}
                  {step.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-white/90">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Eldah */}
      <section className={`${WRAP} py-12 lg:py-14`}>
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:gap-8">
          <img
            src={ELDAH_PHOTO.src}
            alt={ELDAH_PHOTO.alt}
            width={ELDAH_PHOTO.width}
            height={ELDAH_PHOTO.height}
            loading="lazy"
            className="h-24 w-24 shrink-0 rounded-2xl object-cover object-top sm:h-28 sm:w-28"
          />
          <div className="min-w-0">
            <p className={EYEBROW}>{c.counsellor.eyebrow}</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-wsa-navy">
              {c.counsellor.name}
            </h2>
            <p className="mt-3 max-w-4xl text-base leading-relaxed text-gray-800 sm:text-[17px]">
              {c.counsellor.body}
            </p>
            <Link href={SUCCESS_STORIES_PATH} className={`mt-3 ${TEXT_LINK}`}>
              {c.counsellor.storiesCta}
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* Tim's own Pipedrive form, exactly as supplied. It shows its own title. */}
      <section id={FORM_ANCHOR} className="scroll-mt-24 bg-[#f5f4ef]">
        <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 lg:py-14">
          <h2 className="sr-only">{c.form.heading}</h2>
          <WsaFormLogo className="mb-6" />
          <PipedriveFormEmbed
            embedUrl={WINNIE_FORM_URL}
            privacyLine={c.form.privacy}
          />
        </div>
      </section>

      {/* Prefer to talk first? */}
      <section className="bg-[#e6f4ef]">
        <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 lg:py-14">
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-wsa-navy sm:text-4xl">
            {c.closing.heading}
          </h2>
          <div className="mt-5">
            <WhatsAppButton />
          </div>
          <PhoneAndEmail />
          <p className="mt-3 text-base text-gray-800">{c.closing.note}</p>
        </div>
      </section>
    </div>
  );
}
