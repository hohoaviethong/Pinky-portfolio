# Ho Hoa Viet Hong — QA Engineer Portfolio

A static, dependency-free portfolio site built with plain HTML, CSS and JavaScript.
Design concept: a calm, Scandinavian-style workspace built around a **test-run console** —
the one signature element, echoing the day-to-day rhythm of QA work (requirements → test
cases → execution → defects → verification) instead of a generic template hero.

## Files

```
index.html      → all page content and structure
style.css       → design system (colors, type, layout, animations, print styles)
script.js       → scroll progress, reveal animations, nav, accordions, copy-to-clipboard
README.md       → this file
assets/
  images/       → put a professional photo or headshot here (see "Adding your photo")
  icons/        → optional custom icons if you want to replace the inline SVGs
```

No build step, no npm install, no frameworks. Just open `index.html` in a browser, or
deploy the folder as-is.

## Deploying

**GitHub Pages**
1. Push this folder to a GitHub repository.
2. Repo Settings → Pages → set source to the `main` branch, root folder.
3. Your site will be live at `https://<username>.github.io/<repo>/`.

**Vercel**
1. Import the repository at vercel.com/new.
2. Framework preset: "Other" (static). No build command needed.
3. Deploy.

## Customizing

- **Colors** — all defined as CSS variables at the top of `style.css` under `:root`.
  Change `--blue`, `--blue-deep`, `--ink`, etc. to retheme the whole site.
- **Fonts** — Space Grotesk (headings), Inter (body), JetBrains Mono (labels/tags/console),
  loaded from Google Fonts in `index.html`. Swap the `<link>` tag and the `--font-*`
  variables in `style.css` to change them.
- **Content** — everything is plain text in `index.html`; no CMS or data file. Search for
  the section comments (`<!-- ============ ... ============ -->`) to find each part quickly.
- **QA Artifacts section** (`#artifacts`) — Test Plan preview + "View sample" modal, a
  spreadsheet-style Test Case table, Bug Report cards with stats, and a Jira screenshot
  showcase with a click-to-enlarge lightbox. The two Jira screenshots in `assets/images/`
  have already been cropped and redacted (real domain, project name and client name replaced
  with generic placeholders) — swap in new screenshots the same way if you update this section,
  and anonymize them first.
- **Adding your photo** — drop an image into `assets/images/` (e.g. `profile.jpg`) and add
  an `<img>` tag inside the `.hero-copy` or `.about-body` block if you'd like a photo instead
  of (or alongside) the text-only layout the site currently uses.
- **Projects** — each project is a `.project-card` in the `#projects` section. Duplicate a
  card's markup to add a new one; the accordion behavior is handled automatically by
  `script.js` via the `[data-toggle]` / `[data-body]` attributes.

## Accessibility & quality notes

- All interactive elements are keyboard-reachable with a visible focus ring.
- Animations respect `prefers-reduced-motion` (the console prints its full log instantly,
  and scroll-reveal effects are skipped).
- Layout is responsive down to small mobile widths, with a slide-out mobile nav.
- A dedicated `@media print` stylesheet flattens the page (no nav, no floating buttons,
  accordions force-open) so "Print → Save as PDF" produces a clean, readable document —
  useful for anyone who wants to forward the site as a PDF, without this being a resume
  layout in disguise.

## What this site intentionally does *not* do

Per the original brief, this is a **portfolio**, not a CV. It does not reproduce the
resume's layout, section order, or phrasing — content was rewritten in narrative form,
and no experience or skill was invented beyond what's in the source CV and portfolio.
