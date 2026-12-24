import { isAdmin, unauthorized } from "../../_lib/auth.js";
import { getMagnet } from "../../_lib/magnets.js";

function csvEscape(value) {
  const text = String(value ?? "");
  if (/[",\n]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
  return text;
}

function istParts(iso) {
  const date = new Date(iso);
  const fmt = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
  const parts = Object.fromEntries(fmt.formatToParts(date).map((p) => [p.type, p.value]));
  return {
    date: `${parts.day}/${parts.month}/${parts.year}`,
    time: `${parts.hour}:${parts.minute}:${parts.second}`,
    stamp: `${parts.day}/${parts.month}/${parts.year} ${parts.hour}:${parts.minute}:${parts.second} IST`,
  };
}

export async function onRequestGet(context) {
  const { request, env } = context;
  if (!(await isAdmin(request, env))) return unauthorized();
  if (!env.DB) return Response.json({ ok: false, error: "Lead store is not configured." }, { status: 500 });

  const url = new URL(request.url);
  const slug = url.searchParams.get("page") || "";
  const magnet = getMagnet(slug);
  if (!magnet) return Response.json({ ok: false, error: "Unknown page." }, { status: 400 });

  const rows = await env.DB.prepare(
    `SELECT created_at, name, company, phone, email, wants_marketing
     FROM lead_submissions WHERE page_slug = ? ORDER BY created_at DESC`
  )
    .bind(slug)
    .all();

  const leads = (rows.results || []).map((row) => {
    const when = istParts(row.created_at);
    return {
      created_at: row.created_at,
      date: when.date,
      time: when.time,
      stamp: when.stamp,
      name: row.name,
      company: row.company,
      phone: row.phone,
      email: row.email,
      wants_marketing: row.wants_marketing,
    };
  });

  if (url.searchParams.get("format") === "csv") {
    const header = ["Date", "Time (IST)", "Name", "Company Name", "Contact Number", "Email", "Wants digital marketing"];
    const lines = [
      header.join(","),
      ...leads.map((row) =>
        [row.date, row.time, row.name, row.company, row.phone, row.email, row.wants_marketing]
          .map(csvEscape)
          .join(",")
      ),
    ];
    return new Response(lines.join("\n"), {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${magnet.slug}-leads.csv"`,
        "Cache-Control": "no-store",
      },
    });
  }

  return Response.json({ ok: true, page: magnet, leads });
}
