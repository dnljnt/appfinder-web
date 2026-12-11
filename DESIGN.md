# DESIGN.md: AppFinder

Source of truth for how AppFinder looks. Read it before any UI task. Behavior,
data and security rules are in `AGENTS.md`.

## Direction

**Subject.** People who know what they need but not the app's name. The job of
the interface is to take them from one typed sentence to a confident choice in a
few seconds.

**Style.** Clean, minimal, modern. Cool off-white page, white surfaces, one
restrained blue, Geist type. Light theme only for the MVP.

**The one memorable thing.** The search field. It is large, generous and has a
clear focus state, with a big tight headline above it on Home. Everything else
stays quiet.

**What keeps it from looking generic.**

- Results are rows separated by hairlines, not a grid of identical shadowed boxes.
- Corner radius changes with the role of the element.
- Blue is used only for the primary action, focus, active filters and matched words.
- The type scale has strong contrast between headline, name and meta text.
- Shadows exist only on things that float (drawer, popover).

## Palette

| Token | Hex | Use |
|---|---|---|
| paper | `#F7F8FA` | Page background |
| surface | `#FFFFFF` | Search field, row hover, drawer, popovers |
| ink | `#1C2027` | Main text |
| ink-muted | `#5B6472` | Meta text, snippet secondary info |
| line | `#E3E6EB` | Hairline dividers and decorative borders |
| line-strong | `#8A93A1` | Borders of controls (inputs, checkboxes). Meets 3:1 |
| blue | `#2B4ACB` | Primary button, focus ring, links, active filter |
| blue-tint | `#E8EDFC` | Matched-word highlight, hover on secondary buttons, icon fallback |
| error | `#B42318` | Error text and error borders |

Rules:

- Exactly one filled blue button per screen (`Cari`). Other buttons are secondary.
- Matched words in a snippet get a `blue-tint` background and semibold weight.
  Do not color the text blue.
- No gradients, no glow, no tinted shadows.
- Check contrast before adding any new color pair. Text must reach 4.5:1.

### shadcn/ui variable mapping

Put this in `globals.css` and adjust the value format to the shadcn version in
the repo. The default shadcn look is generic, so restyle components to match
this file instead of using them as they come.

```css
:root {
  --background: #F7F8FA;
  --foreground: #1C2027;
  --card: #FFFFFF;
  --card-foreground: #1C2027;
  --popover: #FFFFFF;
  --popover-foreground: #1C2027;
  --primary: #2B4ACB;
  --primary-foreground: #FFFFFF;
  --secondary: #FFFFFF;
  --secondary-foreground: #1C2027;
  --muted: #EEF0F4;
  --muted-foreground: #5B6472;
  --accent: #E8EDFC;
  --accent-foreground: #1C2027;
  --destructive: #B42318;
  --border: #E3E6EB;
  --input: #8A93A1;
  --ring: #2B4ACB;
  --radius: 0.5rem;
}
```

## Typography

**Geist only**, loaded with `next/font`. Do not use Inter. Use tabular figures
(`font-variant-numeric: tabular-nums`) for rating, installs, price and totals.

| Role | Size / line height | Weight | Notes |
|---|---|---|---|
| Display (Home headline) | 48 / 52, mobile 34 / 38 | 600 | Tracking -0.035em |
| Title (results summary) | 24 / 30 | 600 | Tracking -0.02em |
| Search input, Home | 20 / 28 | 400 | |
| Search input, Results | 16 / 24 | 400 | Never below 16px (prevents iOS zoom) |
| App name | 17 / 24 | 600 | One line, truncate |
| Body (snippet) | 15 / 24 | 400 | Two lines max |
| Meta (rating, installs, category) | 13 / 18 | 500 | `ink-muted` |
| Label (filters, buttons) | 14 / 20 | 500 | |

Rules:

- Sentence case everywhere. No all caps, no letter-spaced labels.
- Do not accent a single word in a headline with another color or style.
- Keep line length under 70 characters.
- Use typographic quotes in copy: “catat pengeluaran harian”.

## Shape and depth

