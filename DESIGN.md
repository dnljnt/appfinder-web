# DESIGN.md: AppFinder (v2, App Store style)

Source of truth for how AppFinder looks. Read it before any UI task. Behavior,
data and security rules are in `AGENTS.md`.

## Direction

**Subject.** People who know what they need but not the app's name. The job of
the interface is to take them from one typed sentence to a confident choice in a
few seconds.

**Style.** App Store clean: a white page, soft gray panels, large rounded
shapes, big app icons, pill-shaped controls, and generous whitespace. Quiet
type with a strong size contrast. One clear blue for action. Light theme only
for the MVP.

**The one memorable thing.** A large pill search field at the center of Home,
with six example needs shown as soft tiles with an icon. They tell the visitor
what the product does before they type anything.

**What makes it feel like AppFinder, not a template.**

- The product is about describing a need, so the examples are full sentences in
  tiles, not keywords in chips.
- App icons are the visual material. They appear large (72px) in every result.
- Gray is used for structure (panels, fills). Blue is used only for action.

## Palette

| Token | Hex | Use |
|---|---|---|
| paper | `#FFFFFF` | Page background |
| panel | `#F5F5F7` | Search field fill, example tiles, filter panel, secondary buttons, skeletons |
| panel-hover | `#EBEBF0` | Hover on panel elements |
| ink | `#1D1D1F` | Main text, selected chips |
| ink-muted | `#6E6E73` | Meta text, labels |
| ink-soft | `#86868B` | Second line of the Home headline only (text of 34px or larger) |
| line | `#E5E5EA` | Hairline dividers |
| line-strong | `#8E8E93` | Borders of checkboxes and radios (3:1 on white) |
| blue | `#0A66E8` | `Cari` button, links, focus ring, secondary button text |
| blue-tint | `#E8F0FE` | Matched-word highlight, icon fallback, icon circles in tiles |
| error | `#D70015` | Error text |

Rules:

- Exactly one filled blue button per screen (`Cari`). Everything else is gray
  (`panel`) with blue or ink text.
- Selected chips and segments are filled with `ink`, not blue.
- Matched words in a snippet get a `blue-tint` background and semibold weight.
- No gradients, no glow, no colored shadows.
- Check contrast before adding a color pair. Text must reach 4.5:1 (3:1 for text
  of 24px or larger).

### shadcn/ui variable mapping

Put this in `globals.css` and adjust the value format to the shadcn version in
the repo. Restyle components to match this file instead of using shadcn defaults.

```css
:root {
  --background: #FFFFFF;
  --foreground: #1D1D1F;
  --card: #FFFFFF;
  --card-foreground: #1D1D1F;
  --popover: #FFFFFF;
  --popover-foreground: #1D1D1F;
  --primary: #0A66E8;
  --primary-foreground: #FFFFFF;
  --secondary: #F5F5F7;
  --secondary-foreground: #0A66E8;
  --muted: #F5F5F7;
  --muted-foreground: #6E6E73;
  --accent: #EBEBF0;
  --accent-foreground: #1D1D1F;
  --destructive: #D70015;
  --border: #E5E5EA;
  --input: #8E8E93;
  --ring: #0A66E8;
  --radius: 1rem;
}
```

## Typography

**Geist only**, loaded with `next/font`. Use tabular figures
(`font-variant-numeric: tabular-nums`) for rating, installs, price and totals.

| Role | Size / line height | Weight | Notes |
|---|---|---|---|
| Display (Home headline) | 56 / 60, mobile 36 / 40 | 600 | Tracking -0.04em, centered, `text-wrap: balance` |
| Title (results summary) | 28 / 34 | 600 | Tracking -0.02em |
| Search input, Home | 18 / 24 | 400 | |
| Search input, Results | 16 / 24 | 400 | Never below 16px (prevents iOS zoom) |
| App name | 17 / 24 | 600 | One line, truncate |
| Body (snippet) | 15 / 22 | 400 | Two lines max |
| Meta (category, rating, installs) | 14 / 20 | 400 | `ink-muted` |
| Label (filter titles, buttons) | 14 / 20 | 600 | |
| Footer | 13 / 18 | 400 | `ink-muted` |

Rules:

- Home headline is two lines. Line 1 is `ink`: Tidak tahu nama aplikasinya?
  Line 2 is `ink-soft`: Ceritakan saja kebutuhanmu.
- Sentence case everywhere. No all caps, no letter-spaced labels.
- Use typographic quotes in copy: “catat pengeluaran harian”.

## Shape and depth

| Element | Radius |
|---|---|
| Search field and all buttons | Fully rounded (pill) |
| Chips and segments | Fully rounded (pill) |
| Example tiles | 16px |
| Filter panel | 20px |
| App icon | 22% of its size |
| Result row hover background | 16px |
| Bottom drawer (top corners) | 24px |
| Matched-word highlight | 4px |

