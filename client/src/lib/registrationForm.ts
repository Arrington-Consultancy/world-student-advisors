/**
 * The Website Registration Form: Tim Hunt's Pipedrive form, which replaces
 * the website's own sign-up form on /contact and on the Nigeria
 * postgraduate page.
 *
 * AUTHORITY. Tim Hunt's email of 14 November 2026 to Tom Arrington,
 * "Replace website and Nigeria landing page registration forms": "I have
 * tested the Pipedrive Website Registration Form and its automations.
 * Everything is working." He asked for every "Start Your Application" button
 * to lead to it (they all go to /contact) and for it to replace the form on
 * the Nigeria landing page, embedded in the page: "I want all these
 * registrations controlled through Pipedrive. The form assigns Claudia as
 * both Lead Owner and Source Owner and handles the staff notifications and
 * student acknowledgement." He first proposed the move on 28 October 2026;
 * Tom told him on 29 October what it means for the website, below. Tom
 * Arrington asked for the change on 14 November 2026.
 *
 * WHAT CHANGES. A registration now goes from the visitor's browser to
 * Pipedrive and never touches this server. Pipedrive creates the lead,
 * routes it to Claudia and sends the emails. The website no longer creates
 * a Student Portal account for these registrations: a Pipedrive form cannot.
 *
 * WHAT STAYS. A visitor who reaches /contact from a campaign link
 * (/contact?campaign=..., shared/campaignEnquiry.ts) still gets the website's
 * own form, because those enquiries are routed to that campaign's own
 * recipients and the Pipedrive form routes everything to Claudia. That keeps
 * any Speak to Juliet link already circulated, and the Sarkin Fulani draft
 * page's hand-off, working as before.
 *
 * GOOGLE ADS. The website's own form reported the "Submit lead form"
 * conversion after the server saved the lead. A Pipedrive form cannot, so
 * /contact/thank-you does it, once per arrival, as Juliet's thank-you page
 * does: Tim's form needs to send the student there after a successful
 * submission (its redirect setting in Pipedrive).
 *
 * REVISED 20 DECEMBER 2026. Tim Hunt's email of that date to Tom Arrington,
 * "WSA Website and Claudia's Landing Page: New Registration Form": "We have
 * spent considerable time this weekend improving and testing the WSA
 * registration form and associated Pipedrive automations. The revised form
 * is now ready for website deployment. Please replace the existing
 * Pipedrive registration form in both locations: 1. Main WSA website
 * registration page. 2. Claudia's personal landing page." So /contact and
 * /speak-to-claudia embed his form of 20 December (REGISTRATION_FORM_URL).
 *
 * THE NIGERIA PAGE WAS NOT ONE OF THE TWO HE NAMED, so it kept his form of
 * 14 November (ORIGINAL_REGISTRATION_FORM_URL). He had not yet approved the
 * new form: "Please let me know once both pages have been updated so that I
 * can undertake the final live tests before approving the new form. This
 * revised form will become our Gold Standard for all WSA landing pages."
 *
 * THE ORIGINAL FORM IS GONE (22 DECEMBER 2026). On that date Pipedrive
 * answered "The form you are looking for doesn't exist" for the form of
 * 14 November (its address returned 404), and the Nigeria page was showing
 * that message where the form should be. Every other Pipedrive form on the
 * site still answered. So the Nigeria page now embeds the revised form
 * too, and no page embeds the original.
 *
 * WHAT HE ASKED TO BE KEPT on 20 December, and where each one lives:
 *  - "The existing Google Ads tracking arrangements, including wbraid,
 *    gbraid and gclid, are preserved." They do not depend on which form is
 *    embedded: client/src/lib/adClickIds.ts hands the click IDs to every
 *    Pipedrive form on the site. They reach Pipedrive only if the form has
 *    hidden fields named gclid, gbraid and wbraid, which is set on the form
 *    in Pipedrive, not here. Read on 22 December 2026, the revised form's
 *    own published definition has those three hidden fields, each filled
 *    from a JavaScript variable of the same name.
 *  - "The existing registration confirmation page is retained."
 *    /contact/thank-you is unchanged. Read on 22 December 2026, the revised
 *    form's own published definition sends the student there after a
 *    successful submission.
 *  - "Claudia's WhatsApp number is displayed correctly as +44 7341 905
 *    979": FIRST_CONTACT below and client/src/lib/speakToClaudia.ts.
 *  - "The original embed code is retained as a backup":
 *    ORIGINAL_REGISTRATION_FORM_URL below.
 */
