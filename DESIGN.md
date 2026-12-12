# DESIGN.md: AppFinder (v3, modern blue)

Source of truth for how AppFinder looks. Read it before any UI task. Behavior,
data and security rules are in `AGENTS.md`.

## Direction

**Subject.** People who know what they need but not the app's name. The job of
the interface is to take them from one typed sentence to a confident choice in a
few seconds.

**Style.** Modern and rich, not sparse. A soft blue-tinted page, white rounded
cards with thin blue-gray borders, one deep blue hero panel, pill-shaped
controls, big app icons. Blue is the primary color and is used with confidence
(gradient buttons, blue price pills, blue active chips). Light theme only for
the MVP.

**What we take from the references.**

- From the dark job app: a deep rounded hero panel with a glow and a faint grid,
  a headline where one phrase switches to an italic serif, and glass pills
  floating around the hero.
- From the shop app: a pale blue page wash, white bordered cards with large
  radius, blue pill badges for price, pill filter buttons with chevrons, a
  filled blue active state, and a compact grid that fills the screen.

**Density rule.** Whitespace is a tool, not a default. Sections are separated by
24 to 32px, cards by 16px. No area of the screen larger than about 200px stays
empty on desktop.

**Brand rule.** No third-party logos or real app icons in decoration. Floating
pills use category words and Lucide icons only. Real app icons appear only in
search results.

## Palette

| Token | Hex | Use |
|---|---|---|
| page | `#F3F7FF` | Base page color (the wash below sits on top) |
| surface | `#FFFFFF` | Cards, filter card, search field in hero, drawer |
| ink | `#0F1B3D` | Main text (deep navy) |
| ink-muted | `#5A6785` | Meta text, labels |
| line | `#DCE5F7` | Card borders, dividers |
| line-strong | `#7C8AAE` | Borders of checkboxes and radios (3:1 on white) |
| blue | `#2B63F0` | Links, focus ring, active outline |
| blue-grad | `#2F69F2` to `#2255D8` | Primary buttons, active chips, icon tiles |
| blue-deep | `#1B3FB8` | Text on blue-tint, hover on primary |
| blue-tint | `#E3ECFF` | Price pill, store badge, field fill in header, matched-word highlight |
| blue-soft | `#C9D8FB` | Hover border on cards |
| navy | `#0B1A4A` | Start of the hero gradient |
| star | `#F5A524` | Star icon only (the rating number stays `ink`) |
| error | `#D70015` | Error text |

Gradients (the only ones allowed):

```css
/* page wash */
body {
  background:
    radial-gradient(700px 320px at 85% -40px, rgba(43, 99, 240, 0.18), transparent),
    linear-gradient(180deg, #E8F0FF 0%, #F3F7FF 360px, #F6F8FF 100%);
}

/* hero panel */
.hero {
  background:
    radial-gradient(520px 300px at 85% 15%, rgba(120, 160, 255, 0.45), transparent),
    linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px) 0 0 / 32px 32px,
    linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px) 0 0 / 32px 32px,
    linear-gradient(135deg, #0B1A4A 0%, #14339C 55%, #2B63F0 100%);
}

/* results banner */
.banner { background: linear-gradient(120deg, #2255D8 0%, #2F69F2 60%, #5C8DFF 100%); }

/* primary button, active chip, icon tile */
.blue-grad { background: linear-gradient(180deg, #2F69F2, #2255D8); }
```

Rules:

- Blue gradient is reserved for actions, active states and icon tiles. Never
  use it on large text blocks.
- No purple or violet. No other gradients. No colored shadows except the card
  hover shadow below.
- White text only on `blue-grad`, `navy` hero or banner. Check contrast before
  adding a color pair (4.5:1 for text, 3:1 for text of 24px or larger).

### shadcn/ui variable mapping

Put this in `globals.css` and adjust the value format to the shadcn version in
the repo. Restyle components to match this file instead of using shadcn defaults.