- Spacing uses a 4px base. Rows have 20px vertical padding.
- Panels have no border and no shadow. They stand out through the gray fill.
- Hairlines (`line`) separate result rows.
- Shadows only on floating things (drawer, popover): `0 8px 30px rgba(0, 0, 0, 0.12)`.
- The sticky header on Results uses `paper` at 80% with a backdrop blur and a
  1px `line` bottom border. This is the only translucent element.
- Containers: Home column 760px max. Results page 1120px max, with a 260px
  filter panel and a list column up to 780px, 48px apart.

## Layout

Home (centered, content sits slightly above the vertical middle):

```
                          AppFinder


                Tidak tahu nama aplikasinya?
              Ceritakan saja kebutuhanmu.        (line 2 in gray)

         ( search )  catat pengeluaran harian…    [ Cari ]
         (a gray pill, 60px tall)

   ┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐
   │ (o) catat        │ │ (o) scan dokumen │ │ (o) bagi tagihan │
   │ pengeluaran      │ │ jadi pdf         │ │ makan bareng     │
   └──────────────────┘ └──────────────────┘ └──────────────────┘
   ┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐
   │ (o) budget       │ │ (o) offline map  │ │ (o) belajar      │
   │ tracker          │ │ for hiking       │ │ bahasa inggris   │
   └──────────────────┘ └──────────────────┘ └──────────────────┘


                        Kebijakan privasi        (pinned to page bottom)
```

Results, desktop:

```
AppFinder   ( search ) catat pengeluaran harian       [ Cari ]     (sticky)
─────────────────────────────────────────────────────────────────────────
┌───────────────┐   87 aplikasi untuk “catat pengeluaran harian”
│ Harga         │   [Gratis ×] [Play Store ×]                Hapus semua
│ (Semua)(Gratis)(Berbayar)
│               │   [icon 72]  Nama aplikasi              ( Buka di toko )
│ Sumber        │              Keuangan   ★ 4,7   5.000+ unduhan
│ (Semua)(Play Store)(App Store)       Catat pengeluaran dan pemasukan …
│               │              Gratis
│ Kategori      │   ─────────────────────────────────────────────────────
│ [ ] Keuangan  │   (rows continue, then pagination)
│ [ ] Pendidikan│
│ Tampilkan semua
└───────────────┘
```

Results, 360px: the filter panel becomes a bottom drawer opened by a `Filter`
button under the search field. The action button moves below the snippet. Price
sits under the meta line.

## Components

### Search field

- A pill filled with `panel`, with a Lucide `Search` icon on the left and the
  `Cari` button on the right (blue, pill, 40px). Home: 60px tall. Results: 48px.
- At rest there is no border. The icon, placeholder and button identify it. If
  the accessibility audit flags the field edge, add a 1px `line-strong` border.
- Focus: the fill becomes `paper`, a 1px `blue` border appears, and a soft 4px
  ring of `blue` at 15% opacity surrounds it. Use exactly one outline, never a
  border and a separate ring that stack into a double line.
- Empty submit: `Tulis kebutuhanmu dulu` under the field in `error` color, linked
  with `aria-describedby`. Make no request.
- Max 200 characters. Placeholder starts with an Indonesian example.

### Example tiles (Home) and suggestions (empty state)

- Six tiles in a 3 by 2 grid (2 by 3 on tablets, a single column on 360px).
- Each tile: `panel` fill, 16px radius, 16px padding. A 36px circle in
  `blue-tint` holds a 18px Lucide icon in `blue`. The sentence sits below in
  15 / 22 `ink`, medium weight. Hover: `panel-hover`.
- Icons: catat pengeluaran harian `Wallet`, scan dokumen jadi pdf `ScanLine`,
  bagi tagihan makan bareng `Users`, budget tracker `ChartNoAxes`, offline map
  for hiking `Map`, belajar bahasa inggris `Languages`.
- In the empty state show three tiles, never including the current query.

### Header (Results)

Sticky. Logo on the left, search field in the middle (max 640px), nothing else.

### Result row (`AppCard`)

A row in the style of an App Store search result.

- Icon 72px with 22% radius, lazy loaded, with the app name as alt text. If it
  fails to load, show a `blue-tint` square with the first letter of the name
  (28px, weight 600).
- Name: 17 / 24 semibold, one line, a link to `store_url`.
- Meta line, 14 / 20 `ink-muted`, items separated by 12px gaps only (no middle
  dots, no slashes): category, then rating (a 14px filled `Star` in `ink` and
  `4,7`, or `Belum ada rating`), then `5.000.000+ unduhan` when installs exist.
- Store badge: a small pill (`panel` fill, 12px text, `ink-muted`) with the text
  `Play Store` or `App Store`. Never use Google or Apple brand colors.
- Snippet: 15 / 22, two lines maximum. Matched `<b>` words get weight 600 and a
  `blue-tint` background with 2px horizontal padding.
- Price: `Gratis` or the price, 14 / 20 semibold, `ink`. Desktop: under the name
  block. Mobile: under the meta line.
- Action: a pill button `Buka di toko`, `panel` fill with `blue` text, 36px tall
  (44px on mobile), with a 14px `ExternalLink` icon. It sits at the top right
  of the row on desktop and below the snippet on mobile. Give it an accessible
  name that includes the app name.
