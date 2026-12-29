# Architecture & Design System — Phase 1

Status: **Provisional** (pending Phase 2 visual prototype review)
Direction: **The Annotated Specification** (40% Minimalist Engineering · 25% Cybersecurity Identity · 35% Experimental Design)
Polarity: **Dark-first graphite** (default) · **Warm archival light** (secondary)

## 1. Directory Structure

```text
portfolio/
├── AGENTS.md                 # Next.js managed rules + lightweight P-Stack rules
├── docs/
│   └── architecture.md       # This document (architecture, tokens, Phase 2 briefs)
├── next.config.ts            # cacheComponents, partialPrefetching, security headers
├── tsconfig.json             # strict + noUncheckedIndexedAccess + noImplicitOverride
└── src/
    ├── app/
    │   ├── globals.css       # Design tokens, fluid type scale, focus & reduced-motion
    │   ├── layout.tsx        # Fonts, dark-first root, skip link, shared shell
    │   ├── page.tsx          # Home (unlocked pending Phase 2 prototypes)
    │   ├── work/
    │   │   ├── page.tsx      # Selected Work ledger & Open Source
    │   │   └── [slug]/page.tsx # Structured engineering case study (SSG)
    │   ├── writing/page.tsx  # Technical writing & research index
    │   ├── about/page.tsx    # Bio, experience, education
    │   ├── now/page.tsx      # Standalone Now route
    │   ├── resume/page.tsx   # Standalone Résumé route
    │   └── contact/page.tsx  # Standalone zero-backend Contact route
    ├── components/
    │   ├── site-header.tsx   # Server Component navigation bar
    │   ├── site-footer.tsx   # Server Component footer
    │   └── theme-toggle.tsx  # Isolated Client Component (dark/light switch)
    ├── content/
    │   └── site.ts           # Provisional [PLACEHOLDER] profile data
    └── lib/
        └── types.ts          # Domain types for case studies, writing, profile
```

## 2. Server vs. Client Component Boundaries

- **Server Components (default):** Root layout, header, footer, every route page, case study prose, ledger markup, static metadata.
- **Client Components (minimal islands):** Currently only `ThemeToggle` (`src/components/theme-toggle.tsx`). Future justified islands: case-study margin-annotation sync, interactive SVG architecture inspector, and deferred `⌘K` command palette.

## 3. Content Architecture

- Local, version-controlled TypeScript data (`src/content/`) in Phase 1.
- Defer MDX/Zod tooling until Phase 4 when real multi-page case studies and essays justify the extra dependencies.
- Zero external CMS, database, authentication, or backend API.

## 4. Provisional Design System

| Token Group | Dark Graphite (default) | Warm Archival Light |
|---|---|---|
| Canvas / Raised / Inset | `#0D0F10` / `#141719` / `#090A0B` | `#F5F3EE` / `#ECE9E1` / `#E3DFD5` |
| Hairline / Strong Border | `#262B2E` / `#3B4246` | `#D2CDC1` / `#9B9588` |
| Ink Primary / Secondary / Muted | `#ECEEF0` / `#A1A9B0` / `#7B848C` | `#141413` / `#4B4942` / `#66635A` |
| Signal Accent / Warn | `#58B89C` / `#D9A05B` | `#1D5E4C` / `#8F4F14` |

- **Typography (3 families, minimal weights via `next/font/google`):**
  - Display: `Instrument Serif` (`400`, normal + italic)
  - Body/UI: `IBM Plex Sans` (`400`, `500`, `600`)
  - Monospace: `IBM Plex Mono` (`400`, `500`)
- **Breakpoints:** Default mobile-first (`< 640px`), `sm` (`640px`), `md` (`768px`), `lg` (`1024px`), `xl` (`1280px`), max container `88rem`.
- **Motion:** Native CSS transitions (`140ms` / `240ms` / `420ms`, `cubic-bezier(0.22, 1, 0.36, 1)`). Global `prefers-reduced-motion: reduce` collapses animations and transitions to instant state changes.

## 5. Security Headers & CSP Compatibility

Applied in `next.config.ts`:
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `X-Frame-Options: DENY`
- `Cross-Origin-Opener-Policy: same-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=(), browsing-topics=()`
- `poweredByHeader: false`

**Future CSP strategy (Vercel + Next.js static rendering):**
- Avoid runtime nonce-based CSP unless dynamic SSR per request is introduced, because nonces disable static CDN caching on Vercel.
- Prefer a strict static CSP once final asset/font/script behavior is locked in Phase 5 (`default-src 'self'`, `img-src 'self' data:`, `font-src 'self'`, `object-src 'none'`, `frame-ancestors 'none'`, `base-uri 'self'`), avoiding `dangerouslySetInnerHTML`. Note: theme persistence via `localStorage` should use an external or framework-safe approach rather than an unhashed inline script if strict `script-src` is enforced.

## 6. Testing & Deployment Strategy

- **Static checks:** `npm run typecheck`, `npm run lint`, `npm run build`.
- **Phase 5 verification:** `axe-core` WCAG 2.2 AA audit, keyboard traversal, responsive sweep (`375px`, `768px`, `1280px`, `1440px`), Lighthouse Core Web Vitals, `npm audit`, and response-header inspection.
- **Deployment:** Git/GitHub → Vercel preview deployments on branches, production on approved `main` only.

## 7. Phase 2 Homepage Prototype Briefs (Unlocked)

Three genuinely distinct compositions within *The Annotated Specification* to prototype and compare in a real browser during Phase 2:

### Prototype A — Editorial & Architectural Composition
- **Structure:** Asymmetric 35/65 left-rail monograph on desktop; sticky compact index header on mobile.
- **Spatial feel:** Generous negative space, continuous hairline column divider, editorial rhythm anchored by `Instrument Serif` display proportions.
- **Interaction:** Hover/focus on Selected Work rows updates a quiet schematic preview and margin note inside the left rail; inline `[fig. n]` callouts expand smoothly on click/tap.

### Prototype B — Technical Systems-Inspired Composition
- **Structure:** Full-width architectural hairline grid forming crisp functional quadrants; top breadcrumb index (`maharnish / index`) with view switcher (`Ledger` vs. `Topology`).
- **Spatial feel:** Disciplined engineering specification sheet with `IBM Plex Mono` identifiers (`SYS-01`, `SEC-02`) and a tabular Selected Work ledger.
- **Interaction:** Interactive inline SVG domain-to-project topology map (with accessible list fallback); selecting a node highlights connected engineering domains and opens a side spec drawer.

### Prototype C — Experimental Typography-Driven Composition
- **Structure:** Unconventional vertical scale composition with oversized fluid `Instrument Serif` titles spanning the canvas, punctuated by micro-sized monospace coordinate markers and a single archival-light contrast band.
- **Spatial feel:** High tension between monumental display type, tight engineering annotations, and intentional asymmetric whitespace.
- **Interaction:** Expandable kinetic work index rows that reflow surrounding whitespace in place to reveal thesis, stack, and a live micro-diagram preview; mobile adapts cleanly to tap-driven accordions.
