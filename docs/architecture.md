# Architecture — Maharnish Portfolio (Phase 3)

Status: **Phase 4 content integrated.** Direction: refined Prototype C, "The Experimental Engineer"
(40% minimalist engineering · 25% cybersecurity identity · 35% experimental design).
Theme: **warm archival light default**, graphite dark alternative.

## Routes

| Route | Kind | Notes |
|---|---|---|
| `/` | Static | Monumental hero, expandable `ProjectIndex`, inverted disciplines band, Now, contact CTA |
| `/work` | Static | Editorial archive over `PROJECTS` |
| `/work/[slug]` | SSG | 10-section case-study layout; `notFound()` for unknown slugs |
| `/writing` | — | **Hidden at launch:** returns 404 while `WRITING_ENTRIES` is empty; absent from all navigation |
| `/writing/[slug]` | — | Typed block renderer preserved for future articles; 404 for every slug while unpublished |
| `/about` | Static | Intro, principles, education, experience, goals |
| `/now` | Static | Content-driven `updatedAt` + items |
| `/resume` | Static | Print stylesheet; PDF link only when `resumePdfUrl` is supplied |
| `/contact` | Static | Zero-backend: email display + copy button, optional social links (`href` when supplied) |

Prototype routes (`/prototypes/*`) were removed in Phase 3 and must not exist in production.

## Structure

```text
src/
├── app/
│   ├── layout.tsx        # Fonts, metadata, skip link, theme-init script, header/footer shell
│   ├── globals.css       # Design tokens, type utilities, motion, print rules
│   ├── page.tsx          # Homepage (Server Component)
│   ├── work/, writing/, about/, now/, resume/, contact/
├── components/
│   ├── site-header.tsx     # Client: quick links, full-screen Index dialog (focus trap, Esc, scroll lock)
│   ├── theme-toggle.tsx    # Client: theme switch + localStorage persistence
│   ├── project-index.tsx   # Client: expandable rows (aria-expanded/controls)
│   ├── architecture-diagram.tsx # Client: desktop SVG + mobile vertical flow, aria-live readout
│   ├── copy-email-button.tsx, print-button.tsx  # Client islands
│   └── site-footer.tsx     # Server
├── content/  site.ts, projects.ts, writing.ts   # Typed local data; [PLACEHOLDER] until Phase 4
└── lib/types.ts          # Domain types (projects, case-study sections, article blocks, profile)
```

Server Components by default; Client Components only where interaction requires state.
No MDX, CMS, database, auth, analytics, or contact backend. Dependencies: `next`, `react`, `react-dom` only.

## Design tokens (`src/app/globals.css`)

| Token | Light (default) | Dark |
|---|---|---|
| Canvas | `#F5F3EE` | `#0D0F10` |
| Ink | `#141413` | `#ECEEF0` |
| Accent | `#1D5E4C` | `#58B89C` |
| Hairline | `#D2CDC1` | `#262B2E` |

Fonts: Instrument Serif (display), IBM Plex Sans (body), IBM Plex Mono (technical) via `next/font/google`.
`.type-meta` (0.75rem) is for decorative annotations/metadata; `.type-nav` (0.8125rem, min-height 36px
targets) is for interactive navigation and essential controls. `prefers-reduced-motion` disables entry
animations/transitions globally. Print rules hide header/footer/`.no-print` on `/resume`.

## Theme initialization

`src/app/layout.tsx` renders a small parser-blocking inline script as the first element in `<body>`
(before all content; the head stylesheet already blocks rendering) that reads
`localStorage["maharnish-theme"]` in try/catch, accepts only `light`/`dark`, and sets
`document.documentElement.dataset.theme` before first paint — eliminating the persisted-dark flash.
(`next/script` `beforeInteractive` was rejected: under Turbopack it only queues into `__next_s` for the
client runtime, which is not a pre-paint guarantee. Verified in the prerendered HTML: the raw script
sits immediately after `<body>`, before the header.)
Server-rendered default is `light`; `suppressHydrationWarning` is set on `<html>`, and `ThemeToggle`
syncs its state from the applied theme on mount.

CSP note: no CSP header is enforced yet. The script content is deterministic; its SHA-256 hash is
`sha256-TfnAAvG4maqDsIbpN9uCf+FIMp0zkKkvGX7aU1tWilM=` (verified byte-for-byte against the source).
Phase 5 tested a candidate policy in `Content-Security-Policy-Report-Only` mode against the
production build: the theme script passed via its hash and styles/fonts/images/connect produced
no violations, but Next.js emits per-page inline flight-data scripts with unique hashes
(40 violations across 3 inspected routes). A static hash allowlist therefore cannot cover
Next's inline scripts; enforcing `script-src 'self'` + theme hash would break hydration, and
`'unsafe-inline'` would defeat the purpose. Follow-up options for Phase 6: (a) nonce-based CSP
via middleware — forces dynamic rendering and loses static CDN caching; (b) accept
`script-src 'self' 'unsafe-inline'` with the remaining directives locked down; (c) revisit if a
future Next.js release emits externalized flight data. The tested candidate policy was:
`default-src 'self'; script-src 'self' 'sha256-…'; style-src 'self'; img-src 'self' data:;
font-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self';
frame-ancestors 'none'; form-action 'self'`.

## Security headers (`next.config.ts`)

`X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`,
`X-Frame-Options: DENY`, `Cross-Origin-Opener-Policy: same-origin`,
`Permissions-Policy: camera=(), microphone=(), geolocation=(), browsing-topics=()`,
`poweredByHeader: false`. No CSP yet (see above) — verify compatibility before adding one.

## Accessibility notes

Skip-to-content link; active-route `aria-current`; Index dialog traps Tab/Shift+Tab, closes on Escape,
locks body scroll, sets `inert` on `<main>`/`<footer>` while open (background removed from keyboard
and assistive-technology interaction), and returns focus to the trigger on Close/Escape (navigation
links simply close); project rows use `aria-expanded`/`aria-controls`; architecture diagrams are
pointer-clickable SVG schematics (`role="img"` summary) with equivalent keyboard-operable stepper
buttons (desktop) and list buttons (mobile) plus an `aria-live="polite"` readout; copy feedback uses
a dedicated `aria-live` status span; the theme toggle's accessible name contains its visible label.

## Verification

`npm run typecheck && npm run lint && npm run build`, then serve production
(`npm run start`) and check routes, 404s (unknown slug, `/prototypes/*`), and headers.
Browser/responsive/keyboard checks not covered by CI are listed in `README.md`.