| Element | Radius |
|---|---|
| App icon | 22% of its size |
| Search field | 14px |
| Buttons, inputs, checkboxes | 8px |
| Store badge | 6px |
| Mobile drawer (top corners) | 16px |
| Matched-word highlight | 3px |

- Spacing uses a 4px base. Rows have 20px vertical padding.
- Rows have no shadow and no box. A 1px `line` divider separates them.
- Shadows only on overlays: `0 8px 24px rgba(28, 32, 39, 0.12)`.
- Containers: Home column 720px max. Results page 1120px max, with a 240px
  filter column and a list column up to 760px.

## Layout

Text is left-aligned. Home content sits in a 720px column.

Home:

```
AppFinder (logo, small, top left)


  Tidak tahu nama aplikasinya?
  Ceritakan saja kebutuhanmu.

  ┌─────────────────────────────────────────────┐
  │ catat pengeluaran harian…          [ Cari ] │
  └─────────────────────────────────────────────┘

  Contoh kebutuhan
  catat pengeluaran harian      scan dokumen jadi pdf
  budget tracker                offline map for hiking
  ...                           ...

                                    Kebijakan privasi
```

Results, desktop:

```
AppFinder   ┌────────────────────────────────────────┐
            │ catat pengeluaran harian      [ Cari ] │
            └────────────────────────────────────────┘

Kategori        87 aplikasi untuk “catat pengeluaran harian”
[ ] Keuangan    [Gratis ×] [Play Store ×]            Hapus semua
[ ] Produktivitas  ─────────────────────────────────────────────
Harga           ┌────┐  Nama aplikasi                  [ Buka di toko ]
( ) Semua       │icon│  [Play Store] Keuangan ★ 4,7  5.000+ unduhan
( ) Gratis      └────┘  Catat pengeluaran dan pemasukan harian …
Sumber                  Gratis
( ) Semua       ─────────────────────────────────────────────
...             (rows continue, then pagination)
```

Results, 360px: filters move into a bottom drawer opened by a `Filter` button
next to the search field. The action button drops below the snippet. Price sits
under the meta line.

## Components

### Search field

- Home: 64px tall, 2px `line-strong` border, `surface` background. The `Cari`
  button sits inside the field on the right.
- Focus: border and ring become `blue`. The ring is 2px with a 2px offset and is
  always visible.
- Results: 48px tall, same behavior.
- Empty submit: show `Tulis kebutuhanmu dulu` under the field in `error` color,
  linked with `aria-describedby`. Make no request.
- Max 200 characters.

### Example queries (Home and empty state)

Plain text buttons in `ink-muted` laid out in two columns (one on mobile). Hover
underlines the text and turns it `blue`. They are not pills and not cards.

### Result card (`AppCard`)

A row, not a box. The PRD calls these cards in the style of an app store. Each
one is a store-listing style row. Confirm this reading with the product owner.

- Icon 56px with 22% radius, lazy loaded, with the app name as alt text. If it
  fails to load, show a `blue-tint` square with the first letter of the name
  (22px, weight 600).
- Name: 17 / 24 semibold, one line, a link to `store_url`.
- Meta line, 13 / 18 `ink-muted`, items separated by 12px gaps only (no middle
  dots, no slashes):
  1. Store badge: text only, 1px `line` border, 6px radius, 12px text. Neutral.
     Never use Google or Apple brand colors.
  2. Category.
  3. Rating: a 14px filled Lucide `Star` in `ink` and `4,7`. Without rating, the
     text `Belum ada rating`.
  4. `5.000.000+ unduhan`, only when installs exist.
- Snippet: 15 / 24, two lines maximum (backend limits it to 160 characters).
  Matched `<b>` words get weight 600 and a `blue-tint` background with 2px
  horizontal padding.
- Price: `Gratis` or the price, 14 / 20 semibold, `ink`. Desktop: right column.
  Mobile: under the meta line.
- Action: secondary button `Buka di toko` with a 14px `ExternalLink` icon, 40px
  tall (44px on mobile). Give it an accessible name that includes the app name.
- Hover: row background becomes `surface` and the divider stays. No lift, no
  scale, no shadow.

### Filters

- Kategori: checkboxes with counts from `/api/kategori`. Show 8, then
  `Tampilkan semua` to expand.
