const TOPICS = ["Video editing", "Social content", "Hiring / role", "Just saying hi"];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY = 20_000;

/** Trim, cap the length, and flatten line breaks so a name can't span lines. */
const oneLine = (value, max) =>
  String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max);

async function passedTurnstile(token, ip, env) {
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret: env.TURNSTILE_SECRET, response: token, remoteip: ip }),
  });
  const result = await response.json();
  return result.success === true;
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") ?? "";
    if (!env.ALLOWED_ORIGINS.split(",").includes(origin)) {
      return new Response("Forbidden", { status: 403 });
    }

    const cors = { "Access-Control-Allow-Origin": origin, Vary: "Origin" };
    const reply = (status, body) => Response.json(body, { status, headers: cors });

    // The browser asks permission before it sends JSON to another domain
    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          ...cors,
          "Access-Control-Allow-Methods": "POST",
          "Access-Control-Allow-Headers": "Content-Type",
        },
      });
    }
    if (request.method !== "POST") return reply(405, { error: "method_not_allowed" });

    try {
      // 1. Slow down repeat senders
      const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
      const { success: underLimit } = await env.LIMITER.limit({ key: ip });
      if (!underLimit) return reply(429, { error: "too_many_requests" });

      // 2. Read and check the fields. Never trust the browser's validation.
      const raw = await request.text();
      if (raw.length > MAX_BODY) return reply(413, { error: "too_large" });

      let data;
      try {
        data = JSON.parse(raw);
      } catch {
        return reply(400, { error: "invalid_json" });
      }

      const firstName = oneLine(data?.firstName, 80);
      const lastName = oneLine(data?.lastName, 80);
      const email = oneLine(data?.email, 254);
      const topic = data?.topic;
      const message = String(data?.message ?? "").trim().slice(0, 5000);
      const valid =
        firstName && lastName && message && EMAIL_PATTERN.test(email) && TOPICS.includes(topic);
      if (!valid) return reply(400, { error: "invalid_fields" });

      // 3. Confirm the captcha was really solved
      const token = String(data?.turnstileToken ?? "");
      if (!token || !(await passedTurnstile(token, ip, env))) {
        return reply(403, { error: "captcha_failed" });
      }

      // 4. Send. Plain text only, so nobody can inject HTML into the email.
      await env.EMAIL.send({
        to: env.CONTACT_TO,
        from: { email: env.FROM_EMAIL, name: "Portfolio Contact Form" },
        replyTo: email,
        subject: `${topic} - ${firstName} ${lastName}`,
        text: `Subject: ${topic}\nFrom: ${email}\n\n${message}`,
      });
      return reply(200, { ok: true });
    } catch (error) {
      // Log the reason for us, keep it vague for the visitor
      console.error("contact form failed", error?.code ?? "", error?.message);
      return reply(500, { error: "send_failed" });
    }
  },
};
