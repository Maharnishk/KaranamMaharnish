# Karanam Maharnish — Digital Portfolio

Personal portfolio for Maharnish, a B.Tech Cyber Security student pursuing software engineering,
cybersecurity, secure systems engineering, and open-source development.

Design: approved refined Prototype C — editorial neo-brutalism and Swiss architectural precision,
warm archival light theme (default) with a graphite dark alternative, Instrument Serif display type,
IBM Plex Sans body type, IBM Plex Mono technical type.

## Status

Phase 4 personal content is integrated: real profile, four projects with case studies
(ORBITAL, reclaim, PhishDec, SteganoTool), contact details, and web résumé. Writing is
hidden at launch (no published articles; routes 404). A downloadable résumé PDF does not
exist yet — use Print (browser print-to-PDF). Open verification items are tracked in
`docs/content-review.md`.

## Stack

- Next.js 16 (App Router), React 19, TypeScript strict (`noUncheckedIndexedAccess`)
- Tailwind CSS 4 (CSS-first tokens in `src/app/globals.css`)
- Server Components by default; small Client Component islands for interaction
- No CMS, database, auth, analytics, or contact-form backend

## Architecture

Routes: `/`, `/work`, `/work/[slug]`, `/writing`, `/writing/[slug]`, `/about`, `/now`, `/resume`,
`/contact`. Dynamic routes are SSG via `generateStaticParams` with `notFound()` for unknown slugs.
See `docs/architecture.md` for tokens, the theme-init/CSP-hash plan, and security headers.

```text
src/
├── app/          routes, layout, globals.css
├── components/   site-header/-footer, theme-toggle, project-index,
│                 architecture-diagram, copy-email-button, print-button
├── content/      site.ts, projects.ts, writing.ts (typed, placeholder until Phase 4)
└── lib/types.ts  domain types
```

## Local development

```bash
npm install
npm run dev        # http://localhost:3000
```

## Verification

```bash
npm run typecheck  # next typegen + tsc --noEmit
npm run lint
npm run build
npm run start      # production server for route/header/404 checks
```

Manual browser checklist (not automated): 390/768/1280/1440px layouts; light/dark themes and
persistence across hard refresh; keyboard-only traversal incl. Index dialog focus trap, Escape,
and return focus; project expansion; desktop + mobile architecture diagrams; reduced-motion;
horizontal overflow; console errors.

## Content organization

Edit `src/content/site.ts` (profile, disciplines, about, skills, education, Now), `projects.ts`
(case studies + conceptual diagrams), and `writing.ts` (article blocks; empty = hidden) —
components render from these typed records. Optional case-study sections may be omitted and are
skipped in rendering. Set `SITE_PROFILE.resumePdfUrl` once a real résumé PDF exists under
`public/`. Unconfirmed credentials/participation items live in `docs/content-review.md`, not
on the site.

## Theme

Light is the server-rendered default. A small parser-blocking inline script at the top of `<body>`
in `src/app/layout.tsx` applies the stored `maharnish-theme` preference (`light`/`dark`) before first
paint, so a persisted dark choice does not flash light on reload. `ThemeToggle` persists changes to
`localStorage`. No `'unsafe-inline'` is used; see the hash-based CSP plan in `docs/architecture.md`.

## Deployment

Vercel-compatible (static/SSG). Deployment is a later phase — no auto-deploy is configured here.
Primary branch: `main`. Remote: `origin` → `github.com/Maharnishk/KaranamMaharnish`.

Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://your-domain`) in the deployment environment once the
production domain is chosen (Phase 6): it enables `metadataBase` absolute URLs, `sitemap.xml`
(published routes only; Writing excluded), and the canonical sitemap reference in `robots.txt`.
Until it is set, no sitemap is generated and no domain is assumed. No other environment variables
are required; there are no secrets in this zero-backend site.
