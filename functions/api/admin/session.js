import { isAdmin } from "../../_lib/auth.js";

export async function onRequestGet(context) {
  const ok = await isAdmin(context.request, context.env);
  return Response.json({ ok });
}