import { reportSignupConversion } from "./googleAdsConversion";

/** Tim Hunt's revised form, 20 December 2026, exactly as he sent it. */
export const REGISTRATION_FORM_URL =
  "https://webforms.pipedrive.com/f/6FCGCDPyHvrRVv46h4R7PYk50MMABsPCxZTJSC0gkVtplQPrBqvO52LnaWa14g6ZNh";

/**
 * Tim Hunt's original form, 14 November 2026, exactly as he sent it. Kept
 * as the backup he asked for on 20 December 2026 ("The original embed code
 * is retained as a backup").
 *
 * DO NOT EMBED IT AS IT STANDS. On 22 December 2026 Pipedrive answered "The
 * form you are looking for doesn't exist" for this address, so a page that
 * embeds it shows that message and takes no registrations. It is a record
 * of the code he sent, and a way back only if Tim Hunt confirms the form is
 * in Pipedrive again. No page embeds it. The original embed code in full,
 * in the same shape as the one he sent on 20 December:
 *
 *   <div class="pipedriveWebForms" data-pd-webforms="https://webforms.pipedrive.com/f/ctvQhNxYDb7IJn9tWaOdddYbPkg4UqRGmkTf7T91AfKENzMr8pOcVbBKsWgerujteP"><script src="https://webforms.pipedrive.com/f/loader"></script></div>
 */
export const ORIGINAL_REGISTRATION_FORM_URL =
  "https://webforms.pipedrive.com/f/ctvQhNxYDb7IJn9tWaOdddYbPkg4UqRGmkTf7T91AfKENzMr8pOcVbBKsWgerujteP";

/** Where Tim's form should send the student after a successful submission. */
export const REGISTRATION_THANK_YOU_PATH = "/contact/thank-you";

/** Claudia makes first contact with every registration (Tim Hunt, 14 November 2026). */
export const FIRST_CONTACT = Object.freeze({
  name: "Claudia",
  whatsapp: "+44 7341 905 979",
  whatsappDigits: "447341905979",
});

export const REGISTRATION_THANK_YOU = Object.freeze({
  eyebrow: "Registration received",
  headline: "Thank you. We have your details.",
  body: "Claudia from our team will be in touch with you shortly. You will also receive an email confirming that we have your registration.",
  sooner: "Would you like to talk sooner?",
  whatsappCta: "Message Claudia on WhatsApp",
  whatsappMessage: "Hello Claudia, I have just registered on the WSA website.",
  library: "Explore the Student Support Library while you wait",
  stories: "Read our Student Success Stories",
});

const SESSION_KEY = "wsa_registration_form_conversion_reported";

export type ThankYouConversionOutcome = "reported" | "already-reported" | "not-an-arrival" | "unavailable";

/** The browser's own account of how this page load happened. */
function navigationType(): string {
  try {
    const entry = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    return entry?.type ?? "navigate";
  } catch {
    return "navigate";
  }
}

/**
 * Reports the site's established Google Ads "Submit lead form" conversion
 * for a student who has just arrived from Tim's form: once per browser
 * session, and never for a reload or a back/forward return. Without
 * analytics consent the Google tag is not loaded and nothing is sent.
 */
export function reportRegistrationConversionOnce(): ThankYouConversionOutcome {
  if (typeof window === "undefined") return "unavailable";

  const type = navigationType();
  if (type === "reload" || type === "back_forward") return "not-an-arrival";

  try {
    const storage = window.sessionStorage;
    if (storage.getItem(SESSION_KEY)) return "already-reported";
    storage.setItem(SESSION_KEY, new Date().toISOString());
  } catch {
    // Storage unavailable: report anyway rather than lose a real
    // registration. The reload check above still applies.
  }

  void reportSignupConversion();
  return "reported";
}
