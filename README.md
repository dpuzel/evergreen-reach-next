# Evergreen Reach — Next.js

Premium dark-mode marketing site for small & rural businesses.

**Stack:** Next.js 16 · React 19 · Tailwind CSS 4 · TypeScript

## Live

| | |
|--|--|
| **Site** | https://www.evergreen-reach.com |
| **Vercel project** | https://evergreen-reach-next.vercel.app |
| **GitHub** | https://github.com/dpuzel/evergreen-reach-next |
| **Branch** | `main` → auto-deploys to Vercel |

## Workflow

```bash
cd next   # if you're in the monorepo parent
npm run dev
# edit → commit → push
git add .
git commit -m "your message"
git push origin main
```

## Edit guide

| What | Where |
|------|--------|
| Pricing / services / contact | `src/lib/site.ts` |
| Field Notes (add a `.md` file) | `src/content/notes/` |
| Front Porch Report (JSON) | `src/content/porch/` |
| Section layout | `src/components/*` |
| Colors & UI chrome | `src/app/globals.css` |
| SEO / fonts | `src/app/layout.tsx` |
| Favicon / apple-touch | generated from `public/assets/logo-dark.png` at build |

### Adding a Field Note

Drop a markdown file in `src/content/notes/your-slug.md`:

```md
---
title: "A clear, useful title"
summary: "One-line hook for the index."
date: "2026-08-15"
topic: "Google listing"
---

Write in plain markdown. Headings, lists, quotes, and links all work.
```

Commit and push. The `/notes` index, homepage teaser, sitemap, and `/notes/rss.xml` pick it up automatically. Set `draft: true` in frontmatter to keep a note off the shelf. Set `pinned: true` to keep one note at the top of `/notes` and the homepage shelf with a quiet Start here label. If more than one is pinned, the newest date wins. RSS stays newest-first. The `/notes` shelf can filter by the `topic` line (`/notes?topic=google-listing`); no extra tags. Optional `updated: "YYYY-MM-DD"` stamps sitemap lastmod and `dateModified` without moving the note on the shelf. Optional `image: /path.jpg` sets a per-note share image; otherwise notes use `/og-image.jpg`.

### Front Porch Reports

Drop a JSON file in `src/content/porch/your-slug.json`. Individual reports are shareable at `/porch/your-slug` and stay out of the sitemap (`noindex`). Compose in HCC or by hand, then commit the file. Cold-email short links are `/p/your-slug` (icebreaker) and `/p/your-slug/n` (nudge); both 308 to the sheet with UTMs. Unknown slugs land on the porch 404. Optional `plainWords` (`wrong`, `cost`, `fix`) fills the In plain words box at the top; if those three lines are missing, the sheet falls back from the first lamp that is not lit.

## Commands

```bash
npm run dev
npm run build
npm start
```