```css
:root {
  --background: #F3F7FF;
  --foreground: #0F1B3D;
  --card: #FFFFFF;
  --card-foreground: #0F1B3D;
  --popover: #FFFFFF;
  --popover-foreground: #0F1B3D;
  --primary: #2B63F0;
  --primary-foreground: #FFFFFF;
  --secondary: #E3ECFF;
  --secondary-foreground: #1B3FB8;
  --muted: #E8EEFC;
  --muted-foreground: #5A6785;
  --accent: #E3ECFF;
  --accent-foreground: #1B3FB8;
  --destructive: #D70015;
  --border: #DCE5F7;
  --input: #7C8AAE;
  --ring: #2B63F0;
  --radius: 1rem;
}
```

## Typography

**Geist** for everything, plus **Instrument Serif italic** for accent phrases
only. Both load with `next/font` (Geist weights 400, 500, 600; Instrument Serif
italic 400, Latin subset). Use tabular figures (`font-variant-numeric:
tabular-nums`) for rating, installs, price and totals.

| Role | Size / line height | Font | Notes |
|---|---|---|---|
| Hero line 1 | 52 / 56, mobile 34 / 38 | Geist 600 | White, tracking -0.03em |
| Hero line 2 | 56 / 56, mobile 36 / 38 | Instrument Serif italic | Color `#BCD0FF` |
| Banner count | 36 / 40, mobile 26 / 30 | Geist 600 | White |
| Banner query | 28 / 34, mobile 20 / 26 | Instrument Serif italic | White |
| Search input, hero | 18 / 24 | Geist 400 | |
| Search input, header | 16 / 24 | Geist 400 | Never below 16px |
| Card title (example card) | 17 / 24 | Geist 600 | |
| App name | 17 / 24 | Geist 600 | One line, truncate |
| Body (snippet) | 14 / 20 | Geist 400 | Two lines max, `ink-muted` |
| Meta | 14 / 20 | Geist 400 | |
| Label (filter titles, buttons) | 14 / 20 | Geist 600 | |
| Footer | 13 / 18 | Geist 400 | `ink-muted` |

Rules:

- The serif is used for the hero second line and the banner query only. Nowhere
  else.
- Sentence case everywhere. No all caps, no letter-spaced labels.
- Use typographic quotes in copy: “catat pengeluaran harian”.

## Shape and depth

| Element | Radius |
|---|---|
| Hero panel | 36px |
| Results banner | 28px |
| Cards (app, example, filter, empty state) | 24px |
| Buttons, chips, search field, badges | Fully rounded (pill) |
| App icon | 22% of its size |
| Icon tile in example cards | 14px |
| Bottom drawer (top corners) | 28px |

- Cards: `surface` fill, 1px `line` border, no shadow at rest.
- Card hover: border becomes `blue-soft`, shadow `0 8px 24px rgba(43, 99, 240, 0.12)`,
  and the card rises 2px with a spring (see Motion). Nothing larger.
- Floating glass pills in the hero: fill `rgba(255,255,255,0.12)`, 1px border
  `rgba(255,255,255,0.28)`, `backdrop-filter: blur(8px)`.
- The sticky Results header is `surface` at 80% with a backdrop blur and a 1px
  `line` bottom border.
- Use `backdrop-filter` only on these two things (the hero pills and the sticky
  header). It is costly on low-end Android phones.
- Spacing uses a 4px base. Page padding 24px (16px on mobile). Gap between
  sections 24 to 32px. Gap between cards 16px.
- Container: 1200px max.

## Layout

Home (desktop):

