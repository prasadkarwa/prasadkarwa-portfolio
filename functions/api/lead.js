import { getMagnet } from "../_lib/magnets.js";

function clean(value, max = 180) {
  return String(value || "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

function validEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function onRequestPost(context) {
  const { request, env } = context;
  if (!env.DB) {
    return Response.json({ ok: false, error: "Lead store is not configured." }, { status: 500 });
  }

  let data;
  try {
    data = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Could not read the form." }, { status: 400 });
  }

  if (clean(data._honey)) {
    return Response.json({ ok: true, thanks: "/" });
  }

  const magnet = getMagnet(clean(data.page, 80));
  if (!magnet) {
    return Response.json({ ok: false, error: "Unknown download page." }, { status: 400 });
  }

  const name = clean(data.name, 120);
  const company = clean(data.company, 160);
  const phone = clean(data.phone, 40);
  const email = clean(data.email, 160).toLowerCase();
  const wants = clean(data.wants_marketing, 8).toLowerCase();

  if (!name || !company || !phone || !email) {
    return Response.json({ ok: false, error: "Name, company, contact number and email are required." }, { status: 400 });
  }
  if (!validEmail(email)) {
    return Response.json({ ok: false, error: "Please add a valid email." }, { status: 400 });
  }
  if (phone.replace(/\D/g, "").length < 8) {
    return Response.json({ ok: false, error: "Please add a valid contact number." }, { status: 400 });
  }
  if (wants !== "yes" && wants !== "no") {
    return Response.json({ ok: false, error: "Please choose Yes or No for digital marketing help." }, { status: 400 });
  }

  const id = crypto.randomUUID();
  const token = crypto.randomUUID();
  const created = new Date().toISOString();
  const ua = (request.headers.get("user-agent") || "").slice(0, 300);
  const ip = request.headers.get("cf-connecting-ip") || "";

  await env.DB.prepare(
    `INSERT INTO lead_submissions
      (id, page_slug, created_at, name, company, phone, email, wants_marketing, download_token, user_agent, ip)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(id, magnet.slug, created, name, company, phone, email, wants, token, ua, ip)
    .run();

  return Response.json({
    ok: true,
    thanks: `${magnet.thanksPath}?t=${encodeURIComponent(token)}`,
  });
}
