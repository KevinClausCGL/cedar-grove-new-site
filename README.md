# Cedar Grove Lodging Website

Next.js 14 (App Router) site with Tailwind CSS and a Cedar Grove–inspired design system: forest greens, cream whites, and refined typography.

## Design system

| Token | Usage |
|-------|--------|
| `forest` | Primary brand green (headers, CTAs, footer) |
| `cedar-*` | Neutral green scale for text and borders |
| `cream` | Page backgrounds |
| `bark` | Warm accent (available for highlights) |

Utility classes live in `app/globals.css` (`.btn-primary`, `.card`, `.eyebrow`, etc.).

## Images

Placeholder SVGs live in `public/images/`. Regenerate with `npm run generate:images`, then swap files for real Cedar Grove photography (keep paths in `lib/images.ts`, `lib/cabins.ts`, etc.).

## Getting started

```bash
npm install
npm run generate:images
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — serve production build
- `npm run lint` — ESLint
- `npm run generate:images` — regenerate placeholder assets in `public/images/`

Set `NEXT_PUBLIC_SITE_URL` in `.env.local` for production SEO (see `.env.example`).