```
[A] AppFinder                                                 (header, 72px)

╭───────────────────────────────────────────────────────────────────────╮
│  (navy to blue gradient, glow, faint grid)                            │
│                                                                       │
│  Tidak tahu nama aplikasinya?                  ( Keuangan )           │
│  Ceritakan saja kebutuhanmu.   (serif italic)       ( Peta offline )  │
│                                           ( Scan dokumen )            │
│  ┌─────────────────────────────────────┐        ( Belajar bahasa )    │
│  │ (search) catat pengeluaran… [ Cari ]│   ( Kesehatan ) ( Foto&video )│
│  └─────────────────────────────────────┘     (glass pills, tilted)     │
╰───────────────────────────────────────────────────────────────────────╯

Coba contoh kebutuhan
┌─────────────────────┐ ┌─────────────────────┐ ┌─────────────────────┐
│ [icon] catat        │ │ [icon] scan dokumen │ │ [icon] bagi tagihan │
│ pengeluaran harian ↗│ │ jadi pdf          ↗ │ │ makan bareng      ↗ │
└─────────────────────┘ └─────────────────────┘ └─────────────────────┘
┌─────────────────────┐ ┌─────────────────────┐ ┌─────────────────────┐
│ [icon] budget       │ │ [icon] offline map  │ │ [icon] belajar      │
│ tracker           ↗ │ │ for hiking        ↗ │ │ bahasa inggris    ↗ │
└─────────────────────┘ └─────────────────────┘ └─────────────────────┘

                       Kebijakan privasi                (footer)
```

Results (desktop):

```
[A] AppFinder   ( search ) catat pengeluaran harian   [ Cari ]   (sticky)

╭──────────────────────────────────────────────────────────────────────╮
│ 87 aplikasi                                       (blue gradient)    │
│ untuk “catat pengeluaran harian”   (serif italic)                    │
╰──────────────────────────────────────────────────────────────────────╯

┌─ Filter ──────────┐  [Gratis ×] [Play Store ×]            Hapus semua
│ Harga             │  ┌──────────────────────┐ ┌──────────────────────┐
│ (Semua)(Gratis)(Berbayar)  │ [icon] Nama aplikasi │ │ [icon] Nama aplikasi │
│ Sumber            │  │ (Play Store) Keuangan │ │ (App Store) Keuangan │
│ (Semua)(Play)(App)│  │ ★ 4,7   5.000+ unduhan│ │ ★ 4,5                │
│ Kategori          │  │ Catat pengeluaran dan │ │ Track your daily ... │
│ (Keuangan)(Pendidikan)(Alat)│ │ (Gratis)  [Buka di toko]│ │ ($2,99) [Buka di toko]│
│ (Foto & video) ...│  └──────────────────────┘ └──────────────────────┘
│ Lihat semua       │  (two columns, then pagination)
└───────────────────┘
```

Results (360px): the search field sits under the logo. Under it a horizontal
scroll row of pills: `Filter` (with a count of active filters), `Harga ▾`,
`Sumber ▾`, `Kategori ▾`. Each opens the bottom drawer at that section. Cards are
one column. The banner shrinks to a compact version.

## Components

### Header

Home: logo only, transparent, 72px. Results: sticky, a three-column grid
`grid-template-columns: 1fr minmax(0, 640px) 1fr`. The logo sits in the left
column, the search field sits alone in the middle column so it is centered on the
page and on the container, and the right column stays empty (reserved). Do not
place the search next to the logo. Below 768px the header has two rows: the logo
row, then the search field at full width.

The logo is a 36px blue-grad rounded square with a white Lucide `Search` icon,
followed by the word AppFinder (Geist 600, 18px).

### Hero (Home)

- A rounded panel (36px) with the `.hero` background, 48px padding (24px on
  mobile). Two columns on desktop: text and search on the left, floating pills
  on the right.
- Line 1 `Tidak tahu nama aplikasinya?` in white. Line 2 `Ceritakan saja
  kebutuhanmu.` in the serif italic.
- The search field sits below, 64px tall.
- The floating pills area is decorative: `aria-hidden="true"`, not clickable, hidden
  below 1024px.

### Floating glass pills

Six pills with a Lucide icon and a word: `Keuangan` (Wallet), `Peta offline`
(Map), `Scan dokumen` (ScanLine), `Belajar bahasa` (Languages), `Kesehatan`
(HeartPulse), `Foto & video` (Camera). Rotate each between -8 and 8 degrees and
overlap them loosely. A soft blurred blue orb sits behind them. Never use brand
names or logos.

