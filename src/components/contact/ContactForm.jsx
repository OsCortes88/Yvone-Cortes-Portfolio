import { useEffect, useRef, useState } from "react";
import { Turnstile } from "@marsidev/react-turnstile";
import { TURNSTILE_SITE_KEY } from "../../data/contact";
import { focusRing } from "../../utils/projectHelpers";
import { sendContactMessage } from "../../utils/sendContactMessage";

// Keep in sync with TOPICS in the Worker, which rejects anything else
const TOPICS = ["Video editing", "Social content", "Hiring / role", "Just saying hi"];

const ERRORS = {
  captcha: "The spam check hasn't finished. Please complete it above, then send again.",
  send: "That didn't send. Please try again or reach me on LinkedIn.",
};

// The normal captcha is at least 300px wide, which overflows the card on small phones
const CAPTCHA_SIZE = window.matchMedia("(max-width: 399px)").matches ? "compact" : "flexible";

const labelClass = "flex min-w-0 flex-col gap-2 font-sans text-sm font-medium";
// text-base (16px): iOS Safari zooms the page when a smaller input gets focus.
// #8a86a8 border: 3:1 contrast, so the edges of the fields are visible.
const inputClass = `w-full rounded-lg border border-[#8a86a8] bg-paper p-3.5 text-base font-normal text-ink ${focusRing}`;
const cardClass = "rounded-2xl border border-line bg-white p-6 md:p-9";

/** Red star after a label. Hidden from screen readers, which already announce
 *  "required" from the input's own `required` attribute. */
const Star = () => (
  <span aria-hidden="true" className="text-red-700">
    {" "}*
  </span>
);

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const [error, setError] = useState(null); // a key of ERRORS
  const [turnstileToken, setTurnstileToken] = useState("");
  const turnstileRef = useRef(null);
  const sentRef = useRef(null);

  // The form (and the focused button) disappears on success, so move focus to
  // the confirmation. Screen readers then read it out.
  useEffect(() => {
    if (status === "sent") sentRef.current?.focus();
  }, [status]);

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === "sending") return; // ignore double clicks
    if (!turnstileToken) return setError("captcha");

    const fields = Object.fromEntries(new FormData(event.currentTarget));
    setError(null);
    setStatus("sending");
    try {
      await sendContactMessage({ ...fields, turnstileToken });
      setStatus("sent");
    } catch (err) {
      console.error(err);
      setStatus("idle");
      setError("send");
      // Each token only works once, so get a new one for the next try
      setTurnstileToken("");
      turnstileRef.current?.reset();
    }
  }

  if (status === "sent") {
    return (
      <div className={cardClass}>
        <h2 ref={sentRef} tabIndex={-1} className="text-4xl outline-none">
          Message sent!
        </h2>
        <p className="mt-3 text-ink-muted">Thanks for reaching out. I&apos;ll get back to you soon.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`flex flex-col gap-5 ${cardClass}`}>
      <p className="text-[13px] text-ink-muted">
        All fields are required
        <Star />
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className={labelClass}>
          <span>
            First name
            <Star />
          </span>
          <input name="firstName" required autoComplete="given-name" maxLength={80} className={inputClass} />
        </label>
        <label className={labelClass}>
          <span>
            Last name
            <Star />
          </span>
          <input name="lastName" required autoComplete="family-name" maxLength={80} className={inputClass} />
        </label>
      </div>

      <label className={labelClass}>
        <span>
          Email
          <Star />
        </span>
        <input type="email" name="email" required autoComplete="email" maxLength={254} className={inputClass} />
      </label>

      <fieldset>
        <legend className="mb-2.5 font-sans text-sm font-medium">
          What&apos;s this about?
          <Star />
        </legend>
        <div className="flex flex-wrap gap-2">
          {/* Real radios, visually hidden, so arrow keys and screen readers work */}
          {TOPICS.map((topic) => (
            <label key={topic} className="relative cursor-pointer">
              <input type="radio" name="topic" value={topic} required className="peer sr-only" />
              <span className="inline-flex min-h-11 items-center rounded-full border border-[#8a86a8] px-4 font-sans text-sm transition-colors hover:border-brand peer-checked:border-brand peer-checked:bg-[#eeeefa] peer-checked:text-brand peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand">
                {topic}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className={labelClass}>
        <span>
          Message
          <Star />
        </span>
        <textarea name="message" required rows={6} maxLength={5000} className={`${inputClass} resize-y`} />
      </label>

      <Turnstile
        className="max-sm:self-center"
        ref={turnstileRef}
        siteKey={TURNSTILE_SITE_KEY}
        onSuccess={(token) => {
          setTurnstileToken(token);
          setError((current) => (current === "captcha" ? null : current));
        }}
        onExpire={() => setTurnstileToken("")}
        options={{ theme: "light", size: CAPTCHA_SIZE }}
      />

      {error && (
        <p role="alert" className="text-sm text-red-700">
          {ERRORS[error]}
        </p>
      )}

      <button
        type="submit"
        aria-disabled={status === "sending"}
        className={`min-h-12 w-full cursor-pointer rounded-full sm:w-auto sm:self-start bg-brand px-8 font-sans font-semibold text-white transition-colors hover:bg-brand-hover aria-disabled:cursor-wait aria-disabled:opacity-70 ${focusRing}`}
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