- Hover: the row gets a `panel` background with a 16px radius, padded 12px
  outward so the text does not move. No lift, no scale.
- Rows are separated by a 1px `line` divider.

### Filter panel

- Desktop: a sticky `panel` block, 260px wide, 20px radius, 20px padding, with
  no border.
- **Harga**: a segmented control of three pills: `Semua`, `Gratis`, `Berbayar`.
- **Sumber**: a segmented control: `Semua`, `Play Store`, `App Store`. Wrap to two
  rows if the width is not enough.
- **Kategori**: a checkbox list that shows 8 items, then `Tampilkan semua`
  expands it inside a scroll area of at most 280px. **No counts.** The counts come
  from the whole catalog, so they contradict the results on screen.
- Selected segment: filled `ink` with white text. Unselected: transparent with
  `ink` text. Build the segments as a radio group so they are keyboard accessible.
- Active filters also appear above the list as removable chips (`panel` fill,
  `X` icon) with `Hapus semua` as a text button in `blue`.
- Mobile: the same content in a bottom drawer, ending with a button
  `Tampilkan hasil`.

### Results summary

`87 aplikasi untuk “catat pengeluaran harian”` in Title style. When there are
zero results, hide this line. The empty state is the only heading.

### Pagination

Pill buttons: `Sebelumnya`, a window of page numbers, `Berikutnya`. The current
page is filled `ink` and has `aria-current="page"`. Beside or above it:
`Menampilkan 11 sampai 20 dari 87 aplikasi`. Touch targets are at least 44px on
mobile.

### Footer and privacy page

- Footer on every page: one centered line with the link `Kebijakan privasi`,
  13 / 18 `ink-muted`, aligned to the content column. It is pinned to the bottom
  of the page (the page is a full-height flex column), with a 1px `line` divider
  above it when the page is taller than the screen.
- `/privasi` is a plain text page in a 720px column: a Title heading, 15 / 22
  body, short sections. The text comes from the product owner.

### States

| State | Design |
|---|---|
| Loading | Six skeleton rows with the same geometry as `AppCard` (72px rounded square, three text lines, a pill). Color `panel`. `aria-busy="true"` on the list |
| Empty | Title `Belum ada aplikasi yang cocok`, body `Coba kata yang lebih umum atau hapus filter.`, three suggestion tiles, and `Hapus filter` when filters are active |
| Error | Title `Pencarian tidak bisa dimuat`, body `Periksa koneksimu, lalu coba lagi.`, a blue-text pill button `Coba lagi`. Query and filters stay filled |
| Rate limited | `Terlalu banyak pencarian. Coba lagi dalam {n} detik.` |

Empty and error states are plain text with no illustration. Errors never
apologize and always say what to do next.

## Motion

- The only motion that starts by itself: the Home placeholder cycles through the
  examples, starting with an Indonesian one. With `prefers-reduced-motion`, show
  the first example and stop.
- Motion that answers an action is fine: 150ms color and background transitions,
  the drawer sliding in, filter chips appearing.
- Skeletons use a slow opacity pulse, and nothing when reduced motion is on.
- No entrance animations, no scroll reveals, no hover lifts.

## Icons

Lucide, stroke width 1.75, sizes 14 (inline), 18 (tiles) and 20 (buttons). Use:
`Search`, `SlidersHorizontal`, `Star`, `ExternalLink`, `ChevronLeft`,
`ChevronRight`, `X`, `Check`, and the six example icons listed above. No emoji and
no other decorative icons.

## Copy

Plain Indonesian, sentence case, active voice. One name per action everywhere.

| Where | Text |
|---|---|
| Home headline | Tidak tahu nama aplikasinya? / Ceritakan saja kebutuhanmu. |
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

Home example queries (starting set): catat pengeluaran harian, scan dokumen jadi
pdf, bagi tagihan makan bareng, budget tracker, offline map for hiking, belajar
bahasa inggris. Change them only with the product owner.

## Do not

- Indigo or violet accents, gradients, glassmorphism (except the sticky header),
  glow.
- Inter, Roboto or Arial. No monospace face for small labels.
- Boxes with borders and shadows around every result.
- All-caps eyebrow labels, or meta strings joined with middle dots.
- Two stacked outlines on a focused field.
- Category counts in the filter, or the same query suggested as an example on its
  own empty result.
- Gray text on a gray panel that falls below 4.5:1.
- Marketing sections, feature grids, testimonials, stock illustrations.
- Fade-and-slide entrances on sections, hover lift on rows.

## Quality floor

Before calling a screen done, check:

- Works from 360px with no sideways scroll.
- Visible keyboard focus on every interactive element and a logical tab order.
- Text contrast reaches WCAG AA, and checkbox and radio borders reach 3:1.
- `prefers-reduced-motion` is respected.
- Result updates are announced (`aria-live="polite"`).
- The footer sits at the bottom on short pages such as Home and the empty state.
- Compare the screen against this file. Remove one decorative thing you added.