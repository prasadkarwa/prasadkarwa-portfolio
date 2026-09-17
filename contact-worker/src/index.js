import { EmailMessage } from "cloudflare:email";

const TO = "prasad@happyfying.com";
const FROM = "hello@prasadkarwa.com";
const ALLOWED = [
  "https://www.prasadkarwa.com",
  "https://prasadkarwa.com",
  "https://prasad-karwa.pages.dev",
];

function isAllowedOrigin(origin) {
  return (
    ALLOWED.includes(origin) ||
    /^https:\/\/[a-z0-9-]+\.prasad-karwa\.pages\.dev$/.test(origin)
  );
}

function corsHeaders(origin) {
  const allow = isAllowedOrigin(origin) ? origin : ALLOWED[0];
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Accept",
    Vary: "Origin",
  };
}

function json(body, status, origin) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...corsHeaders(origin) },
  });
}

function encodeSubject(value) {
  if (/^[\x20-\x7E]+$/.test(value)) return value;
  const bytes = new TextEncoder().encode(value);
  let binary = "";
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return `=?UTF-8?B?${btoa(binary)}?=`;
}

function buildRaw({ replyTo, subject, text }) {
  return [
    `From: Prasad Karwa site <${FROM}>`,
    `To: ${TO}`,
    `Reply-To: ${replyTo}`,
    `Subject: ${encodeSubject(subject)}`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=UTF-8",
    "",
    text,
  ].join("\r\n");
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    if (request.method !== "POST") {
      return json({ ok: false, error: "Method not allowed" }, 405, origin);
    }

    let data;
    try {
      data = await request.json();
    } catch {
      return json({ ok: false, error: "Could not read the form." }, 400, origin);
    }

    if (String(data._honey || "").trim()) {
      return json({ ok: true }, 200, origin);
    }

    const name = String(data.name || "").trim();
    const email = String(data.email || "").trim();
    const phone = String(data.phone || "").trim();
    const brand = String(data.brand || "").trim();
    const need = String(data.need || "").trim();
    const message = String(data.message || "").trim();
    const phoneDigits = phone.replace(/\D/g, "");

    if (!name || !email || !phone || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || phoneDigits.length < 8) {
      return json({ ok: false, error: "Name, email, contact number and message are required." }, 400, origin);
    }

    const subject = `Website Lead - ${name} from ${brand || "website"}`;
    const text = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Brand: ${brand || "—"}`,
      `Need: ${need || "—"}`,
      "",
      "Message:",
      message,
    ].join("\n");

    try {
      await env.EMAIL.send(new EmailMessage(FROM, TO, buildRaw({ replyTo: email, subject, text })));
    } catch (error) {
      const detail = String(error?.message || error);
      const unverified = /verif/i.test(detail) || /destination/i.test(detail) || /not verified/i.test(detail);
      return json(
        {
          ok: false,
          error: unverified
            ? "Almost there: open the Cloudflare verification email sent to prasad@happyfying.com, click the link, then submit this form again. Check Spam if you do not see it."
            : `${detail} — or email prasad@happyfying.com directly.`,
        },
        502,
        origin
      );
    }

    return json(
      {
        ok: true,
        message: "Sent. You’ll see it in prasad@happyfying.com. I’ll reply if it’s a fit.",
      },
      200,
      origin
    );
  },
};