### Search field

- Hero: a white pill, 64px tall, `Search` icon on the left, `Cari` button on the
  right (blue-grad pill, 44px, white text).
- Header: a pill filled with `blue-tint`, 48px tall, same button at 36px.
- Focus: exactly one outline. In the hero a 4px ring of `rgba(255,255,255,0.35)`.
  In the header the fill turns `surface`, with a 1px `blue` border and a 4px ring
  of `blue` at 15%.
- Empty submit: `Tulis kebutuhanmu dulu` under the field. On the hero use
  `#FFD1D6` text (contrast on navy). In the header use `error`. Make no request.
- Max 200 characters. The placeholder starts with an Indonesian example.

### Example cards (Home) and suggestions (empty state)

- Six cards in a 3 by 2 grid (2 by 3 on tablets, one column on 360px). Gap 16px.
- Each card: `surface`, 1px `line` border, 24px radius, 20px padding, minimum
  height 148px. Top row: a 44px rounded tile (14px radius) in blue-grad with a
  20px white Lucide icon on the left, and an `ArrowUpRight` icon (18px,
  `ink-muted`) on the right. Below: the example sentence in 17 / 24 semibold
  `ink`, then a short description in 14 / 20 `ink-muted`, two lines at most.
  Descriptions are listed in the Copy section.
- Hover: the card hover style, and the arrow turns `blue` and moves 2px up and
  right.
- The empty-state suggestions use a compact variant: icon, sentence and arrow,
  with no description.
- Icons: catat pengeluaran harian `Wallet`, scan dokumen jadi pdf `ScanLine`,
  bagi tagihan makan bareng `Users`, budget tracker `ChartNoAxes`, offline map
  for hiking `Map`, belajar bahasa inggris `Languages`.
- In the empty state show three cards in one row, never including the current
  query.

### Results banner

A rounded blue gradient panel (28px), 24px padding (20px on mobile), above the
filters and cards. Line 1: the count in Geist (`87 aplikasi`). Line 2: `untuk`
and the query in the serif italic inside typographic quotes. A faint grid texture
at 6% white is optional. **Hide the banner when there are zero results.**

### Filter card (desktop)

- A sticky `surface` card, 280px wide, 24px radius, 1px `line` border, 20px
  padding, with 20px between groups.
- A header row: `Filter` (label) and a `Hapus filter` text button in `blue`,
  shown only when filters are active.
- **Harga** and **Sumber**: segmented groups of pills built as a radio group.
  Selected pill: blue-grad with white text. Unselected: `blue-tint` fill with
  `blue-deep` text. Wrap to two rows if needed.
- **Kategori**: wrapping toggle pills (checkboxes styled as pills, multi-select).
  Show 8, then `Lihat semua` expands inside a scroll area of at most 240px.
  Selected: blue-grad with white text and a `Check` icon. **No counts.**
- Active filters also appear above the list as removable chips (`blue-tint` fill,
  `X` icon), with `Hapus semua` as a text button in `blue`.

### Filter pills and drawer (mobile)

A horizontal scroll row of pills (`surface`, 1px `line` border, 40px tall, chevron
on the right): `Filter`, `Harga`, `Sumber`, `Kategori`. A pill with an active
filter turns blue-grad. Each pill opens the bottom drawer scrolled to that group.
The drawer ends with a button `Tampilkan hasil`.

### App card (`AppCard`)

A card in a two-column grid (one column below 768px).

- Top row: the app icon 64px with 22% radius (lazy loaded, alt text is the app
  name; if it fails, a `blue-tint` square with the first letter, 24px, weight
  600), then the name (17 / 24 semibold, one line, a link to `store_url`) and
  under it the store badge and the category.
