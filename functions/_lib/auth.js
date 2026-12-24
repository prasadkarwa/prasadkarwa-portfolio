const COOKIE = "pk_admin";
const MAX_AGE = 60 * 60 * 24 * 14;

function encoder() {
  return new TextEncoder();
}

async function hmac(secret, value) {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, encoder().encode(value));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function timingSafeEqual(a, b) {
  const left = encoder().encode(String(a));
  const right = encoder().encode(String(b));
  if (left.length !== right.length) return false;
  let out = 0;
  for (let i = 0; i < left.length; i += 1) out |= left[i] ^ right[i];
  return out === 0;
}

export function readCookie(request, name = COOKIE) {
  const raw = request.headers.get("Cookie") || "";
  const parts = raw.split(";").map((p) => p.trim());
  for (const part of parts) {
    if (part.startsWith(`${name}=`)) return decodeURIComponent(part.slice(name.length + 1));
  }
  return "";
}

export async function makeSessionCookie(env, request) {
  const secret = env.ADMIN_SESSION_SECRET;
  if (!secret) throw new Error("ADMIN_SESSION_SECRET missing");
  const exp = String(Date.now() + MAX_AGE * 1000);
  const sig = await hmac(secret, exp);
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return `${COOKIE}=${encodeURIComponent(`${exp}.${sig}`)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${MAX_AGE}${secure}`;
}

export function clearSessionCookie(request) {
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return `${COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`;
}

export async function isAdmin(request, env) {
  const secret = env.ADMIN_SESSION_SECRET;
  if (!secret) return false;
  const token = readCookie(request);
  const [exp, sig] = token.split(".");
  if (!exp || !sig) return false;
  if (Number(exp) < Date.now()) return false;
  const expected = await hmac(secret, exp);
  return timingSafeEqual(sig, expected);
}

export function passwordOk(env, password) {
  if (!env.ADMIN_PASSWORD) return false;
  return timingSafeEqual(password, env.ADMIN_PASSWORD);
}

export function unauthorized() {
  return Response.json({ ok: false, error: "Sign in required." }, { status: 401 });
}
