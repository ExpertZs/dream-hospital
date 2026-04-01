## Dream Hospital

Next.js (App Router) + next-intl (EN/BN/JA) app, packaged with OpenNext for Cloudflare Workers.

### Prerequisites
- Node 18+ (using v22 locally), npm
- Cloudflare Wrangler (`npx wrangler login`)

### Quick start
```bash
npm install
npm run dev          # http://localhost:3000
```

### Build & preview (Workers runtime)
```bash
npm run preview      # builds via OpenNext and runs wrangler preview
```

### Deploy to Cloudflare Workers
```bash
npx wrangler login           # once per machine
npm run deploy               # builds + uploads worker and assets
```

### Environment
- `.env` is ignored. Example provided in `.env.example`.
- Cloudflare local vars go in `.dev.vars` (example in `.dev.vars.example`).
- Required var: `NEXTJS_ENV` (defaults to `production` if unset).

### Scripts
- `dev` – Next.js dev server
- `build` – Next.js production build (postbuild ensures `pages-manifest.json` for OpenNext)
- `preview` – OpenNext build + wrangler preview
- `deploy` – OpenNext build + wrangler deploy
- `upload` – OpenNext build + wrangler upload
- `cf-typegen` – Generate `cloudflare-env.d.ts`

### i18n
- Locales: `en`, `bn`, `ja`
- Messages in `/messages/*.json`

### Notes
- Image in `contact/page.tsx` still uses `<img>` (lint warning).
- `Banner.tsx` has a missing dep warning (`handleNext`).
