# Anna Sprang — Personal Website

Minimal typographic personal site built with Next.js 14, TypeScript, Tailwind CSS, and Sanity CMS.

---

## Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + inline styles |
| CMS | Sanity v3 |
| Fonts | Syne (display) + IBM Plex Mono (body) |
| Deployment | Vercel (recommended) |

---

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Create a Sanity project

```bash
npx sanity init
```

Or create one at [sanity.io/manage](https://sanity.io/manage).

### 3. Configure environment

Copy `.env.local.example` to `.env.local` and fill in your values:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=your_read_token
```

The `SANITY_API_TOKEN` needs read access. Create one at:
`sanity.io/manage → your project → API → Tokens`

### 4. Run development server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) for the site.
Visit [http://localhost:3000/studio](http://localhost:3000/studio) for the CMS.

---

## Content Models

### Work (`/work`)
Portfolio projects with:
- `title` — Project name
- `slug` — URL slug (auto-generated)
- `year` — Year (number)
- `client` — Client or context string
- `description` — Short description shown in listing
- `images[]` — Image array (first used as cover)
- `body[]` — Rich text body (Portable Text)
- `tags[]` — Tag strings
- `featured` — Boolean flag
- `order` — Manual sort order

### Play (`/play`)
Writing, experiments, exhibitions, notes with:
- `title`
- `slug`
- `date`
- `type` — `writing` | `experiment` | `exhibition` | `note`
- `excerpt` — Short teaser for listing
- `images[]`
- `body[]` — Rich text

### Settings (singleton)
- `metaDescription` — Site-wide meta
- `externalLinks.whatTheThing` — URL for "make →" link on homepage
- `externalLinks.instagram` — URL for "no dull →" link on homepage
- `externalLinks.email`
- `impressum` — Portable Text for legal page
- `datenschutz` — Portable Text for privacy page

---

## Site Structure

```
/                   Typographic homepage
/work               Work listing
/work/[slug]        Work detail
/play               Play listing
/play/[slug]        Play detail
/impressum          Legal notice
/datenschutz        Privacy policy
/studio             Sanity Studio (CMS)
```

---

## Homepage Logic

The homepage repeats the phrase:

> all **work** and all **play** **make** anna **no dull**

across the full viewport height. Font size is calculated dynamically so one phrase fills the container width exactly. Words shift by half a phrase-width on alternating rows.

Linked words:
- `work` → `/work` (internal)
- `play` → `/play` (internal)
- `make` → `externalLinks.whatTheThing` (external)
- `no` + `dull` → `externalLinks.instagram` (external)

The final row integrates `impressum` and `datenschutz` as smaller-weight legal links within the typographic system — no separate footer.

---

## Typography

| Role | Font | Weight |
|------|------|--------|
| Display / headings | Syne | 700–800 |
| Navigation labels | Syne | 700 |
| Body / mono | IBM Plex Mono | 300 |
| Captions / meta | IBM Plex Mono | 300 italic |

---

## Deployment

### Vercel (recommended)

1. Push to GitHub
2. Import to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### CORS for Sanity Studio

In Sanity project settings, add your production domain to the CORS origins list and enable credentials.

---

## Design Decisions

- **No traditional navigation** — linked words within the typographic surface serve as the full navigation system
- **No hero, no explanation** — the site is the concept
- **Restrained color palette** — `#f5f2ec` paper, `#1a1814` ink, `#9b9690` muted, `#d4cfc8` faint
- **Fluid type** — `clamp()` throughout; no breakpoint-specific font sizes except where necessary
- **Work pages** — clean, professional, image-led
- **Play pages** — more open, asymmetric image layout, artistic license
