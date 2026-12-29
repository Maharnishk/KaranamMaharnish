# Content Review Checklist — unresolved verification items

Local checklist for facts that are supplied but not yet confirmed enough to
publish formally. Nothing below is rendered on the site; resolve each item
before adding it to content.

## Courses & certifications (reported, unconfirmed)

Do not publish formal certification claims until exact titles, issuers, and
dates are confirmed:

- Introduction to Cybersecurity Fundamentals — reported issuer: IBM (title/issuer unconfirmed)
- Networking Devices — reported issuer: Cisco (title/issuer unconfirmed)
- Penetration Testing / AWS Security (exact title and issuer unconfirmed)
- Claude 101 (issuer and completion details unconfirmed)

Missing for each: exact credential title, issuing organization, completion
date, qualification level, credential ID / verification link (if any).

## Hackathon participation (reported, unconfirmed)

Reported participation only — do not describe as awards, wins, finalist
placements, or leadership without evidence. Official event names and dates
remain subject to confirmation:

- Forge ML — Machine Learning Hackathon
- Aditya Birla — Unstop Hackathon
- DevTrails — AI Hackathon
- Resonate — Microsoft Hackathon
- Doomsday — AI MedTech Hackathon

## Project verification notes

- ORBITAL: candidate stack confirmed against the repository (Next.js frontend;
  FastAPI + SQLAlchemy/psycopg backend; Docker Compose present). Feed sources,
  counts, and performance figures were not confirmed and are not published.
- reclaim: v0.5.0-alpha.0 metrics (342 tests / 52 files / 24 CLI commands) are
  developer-reported local results, labelled as such on the case study.
  A raw README fetch returned empty; stack rests on the supplied list and
  repository languages (TypeScript).
- PhishDec: stack and HTML/JSON/CSV reporting confirmed from repository
  README/requirements (Python, dnspython, python-whois, crt.sh, OpenCV,
  Pillow). Detection accuracy is not benchmarked and is not claimed.
- SteganoTool: six format categories (images, audio, QR, text, PDF, git) and
  the `cryptography` dependency confirmed from `pyproject.toml`. No test
  counts are published.

## Deferred content

- Résumé PDF: no generation tooling in the repo; print-to-PDF via the browser
  is the current path. Add `resumePdfUrl` only with a real, verified PDF.
- Profile photograph: not supplied; omitted.
- Writing: no published articles; routes return 404 while
  `WRITING_ENTRIES` is empty and the section is hidden from navigation.
