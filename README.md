# Current Reads

A small [Eleventy](https://www.11ty.dev/) static site for sharing books with short reviews, 5-star ratings, and reading status filters. Styled to match [thatsmood.com](https://www.thatsmood.com/) branding — plain CSS, no React, no Tailwind.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:8080](http://localhost:8080).

Build for production:

```bash
npm run build
```

Output goes to `_site/`.

## Adding a book

1. Create a new Markdown file in `src/books/`, e.g. `my-book-title.md`
2. Add front matter and your review:

```yaml
---
title: "Book Title"
author: "Author Name"
status: reading          # reading | finished | want-to-read
rating: 4                # 0.5–5 in half-star steps, optional (especially for want-to-read)
dateStarted: 2026-06-01
dateFinished:             # optional
cover: /assets/img/covers/my-book-title.jpg
---

Your short review goes here.
```

3. Add a cover image to `src/assets/img/covers/` (JPG, PNG, or SVG)
4. Save — the dev server will rebuild automatically

### Front matter reference

| Field | Required | Description |
|-------|----------|-------------|
| `title` | yes | Book title |
| `author` | yes | Author name |
| `status` | yes | `reading`, `finished`, or `want-to-read` |
| `rating` | no | 0.5–5 in half-star steps; shown as stars |
| `dateStarted` | no | ISO date (`YYYY-MM-DD`) |
| `dateFinished` | no | ISO date (`YYYY-MM-DD`) |
| `cover` | yes | Path under `/assets/img/covers/` |

Book pages are generated at `/books/{filename}/` automatically via `src/books/books.json`.

## Project structure

```text
src/
├── _data/           # site + brand config
├── _includes/       # Nunjucks layouts and partials
├── assets/          # CSS, JS, images
├── books/           # one .md file per book
└── index.njk        # homepage with filters
```

## Deployment

GitHub Actions workflow in `.github/workflows/deploy.yml` builds and deploys `_site/` to GitHub Pages on push to `main`.

Update `url` in `src/_data/site.json` if you use a custom domain.

## Future merge into thatsmood

This project is standalone but structured for a later merge into an Eleventy rebuild of thatsmood.com:

- Move `src/books/` and adjust permalinks (e.g. `/reads/books/...`)
- Share `brand.json` and CSS tokens with the main site
- Add a "Reads" link to the main navigation

## License

MIT
