<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project Context — Maharnish Digital Portfolio

Personal portfolio for **Maharnish**, a B.Tech Cyber Security student pursuing software engineering, cybersecurity, secure systems engineering, and open-source development.

### Creative Direction (Approved — Refined Prototype C)
- Concept: **The Annotated Specification / The Experimental Engineer** — editorial neo-brutalism, Swiss architectural precision, monumental Instrument Serif type, square corners, thin hairlines, expandable project index, interactive SVG architecture diagrams, inverted polarity sections, full-screen Index navigation.
- Balance: **40% Minimalist Engineering · 25% Cybersecurity Identity · 35% Experimental Design**
- Theme polarity: **Warm archival light default** (`#F5F3EE` canvas, `#141413` ink, `#1D5E4C` accent), **graphite dark alternative** (`#0D0F10` canvas, `#58B89C` accent). Stored preference (`maharnish-theme`) is applied pre-paint by a small parser-blocking inline script at the top of `<body>` in `src/app/layout.tsx` (hash documented in `docs/architecture.md` for a future CSP); light is the no-JS/first-visit default.
- Never fabricate personal facts, projects, metrics, testimonials, or achievements. Use explicit `[PLACEHOLDER]` markers for unprovided data. Demonstration content stays explicitly labelled until Phase 4.

### Current Architecture (Phase 3 complete)
- Next.js App Router, React Server Components by default; small Client Component islands only: `site-header` (Index dialog + focus trap), `theme-toggle`, `project-index`, `architecture-diagram`, `copy-email-button`, `print-button`.
- Routes: `/`, `/work`, `/work/[slug]`, `/writing`, `/writing/[slug]`, `/about`, `/now`, `/resume`, `/contact`. Content is typed local data in `src/content/` (`site.ts`, `projects.ts`, `writing.ts`) with domain types in `src/lib/types.ts`. No MDX, CMS, database, auth, or contact backend. Prototype routes were removed; production must never depend on them.
- Theme tokens and motion/print rules live in `src/app/globals.css`; security headers in `next.config.ts` (no CSP yet — see `docs/architecture.md` for the hash-based plan).

### Engineering & Workflow Rules (Lightweight P-Stack Integration)
Global P-Stack skills live at `C:\Users\ASUS\.agents\skills\` (do not modify). Only apply compatible workflows; Cursor-specific helpers (`deslop`, `control-ui`, `control-cli`) and `docs/harness/antigravity.md` are unavailable here.

- **Minimalism (`principle-laziness-protocol`, `principle-subtract-before-you-add`):** Prefer native CSS, semantic HTML, and Server Components. Add dependencies only for immediate, justified requirements.
- **Types & Boundaries (`principle-type-system-discipline`, `principle-boundary-discipline`):** Keep `strict: true` and `noUncheckedIndexedAccess: true`. Validate content/data at boundaries; keep UI components pure.
- **Verification (`principle-prove-it-works`):** Verify with `npm run typecheck`, `npm run lint`, `npm run build`, and real runtime checks—never fabricate results.
- **Prose (`unslop`, `technical-writing`):** Keep docs, commits, and case studies crisp, direct, and free of filler.
- **Antigravity Tool Mapping:** Use `invoke_subagent` only when isolation genuinely helps, `ask_question` for design forks, and browser/DevTools checks in place of `control-ui`. Manually review diffs before committing in place of `deslop`.
- **Phase Gating:** Require explicit user approval before advancing phases, making major architectural changes, or deploying to Vercel.
