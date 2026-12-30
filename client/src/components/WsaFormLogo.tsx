/**
 * The WSA logo in a white box above an adviser's form.
 *
 * Tim Hunt, 30 December 2026: "I added the logo onto the forms, could this be
 * seen on the Landing pages?" His picture shows the logo with "Your Future is
 * Our Mission" under it, in a white box above the form.
 *
 * Pipedrive shows a form's logo only when the form is opened on its own. Its
 * loader asks for the embedded version of the form, and that version leaves
 * the logo out (checked the same day), so nothing set in Pipedrive can bring
 * it onto these pages. The site draws it instead, from its own logo file and
 * the strapline as text.
 */
export const FORM_STRAPLINE = "Your Future is Our Mission";

export default function WsaFormLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded-lg border border-gray-200 bg-white px-5 py-5 text-center ${className}`}>
      <img
        src="/manus-storage/wsa_logo_beb199d6.png"
        alt="World Student Advisors"
        width={1366}
        height={325}
        className="mx-auto h-auto w-full max-w-sm"
      />
      <p className="pt-3 text-lg italic leading-snug text-gray-900 sm:text-xl">{FORM_STRAPLINE}</p>
    </div>
  );
}
