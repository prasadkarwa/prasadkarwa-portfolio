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

export async function onRequestGet() {
  return Response.json({
    ok: true,
    tracked: BOTS,
    note: "Matching User-Agents are logged as { type: 'ai-bot', bot, path, t } in Cloudflare Pages logs (wrangler pages deployment tail). Weekly: count by path, especially /ai/*.md and city pages.",
    prompts: "https://www.prasadkarwa.com/ai/ — buyer questions live in the repo at prompts/ai-buyer-questions.md",
  });
}