- Store badge: a pill with `blue-tint` fill, `blue-deep` text, 12px, text only
  (`Play Store`, `App Store`). Never use Google or Apple brand colors.
- Rating row: a 14px `Star` filled with `star`, the rating in `ink` semibold
  (`4,7`) or `Belum ada rating`, then `5.000.000+ unduhan` in `ink-muted` when
  installs exist.
- Snippet: 14 / 20 `ink-muted`, two lines maximum. Matched `<b>` words get weight
  600, `ink` color and a `blue-tint` background with 2px horizontal padding.
- Footer row, pinned to the bottom of the card so all cards in a row align:
  the price pill on the left (`blue-tint` fill, `blue-deep` text, 14px semibold:
  `Gratis` or the price) and a `Buka di toko` button on the right (blue-grad
  pill, 36px, white text, 14px `ExternalLink` icon; 44px tall on mobile). Give it
  an accessible name that includes the app name.
- The card is 16px padded with 12px between rows. Hover: the card hover style.

### Pagination

Pill buttons: `Sebelumnya`, a window of page numbers, `Berikutnya`. The current
page is blue-grad with `aria-current="page"`. Others: `surface` with a `line`
border. Beside or above it: `Menampilkan 11 sampai 20 dari 87 aplikasi`. Touch
targets are at least 44px on mobile.

### Footer and privacy page

- Footer on every page: one centered line `Kebijakan privasi`, 13 / 18
  `ink-muted`, pinned to the bottom (the page is a full-height flex column) with
  a 1px `line` divider above.
- `/privasi` is a white card in a 720px column with a heading, 15 / 22 body and
  short sections. The text comes from the product owner.

### States

| State | Design |
|---|---|
| Loading | Six skeleton cards with the same geometry as `AppCard`. Skeleton color `blue-tint`. `aria-busy="true"` on the list |
| Empty | One white card (24px radius): title `Belum ada aplikasi yang cocok`, body `Coba kata yang lebih umum atau hapus filter.`, three suggestion cards, and `Hapus filter` when filters are active. No banner |
| Error | One white card: title `Pencarian tidak bisa dimuat`, body `Periksa koneksimu, lalu coba lagi.`, a blue-grad pill button `Coba lagi`. Query and filters stay filled |
| Rate limited | `Terlalu banyak pencarian. Coba lagi dalam {n} detik.` |

Empty and error states have no illustration. Errors never apologize and always
say what to do next.

## Motion

Motion makes the app feel alive and explains what changed. It never makes the
user wait.

**Tools.**

- Route changes (Home to Results and back): React `<ViewTransition>`.
- Everything inside a page: the `motion` library (`motion/react`).
- Keep the spring presets in `src/lib/motion.ts` so everything feels the same.

**Spring presets.**

| Name | Spring | Use |
|---|---|---|
| snappy | stiffness 420, damping 32 | Press, toggle, chip, shared indicator |
| soft | stiffness 260, damping 26 | Entrances, hover rise, drawer |
| layout | stiffness 350, damping 35 | Layout reflow of cards and chips |

**Rules.**

- Animate only `transform` and `opacity`. The `layout` prop is fine because it
  moves elements with transforms. Never animate width, height, top or left.
- No overshoot beyond the presets. No animation longer than 600ms in total.
- Stagger at most 12 items, 40ms apart.
- A view transition `name` must be unique on a page. Give the other
  `<ViewTransition>` wrappers `default="none"` so they do not animate during
  unrelated transitions.

**Catalog.**