- Harga: radio group `Semua`, `Gratis`, `Berbayar`.
- Sumber: radio group `Semua`, `Play Store`, `App Store`.
- Active filters appear above the list as removable chips (1px `line` border,
  `X` icon) with `Hapus semua` as a text button.
- Mobile drawer ends with a button `Tampilkan hasil`.

### Pagination

`Sebelumnya`, a window of page numbers, `Berikutnya`. The current page has
`aria-current="page"`. Above or beside it: `Menampilkan 11 sampai 20 dari 87
aplikasi`. Touch targets are at least 44px on mobile.

### Footer and privacy page

- Footer on every page: one line, 13 / 18 `ink-muted`, with a single text link
  `Kebijakan privasi`. A 1px `line` divider sits above it. No columns, no social
  icons.
- `/privasi` is a plain text page in a 720px column: a Title heading, 15 / 24
  body, short sections. The text comes from the product owner.

### States

| State | Design |
|---|---|
| Loading | Six skeleton rows with the same geometry as `AppCard` (square icon, three text lines). Color `muted`. `aria-busy="true"` on the list |
| Empty | Title `Belum ada aplikasi yang cocok`, body `Coba kata yang lebih umum atau hapus filter.`, three example queries, and `Hapus filter` when filters are active |
| Error | Title `Pencarian tidak bisa dimuat`, body `Periksa koneksimu, lalu coba lagi.`, button `Coba lagi`. Query and filters stay filled |
| Rate limited | `Terlalu banyak pencarian. Coba lagi dalam {n} detik.` |

Empty and error states are plain text blocks with no illustration and no icon.
Errors never apologize and always say what to do next.

## Motion

- The only motion that starts by itself: the Home placeholder cycles through the
  example queries. With `prefers-reduced-motion`, show the first example and stop.
- Motion that answers an action is fine: 150ms color and border transitions, the
  drawer sliding in, filter chips appearing.
- Skeletons use a slow opacity pulse, and nothing when reduced motion is on.
- No entrance animations, no scroll reveals, no hover lifts.

## Icons

Lucide, stroke width 1.75, sizes 16 (inline) and 20 (buttons). Only these carry
meaning: `Search`, `SlidersHorizontal`, `Star`, `ExternalLink`, `ChevronLeft`,
`ChevronRight`, `X`, `Check`. No decorative icons and no emoji.

## Copy

Plain Indonesian, sentence case, active voice. One name per action everywhere.

| Where | Text |
|---|---|
| Home headline | Tidak tahu nama aplikasinya? Ceritakan saja kebutuhanmu. |
| Search button | Cari |
| Search label (visually hidden) | Kebutuhanmu |
| Empty query | Tulis kebutuhanmu dulu |
| Results summary | 87 aplikasi untuk “catat pengeluaran harian” |
| Store link | Buka di toko |
| Free price | Gratis |
| No rating | Belum ada rating |
| Filter button (mobile) | Filter |
| Clear filters | Hapus filter |
| Retry | Coba lagi |
| Footer | Kebijakan privasi |

Home example queries (six, starting set): catat pengeluaran harian, scan dokumen
jadi pdf, bagi tagihan makan bareng, budget tracker, offline map for hiking,
belajar bahasa inggris. Change them only with the product owner.

## Do not

- Indigo or violet accents, gradients, glassmorphism, glow.
- Inter, Roboto or Arial. No monospace face for small labels.
- A grid of identical rounded cards with the same soft shadow.
- All-caps eyebrow labels above headings, or meta strings joined with middle dots.
- Numbered markers (01, 02, 03) unless the content is a real sequence.
- A centered hero with three feature cards, or any marketing section.
- Arrows appended to button text, sparkle icons, emoji icons.
- Fade-and-slide entrances on sections, hover lift on rows.

## Quality floor

Before calling a screen done, check:

- Works from 360px with no sideways scroll.
- Visible keyboard focus on every interactive element and a logical tab order.
- Text contrast reaches WCAG AA, and control borders reach 3:1.
- `prefers-reduced-motion` is respected.
- Result updates are announced (`aria-live="polite"`).
- Compare the screen against this file. Remove one decorative thing you added.