# Maharnish — Digital Portfolio

Personal portfolio for Maharnish, a B.Tech Cyber Security student pursuing software engineering,
cybersecurity, secure systems engineering, and open-source development.

Design: approved refined Prototype C — editorial neo-brutalism and Swiss architectural precision,
warm archival light theme (default) with a graphite dark alternative, Instrument Serif display type,
IBM Plex Sans body type, IBM Plex Mono technical type.

## Status

Phase 3 (production core) is complete structurally. All personal content is still
`[PLACEHOLDER]`/template data in `src/content/` — real biography, projects, contact details, and
the résumé PDF arrive in Phase 4. Nothing here should be read as a real accomplishment yet.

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

Edit `src/content/site.ts` (profile, disciplines, education, experience, Now), `projects.ts`
(case studies + diagrams), and `writing.ts` (article blocks) — components render from these typed
records. Replace `[PLACEHOLDER]` markers only with verified facts (Phase 4). Set
`SITE_PROFILE.resumePdfUrl` once a real résumé PDF exists under `public/`, and social `href`s on
`SITE_PROFILE.socialLinks` when real profiles are supplied; unset fields render as plain text.

## Theme

Light is the server-rendered default. A small parser-blocking inline script at the top of `<body>`
in `src/app/layout.tsx` applies the stored `maharnish-theme` preference (`light`/`dark`) before first
paint, so a persisted dark choice does not flash light on reload. `ThemeToggle` persists changes to
`localStorage`. No `'unsafe-inline'` is used; see the hash-based CSP plan in `docs/architecture.md`.

## Deployment

Vercel-compatible (static/SSG). Deployment is a later phase — no auto-deploy is configured here.
Primary branch: `main`. Remote: `origin` → `github.com/Maharnishk/KaranamMaharnish`.