| Where | Effect |
|---|---|
| Home to Results | The search field morphs from the hero pill into the header pill (shared element, name `search-field`). The logo keeps its place (name `logo`). The page body cross-fades and the results rise in. The Back button plays it in reverse |
| Home on load | Hero lines fade up in sequence, 60ms apart. Example cards rise 12px and fade in with a stagger. The glass pills keep floating |
| Home placeholder | Changes with a cross-fade and a 6px vertical slide instead of switching abruptly |
| Cards (example and app) | Hover: rise 2px (soft). Press: scale 0.98 (snappy). In example cards the arrow moves 2px up and right |
| Buttons and pills | Press: scale 0.96 (snappy). While a search is loading, `Cari` shows a small spinner |
| Search submit | While new results load, the list dims to 60% opacity using the pending state. Never blank the page |
| Banner | The count animates from the old number to the new one with a spring. The query text cross-fades |
| Result grid, first load | Cards rise 12px and fade in with a stagger |
| Result grid, filter or page change | Cards that stay move to their new place (layout animation). Removed cards exit (fade and scale to 0.96, 150ms). New cards enter. Use `AnimatePresence` with `popLayout` |
| Segmented controls (Harga, Sumber) | The active pill is one shared element (`layoutId`) that slides between options |
| Category pills | Selecting scales the pill (snappy) and the check icon pops in |
| Active filter chips | Enter with a layout animation and fade, exit with fade and scale. Neighbor chips slide to fill the gap |
| Mobile drawer | Slides up with the soft spring and the backdrop fades. Drag down to close is optional |
| Mobile header | Hides when scrolling down and returns when scrolling up (soft spring) |
| Skeleton to content | Cross-fade, 150ms. The skeleton pulses slowly while waiting |
| Empty and error states | Fade and rise 8px on enter |
| App icon | Fades in once loaded |

**Reduced motion.** Wrap the app in `MotionConfig` with `reducedMotion="user"`.
Disable view transition animations with CSS:

```css
@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*),
  ::view-transition-old(*),
  ::view-transition-new(*) {
    animation: none !important;
  }
}
```

With reduced motion, keep fades only. The glass pills stop floating and the
placeholder switches without animation.

**Performance.**

- Keep motion code in small client components. Never wrap a whole page in
  `AnimatePresence`.
- Use `LazyMotion` to keep the bundle small, as long as layout animations still
  work with the chosen feature set.
- Test with 4x CPU throttling in Chrome DevTools. Remove the glass pill float
  first if it drops frames.
- Browsers without View Transitions support just show the page change without
  animation. That is acceptable.

## Responsive

Design for 360px first, then add space. Test at 360, 390, 768, 1024, 1280 and
1536 pixels wide.

| Area | 360 to 639 | 640 to 1023 | 1024 and up |
|---|---|---|---|
| Page padding | 16px | 24px | 24px, container 1200px max |
| Header (Results) | Two rows: logo, then full-width search (48px) | One row, search centered | One row, search centered |
| Hero | One column, line 1 at 34/38, line 2 at 36/38, search 56px, padding 24px, no glass pills | One column, headline at 44/48, search 60px, no glass pills | Two columns with glass pills |
| Example cards | 1 column | 2 columns | 3 columns |
| Filters | Row of pills and a bottom drawer | Row of pills and a bottom drawer | Sticky filter card (280px) |
| Result grid | 1 column | 2 columns (full width) | 2 columns beside the filter card |
| Banner | Compact: count 26/30, query 20/26 | Full | Full |
| Pagination | `Sebelumnya`, `Halaman 2 dari 9`, `Berikutnya` | Page numbers | Page numbers |

Rules:

- Touch targets are at least 44px. Inputs use at least 16px text.
- Use `min-h-dvh` for the page height, not `100vh`. Add safe-area padding
  (`env(safe-area-inset-*)`) to the sticky header and the bottom drawer.
- Grid children use `min-w-0`. Long app names truncate to one line.
- The pill row scrolls sideways with snap and a faded edge. The page itself never
  scrolls sideways.
- The layout must survive 200% text zoom without overlap.
- Overlays (drawer, sheet, popover) render through a portal into `document.body`.
  Never place them inside the sticky header or any element with `backdrop-filter`,
  `transform` or `filter`. Those properties make `position: fixed` relative to
  that element instead of the screen, and the overlay lands on top of the header.
