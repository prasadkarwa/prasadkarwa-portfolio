const WORKER = "https://prasad-karwa-contact.prasad-e49.workers.dev";
const NEXT = "https://www.prasadkarwa.com/?sent=1#contact";

export async function onRequestPost(context) {
  const { request } = context;
  const wantsHtml = (request.headers.get("accept") || "").includes("text/html");
  const origin = new URL(request.url).origin;

  let payload;
  const type = request.headers.get("content-type") || "";
  try {
    if (type.includes("application/json")) {
      payload = await request.json();
    } else {
      payload = Object.fromEntries((await request.formData()).entries());
    }
  } catch {
    return wantsHtml
      ? Response.redirect("https://www.prasadkarwa.com/?sent=0#contact", 303)
      : Response.json({ ok: false, error: "Could not read the form." }, { status: 400 });
  }

  const forwarded = await fetch(WORKER, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Origin: origin,
    },
    body: JSON.stringify(payload),
  });

  const data = await forwarded.json().catch(() => ({ ok: false, error: "Could not send." }));

  if (wantsHtml) {
    return Response.redirect(data.ok ? NEXT : "https://www.prasadkarwa.com/?sent=0#contact", 303);
  }

  return Response.json(data, { status: forwarded.status });
}
