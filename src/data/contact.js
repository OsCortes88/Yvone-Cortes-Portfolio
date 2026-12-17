// Public values for the contact form. Secrets live in the Worker, never here.
// Separate from site.js because scripts/prerender.js runs that file in Node,
// where import.meta.env doesn't exist.

/** The Cloudflare Worker that emails the form. In dev: your local Worker. */
export const CONTACT_URL = import.meta.env.DEV
  ? "http://localhost:8787"
  : "https://yvone-contact.yvonec2020.workers.dev";

/** Turnstile (captcha) site key. In dev: Cloudflare's test key, always passes. */
export const TURNSTILE_SITE_KEY = import.meta.env.DEV
  ? "1x00000000000000000000AA"
  : "0x4AAAAAAG0roRAo36XGLPT-";
