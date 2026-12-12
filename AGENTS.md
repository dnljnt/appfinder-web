# AppFinder Frontend

AppFinder is a mobile app search engine. Users describe what they need in
Indonesian or English (for example "catat pengeluaran harian" or "offline map
for hiking") and get matching apps from the Play Store and App Store.

## Scope of this repo

- This repo is the **web frontend only** (Next.js).
- The search backend (Python FastAPI) lives in a separate repo owned by someone
  else. Never implement, fake or modify backend logic here.
- **Visuals live in `DESIGN.md`.** Read it before any UI work. If this file and
  `DESIGN.md` disagree about look and feel, `DESIGN.md` wins. For behavior,
  data and security, this file wins.
- If something is not covered by either file, ask instead of guessing.

## Stack

- Next.js App Router, React, TypeScript
- Tailwind CSS, shadcn/ui, Lucide React
- Zod for validating URL params and backend responses
- Motion (`motion/react`) for animation inside pages, and React `<ViewTransition>`
  for route transitions

## Commands

Use the package manager the repo already uses (check the lockfile).

```bash
npm run dev     # local development
npm run lint
npm run build
```

Environment (server-only, never prefixed with `NEXT_PUBLIC_`):

```bash
SEARCH_API_URL=   # base URL of the FastAPI search service
```

## Target structure

If the repo already differs, follow the repo.

```
src/
  app/
    layout.tsx
    page.tsx              # Home
    cari/page.tsx         # Results (server component)
    privasi/page.tsx      # Short privacy policy
  components/
    ui/                   # shadcn/ui primitives, restyled per DESIGN.md
    search/               # SearchField, ExampleQueries, Filters, AppCard,
                          # Pagination, ResultStates
  lib/
    api/search.ts         # backend client, server-only
    schemas.ts            # Zod schemas; derive types with z.infer
    format.ts             # rating, number and price formatting
```

## Screens

1. **Home (`/`)**: logo, one search field, six clickable example queries.
2. **Results (`/cari`)**: search field on top, filters on the side (a drawer on
   narrow screens), list of app cards, pagination.
3. **Privacy (`/privasi`)**: a short privacy policy page, linked from a footer
   (`Kebijakan privasi`) that appears on every page. The text comes from the
   product owner. The route name is our choice, so change it if the team prefers.
4. Result states: loading (skeleton), empty, error.

There is no app detail page. Every card links straight to the store page.

## Backend contract (frontend view)

The Next.js **server** calls the backend. The browser never sees the backend
URL. Do not call it from client components.

| Endpoint | Use |
|---|---|
| `GET /api/search` | Search and rank apps |
| `GET /api/kategori` | Category list with document counts, for the filter |

`/api/search` parameters: `q` (required, 1 to 200 chars), `kategori` (repeatable),
`harga` (`semua` | `gratis` | `berbayar`), `sumber` (`semua` | `play` |
`appstore`), `hal` (from 1), `ukuran` (1 to 20, we use 10).

Response fields: `query`, `total`, `hal`, `ukuran`, `versi_korpus`, `waktu_ms`,
and `hasil[]` with `doc_id`, `nama`, `sumber` (`Play Store` | `App Store`),
`kategori`, `rating` (can be empty), `installs` (Play Store only, can be empty),
`harga`, `gratis`, `icon_url`, `store_url`, `cuplikan`, `skor`.

Errors: `400` invalid parameters, `429` rate limited (`Retry-After` header),
`503` service not ready, `500` unexpected.

- The `model` parameter (`tfidf`, `bm25`, `bm25_rating`) exists for evaluation
  only. Never expose model selection in the UI. The default is `bm25_rating`.
  A hidden `model` query string for evaluation is a Should item in the PRD, so
  build it only when explicitly requested.
- Validate every backend response with Zod before rendering.
- Request timeout is 5 seconds.

## Search behavior

- Enter or the `Cari` button starts the search.
- Query is trimmed, 1 to 200 characters. Empty query shows `Tulis kebutuhanmu dulu`
  under the field and makes no request.
- Results URL: `/cari?q=...&kategori=...&harga=...&sumber=...&hal=...`.
  Repeat `kategori` for multiple categories. The URL holds everything needed to
  reproduce the page, so opening it in another browser shows the same results.
- Validate `searchParams` with Zod. Invalid or unknown values fall back to
  defaults. Category values must exist in `/api/kategori`.
- Changing a filter updates the URL and the results without a full page reload,
  and resets `hal` to 1.
- 10 results per page, with the total count shown. A page beyond the last valid
  page redirects to the last valid one.
- Render results in the order the backend returns them. Never re-sort, merge or
  hide items on the client (apps without a rating must still appear).
- On failure show the error state with `Coba lagi`. Keep the query and filters.
  On `429`, say how many seconds to wait using `Retry-After`.

## Result card

Show: app icon (fallback to the first letter of the name), name, store badge,
rating, installs when available, category, price or `Gratis`, description
snippet, and a `Buka di toko` link.

- Icons load lazily (`loading="lazy"`) and use the app name as alt text. If an
  icon fails to load, show the first letter of the name. Icons come from store
  CDNs, so configure `next/image` remote patterns (or use a plain `<img>`) and
  allow those hosts in the CSP `img-src`. Icon hosts in the data:
  `is1-ssl.mzstatic.com` (App Store) and `play-lh.googleusercontent.com`
  (Play Store). Store links go to `apps.apple.com` and `play.google.com`.
- Rating uses a decimal comma (4,7). If there is no rating, show
  `Belum ada rating`. Never show 0.
- Installs are shown exactly as the backend sends them (for example
  `5.000.000+`). App Store apps have no installs, so show nothing.
- The same app name in both stores appears as two separate cards, each with its
  store badge.
- `Buka di toko` and the app name open `store_url` in a new tab with
  `rel="noopener noreferrer"`.

## Security and privacy

- Backend URL and keys stay in server code only.
- The snippet (`cuplikan`) may contain only `<b>` tags from the server. Render it
  by splitting on `<b>` and `</b>` into plain text and `<strong>` elements. Never
  use `dangerouslySetInnerHTML` for any store-provided text.
- Treat all store text (names, descriptions) as untrusted. React escapes it, so
  keep it that way.
- Set security headers in `next.config` (or middleware): `Content-Security-Policy`,
  `X-Content-Type-Options: nosniff` and `Referrer-Policy`. The CSP must allow the
  icon hosts in `img-src`. HTTPS only.
- No accounts, cookies, trackers or analytics unless explicitly requested.

## Accessibility

- WCAG 2.1 AA, full keyboard use, visible focus.
- The search field has a real label. Input font size is at least 16px.
- Announce result changes to screen readers with `aria-live="polite"`.
- Layout works from 360px width.

## Animation

- The full list of effects, spring presets and timings is in the Motion section
  of `DESIGN.md`. Do not invent new effects.
- Keep spring presets in `src/lib/motion.ts` and reuse them.
- Animate only `transform` and `opacity`. Never animate width, height, top or
  left. Use the `layout` prop for reflow.
- Keep animation code in small client components. Server components stay
  server components.
- Respect reduced motion: `MotionConfig reducedMotion="user"` plus the CSS rule
  for view transitions in `DESIGN.md`.
- Route transitions use React `<ViewTransition>`. It needs React 19.3 or newer
  (Next.js 16.4 or newer). On an older version, set
  `experimental: { viewTransition: true }` in `next.config`. Check the guide at
  https://nextjs.org/docs/app/guides/view-transitions before writing it.
- Check Motion behavior against the official Motion docs (motion.dev) instead
  of guessing the API.

## Performance and browser support

- Target LCP of 2.5 seconds or less on the results page over 4G.
- Server-render the results page. Lazy-load icons. Load only the Geist weights
  in use (400, 500, 600) and the Latin subset.
- Support the two latest versions of Chrome, Safari, Firefox and Edge.

## Language

All UI text is Indonesian, in sentence case. Exact strings are listed in
`DESIGN.md`. Code, comments and commit messages are in English.

## Code rules

- Follow existing project conventions and reuse components.
- Keep components small and focused. Prefer server components, and add
  `"use client"` only where interaction needs it.
- Use TypeScript types. Do not use `any` unless necessary. Derive types from Zod
  schemas instead of writing duplicates.
- Do not create fake backend functionality or fake API routes.
- Use mock data only when explicitly requested, and keep it in `src/lib/mock/`,
  never inside route handlers.
- Do not modify unrelated files.
- Do not install dependencies without a clear reason.
- Do not rewrite working code unnecessarily.
- Render overlays (drawers, sheets, popovers) through a portal to `document.body`,
  never inside the sticky header, which uses `backdrop-filter`.
- Do not set `h-full` on `<html>`. The page background lives on `body` with
  `background-repeat: no-repeat` and a solid color fallback.
- Run lint and build after significant changes.
- Report changed files and any remaining issues briefly.

## Skills

If `.agents/skills/` exists, use the `frontend-design` skill for UI work and the
web quality skills for accessibility and performance review. Skills support
`DESIGN.md`. They never override it.

## Not in this MVP (build only when asked)

- Anonymous analytics: query, result count, click to store (`POST /api/events`).
  Should item in the PRD.
- Hidden model comparison mode. Should item.
- English interface and "similar apps". Could items.
- Accounts, favorites, history, reviews, admin panel, ads. Out of scope.
- Deploy pipeline, health check and server logging are outside this file.
  Confirm with the team who owns them for the web service.

## Open decisions

Not final yet. Use the default below, keep it easy to change, and do not build
anything around it.

| Topic | Default for now |
|---|---|
| Category names | The data mixes English (App Store) and Indonesian (Play Store) names for the same topic, for example `Finance` (312) and `Keuangan` (98). Until the team decides, show names as the backend sends them. A proposed grouping is in `kategori-map.json` and is not wired in. Send and compare category values exactly as `/api/kategori` returns them. One value has a trailing space (`Alat `), so trim only for display |
| Games category | 184 App Store docs are `Games`, and 22 Play Store docs use game genres (Arcade, Aksi, Simulasi, Teka-teki, Balapan, Kasual). Show whatever the backend returns |
| Price format and currency | Show `Gratis` when `gratis` is true. Play Store prices are Rupiah. App Store prices mix two scales: values under 1000 look like US dollars (0.99, 2.99) and values from 1000 up look like Rupiah (19000, 999000). Default is a heuristic: Rupiah for Play Store or `harga` of 1000 and above, dollars otherwise. Keep it in one function in `format.ts` and ask the data owner for a currency field |
| App Store data is from 2017 | Leave room in the layout for a data date notice. Do not invent the wording |
| Same name in both stores | Two cards (see Result card) |