- A closed drawer must not be visible or focusable. It starts closed on load.
- The page background gradient sits on `body` with `background-repeat: no-repeat`
  and a solid `background-color` fallback. Do not set `h-full` on `html`, or the
  gradient repeats as a band on pages taller than the screen.

## Icons

Lucide, stroke width 1.75, sizes 14 (inline), 18 (tiles and arrows) and 20
(buttons). Use: `Search`, `SlidersHorizontal`, `Star`, `ExternalLink`,
`ChevronLeft`, `ChevronRight`, `ChevronDown`, `ArrowUpRight`, `X`, `Check`, and
the six example icons plus the six pill icons listed above. No emoji and no other
decorative icons.

## Copy

Plain Indonesian, sentence case, active voice. One name per action everywhere.

| Where | Text |
|---|---|
| Hero | Tidak tahu nama aplikasinya? / Ceritakan saja kebutuhanmu. |
| Search button | Cari |
| Search label (visually hidden) | Kebutuhanmu |
| Empty query | Tulis kebutuhanmu dulu |
| Examples heading | Coba contoh kebutuhan |
| Banner | 87 aplikasi / untuk “catat pengeluaran harian” |
| Store link | Buka di toko |
| Free price | Gratis |
| No rating | Belum ada rating |
| Filter button (mobile) | Filter |
| Clear filters | Hapus filter |
| Show all categories | Lihat semua |
| Retry | Coba lagi |
| Footer | Kebijakan privasi |

Home example queries and their card descriptions (starting set, Indonesian even
when the query is English). Change them only with the product owner.

| Query | Description |
|---|---|
| catat pengeluaran harian | Catat belanja dan pemasukan, lihat ke mana uangmu pergi. |
| scan dokumen jadi pdf | Foto kertas atau berkas, ubah jadi PDF yang rapi. |
| bagi tagihan makan bareng | Hitung patungan dan bagi struk tanpa kalkulator. |
| budget tracker | Atur anggaran bulanan dan pantau sisa uangmu. |
| offline map for hiking | Peta dan jalur pendakian yang tetap jalan tanpa sinyal. |
| belajar bahasa inggris | Latihan kosakata dan percakapan, mulai dari dasar. |

## Optional, needs product owner approval

These go beyond the PRD Home (logo, one search field, six examples). Build them
only when asked.

- A one-line stat under the hero search field: `4.699 aplikasi dari Play Store
  dan App Store`. The number must come from the backend, never hard-coded.

## Do not

- Purple or violet accents, extra gradients, glow outside the hero.
- Brand logos or real app icons in decoration.
- Inter, Roboto or Arial. No monospace face for small labels.
- The serif in body text, buttons, labels or cards.
- All-caps eyebrow labels, or meta strings joined with middle dots.
- Two stacked outlines on a focused field.
- Category counts in the filter, or the same query suggested as an example on its
  own empty result.
- More than one blurred or glass surface type beyond the hero pills and the
  sticky header.
- Empty bands of space. If a section looks empty, make it denser or remove it.
- Marketing sections, testimonials, stock illustrations.
- Scroll-triggered reveals, parallax, bounce beyond the spring presets, or any
  animation longer than 600ms.
- Animating width, height, top or left. Use transforms and `layout` instead.

## Quality floor

Before calling a screen done, check:

- Works from 360px with no sideways scroll.
- Visible keyboard focus on every interactive element and a logical tab order.
- Text contrast reaches WCAG AA on every background, including text on the hero
  and banner gradients. Checkbox and radio borders reach 3:1.
- `prefers-reduced-motion` is respected.
- Result updates are announced (`aria-live="polite"`).
- The footer sits at the bottom on short pages.
- Home fits a 1080px-tall desktop screen with no large empty area.
- Checked at 360, 390, 768, 1024, 1280 and 1536 pixels, with no sideways scroll.
- Animations and the view transition are off or reduced to fades when
  `prefers-reduced-motion` is on.
- The Results search field is centered on the page, not pushed against the logo.
- Compare the screen against this file. Remove one decorative thing you added.