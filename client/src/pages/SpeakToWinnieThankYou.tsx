import { Link } from "wouter";
import { ArrowUpRight, Check } from "lucide-react";
import {
  COPY,
  PAGE_PATH,
  PORTRAIT,
  SUCCESS_STORIES_PATH,
  WINNIE,
} from "@/lib/speakToWinnie";

/**
 * Where Winnie's Pipedrive form can send a student once they have submitted
 * it. Tim Hunt, 28 November 2026: he would prefer every landing page to have
 * its own thank-you page. Built with her page so her form never borrows
 * another counsellor's, as Pedro's once did.
 *
 * It captures nothing: no form, no fields, no call to Pipedrive or to this
 * server. Noindex, linked from nowhere.
 */
export default function SpeakToWinnieThankYou() {
  const t = COPY.thankYou;

  return (
    <main className="min-h-screen bg-[#f5f4ef] pt-20 lg:pt-24">
      <div className="mx-auto grid w-full max-w-5xl items-start gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-14 lg:py-16">
        <div className="min-w-0">
          <p className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.14em] text-wsa-red sm:text-[13px]">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-700 text-white">
              <Check className="h-3.5 w-3.5" aria-hidden />
            </span>
            {t.eyebrow}
          </p>
          <h1 className="mt-4 text-3xl font-bold leading-[1.1] tracking-tight text-wsa-navy sm:text-4xl lg:text-5xl">
            {t.headline}
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-gray-800">
            {t.body}
          </p>

          <div className="mt-8 max-w-2xl border-t border-wsa-navy/15 pt-6">
            <p className="text-base font-semibold text-wsa-navy">{t.sooner}</p>
            <a
              href={WINNIE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-[3rem] items-center justify-center gap-2 rounded-lg bg-emerald-700 px-5 py-3 text-base font-semibold text-white transition hover:bg-emerald-800"
            >
              {COPY.hero.whatsappCta}
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden />
            </a>
            <p className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[15px] font-semibold text-emerald-800">
              <a
                href={WINNIE.phoneHref}
                className="whitespace-nowrap underline underline-offset-4"
              >
                {WINNIE.phone}
              </a>
              <a
                href={`mailto:${WINNIE.email}`}
                className="min-w-0 underline underline-offset-4 [overflow-wrap:anywhere]"
              >
                {WINNIE.email.split("@")[0]}@<wbr />
                {WINNIE.email.split("@")[1]}
              </a>
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-2 text-base sm:flex-row sm:flex-wrap sm:gap-x-6">
            <Link
              href={PAGE_PATH}
              className="font-semibold text-emerald-800 underline underline-offset-4"
            >
              {t.back}
            </Link>
            <Link
              href={SUCCESS_STORIES_PATH}
              className="font-semibold text-emerald-800 underline underline-offset-4"
            >
              {COPY.counsellor.storiesCta}
            </Link>
          </div>
        </div>

        <figure className="mx-auto w-full max-w-[16rem] min-w-0">
          <div className="aspect-[392/426] overflow-hidden rounded-t-[999px] bg-[#e2e2e2]">
            <img
              src={PORTRAIT.src}
              alt={PORTRAIT.alt}
              width={PORTRAIT.width}
              height={PORTRAIT.height}
              className="h-full w-full object-cover object-[50%_8%]"
            />
          </div>
          <figcaption className="rounded-b-lg bg-wsa-navy px-4 py-3 text-white">
            <span className="block text-lg font-semibold">{WINNIE.name}</span>
            <span className="mt-0.5 block text-sm text-white/90">
              {WINNIE.role}
            </span>
          </figcaption>
        </figure>
      </div>
    </main>
  );
}
