import { isAdmin, unauthorized } from "../../_lib/auth.js";
import { listMagnets } from "../../_lib/magnets.js";

export async function onRequestGet(context) {
  const { request, env } = context;
  if (!(await isAdmin(request, env))) return unauthorized();
  if (!env.DB) return Response.json({ ok: false, error: "Lead store is not configured." }, { status: 500 });

  const counts = await env.DB.prepare(
    "SELECT page_slug, COUNT(*) AS n FROM lead_submissions GROUP BY page_slug"
  ).all();
  const map = Object.fromEntries((counts.results || []).map((row) => [row.page_slug, row.n]));

  return Response.json({
    ok: true,
    pages: listMagnets().map((magnet) => ({
      slug: magnet.slug,
      title: magnet.title,
      path: magnet.path,
      count: map[magnet.slug] || 0,
    })),
  });
}
