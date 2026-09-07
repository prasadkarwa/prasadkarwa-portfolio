# Prasad Karwa — Portfolio

Personal site for Prasad Karwa, founder of [Happyfying Solutions](https://happyfying.com/). Built as a static Vite app for **Cloudflare Pages**.

## Local

```bash
npm install
npm run dev
```

## Cloudflare Pages

In the Cloudflare dashboard → Workers & Pages → Create → Pages → Connect git (or Direct Upload of `dist`).

| Setting | Value |
| --- | --- |
| Framework preset | Vite |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node version | `20` or later |

CLI deploy (after `npx wrangler login`):

```bash
npm run pages:deploy
```

Replace `prasad-karwa` in `package.json` / `wrangler.jsonc` if your Pages project name is different.

## Replace placeholders

Search the site for dimension labels (`900 × 1200`, `1600 × 1000`, etc.). Swap those blocks with real photos. Suggested files:

| Asset | Size | Where |
| --- | --- | --- |
| Portrait | 900 × 1200 | Hero |
| Studio / candid | 1200 × 1500 | About |
| Art of Living still | 1600 × 1000 | Case study 01 |
| Habuild still | 1400 × 900 | Case study 02 |
| FaceTone still | 1400 × 900 | Case study 03 |
| Creator portraits | 600 × 600 | Creators |
| Creator collab | 1000 × 1400 | Case study 04 |
| Yoga / teaching | 1400 × 900 | Beyond the ads |

PDFs in `public/` are copied from the originals you added to this folder.

## Contact form

The form posts to [FormSubmit](https://formsubmit.co/) at `prasad@happyfying.com`. **The first submission sends a confirmation email — approve it once**, then leads arrive automatically. Subject line is `Website Lead - {name} from {brand}`.

