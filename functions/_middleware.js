const BOTS = [
  "GPTBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Anthropic-AI",
  "PerplexityBot",
  "Google-Extended",
  "Bytespider",
  "CCBot",
  "GoogleOther",
  "meta-externalagent",
];

export async function onRequest(context) {
  const ua = context.request.headers.get("user-agent") || "";
  const bot = BOTS.find((name) => ua.toLowerCase().includes(name.toLowerCase()));
  if (bot) {
    const url = new URL(context.request.url);
    console.log(
      JSON.stringify({
        type: "ai-bot",
        bot,
        path: url.pathname,
        t: new Date().toISOString(),
      })
    );
  }
  return context.next();
}
