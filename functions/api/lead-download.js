import { getMagnet } from "../_lib/magnets.js";

export async function onRequestGet(context) {
  const { request, env } = context;
  const token = new URL(request.url).searchParams.get("t") || "";
  if (!token || !env.DB || !env.FILES) {
    return new Response("Download link is invalid.", { status: 400 });
  }

  const row = await env.DB.prepare(
    "SELECT page_slug FROM lead_submissions WHERE download_token = ?"
  )
    .bind(token)
    .first();

  if (!row) {
    return new Response("Download link is invalid or expired.", { status: 404 });
  }

  const magnet = getMagnet(row.page_slug);
  if (!magnet) {
    return new Response("File not found.", { status: 404 });
  }

  const object = await env.FILES.get(magnet.r2Key);
  if (!object) {
    return new Response("File is not available yet.", { status: 404 });
  }

  const headers = new Headers();
  object.writeHttpMetadata(headers);
  headers.set("Content-Type", "application/pdf");
  headers.set("Content-Disposition", `attachment; filename="${magnet.filename}"`);
  headers.set("Cache-Control", "private, no-store");
  return new Response(object.body, { headers });
}
