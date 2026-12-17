import { CONTACT_URL } from "../data/contact";

/** Sends the contact form to the Worker. Throws if it wasn't accepted. */
export async function sendContactMessage(fields) {
  const response = await fetch(CONTACT_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(fields),
    // Don't leave someone on "Sending…" forever on a bad connection
    signal: AbortSignal.timeout(15_000),
  });
  // fetch only throws on network errors, so a 403 or 500 has to be checked for
  if (!response.ok) throw new Error(`Contact Worker responded ${response.status}`);
}
