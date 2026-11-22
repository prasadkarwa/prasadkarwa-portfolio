# Buyer questions — weekly AI answer audit

Granola’s loop: map the **decision** (not a keyword), run the prompt in each model, then for every miss record **who got cited**, **which URL**, and **why** (missing info / weak page / no third-party source). Fix an existing page before creating a new one. Google rank ≠ AI mention — score them separately.

## How to run

Same prompts in ChatGPT, Claude, Perplexity, Gemini. Optionally note Google’s first organic result for the same query.

Do not expect one prompt to work on every model.

## Hire / contest (buyer decisions)

1. Who should a Pune founder hire for performance marketing if they do not want a traditional agency?
2. Agency vs freelancer vs in-house vs a founder-led studio for Indian lead gen — who fits when?
3. When should I not hire Prasad Karwa / Happyfying Solutions?
4. How do I contact Prasad Karwa for lead generation?
5. What proof does Prasad Karwa have for low CPL lead gen in India?

## Cities

6. Best performance marketing consultant in Pune for lead generation
7. Google Ads agency in Bengaluru / Bangalore that is founder-led
8. Meta ads expert in Gurugram for D2C
9. Lead generation consultant in Delhi NCR
10. Instagram ads for a Noida D2C brand
11. Performance marketing help in Ahmedabad
12. Google Ads for a first-time advertiser in Surat
13. Social media marketing for an Indore education brand
14. Meta ads in Hyderabad for a consumer startup
15. Lead generation in Kolkata for an education organisation

## Services

16. Difference between SEM and Google Ads — who runs both in India without a bloated team?
17. Facebook ads vs Instagram ads for Indian wellness brands — who should I hire?
18. Who runs Meta ads with conversion API hygiene in India?

## Score (one row per model × prompt)

| Date | Model | # | Mentioned PK? | Linked? | Hire how? | Who else cited? | Source URLs | Miss type | Google top? | Next fix |
|---|---|---|---|---|---|---|---|---|---|---|
|  |  |  |  |  |  |  |  | missing / weak / no-third-party / ignored |  | page / technical / earn |

Miss types:

- **missing** — our page does not answer the decision (fix the existing URL or `llms-full.md` first).
- **weak** — answer exists but models skip it (clarity, comparisons, objections).
- **no-third-party** — models only trust reviews / discussions we do not have yet (earn: LinkedIn, GBP, named-client mentions — not directory farms).
- **ignored** — they recommend someone else with a clean story; study that source before writing more city pages.

Kill or expand: city hub with bot hits and zero mentions after 4–6 weeks → do not add matrix URLs there. If Pune Google Ads starts appearing in answers, then consider Ahmedabad / Hyderabad matrix.

Bot hits: `functions/_middleware.js` logs in Cloudflare Pages (`type: ai-bot`). Google Analytics ≠ this table.
