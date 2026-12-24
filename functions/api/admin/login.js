import { makeSessionCookie, passwordOk } from "../../_lib/auth.js";

export async function onRequestPost(context) {
  const { request, env } = context;
  let data;
  try {
    data = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Could not read login." }, { status: 400 });
  }

  if (!passwordOk(env, String(data.password || ""))) {
    return Response.json({ ok: false, error: "Wrong password." }, { status: 401 });
  }

  return new Response(JSON.stringify({ ok: true }), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Set-Cookie": await makeSessionCookie(env, request),
    },
  });
}
