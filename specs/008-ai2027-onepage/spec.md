# Spec 008 — One-page ai-2027 layout with sarshar.dev's menu headings

**Status:** implemented · **Date:** 2026-11-30 · **Owner:** Carol
**Depends on:** 007 (real content)
**References:** https://ai-2027.com (layout & reading voice) · https://sarshar.dev (menu headings & content architecture)

## Owner request (30 Nov, three messages merged)

1. Style the site like **ai-2027.com**, with the **menu on the left side**.
2. Keep **sarshar.dev's menu headings**.
3. Model the **content** on sarshar.dev; **skip any page without strong content**.
4. CV = on-page section **plus PDF download** (answered in chat).

## Decisions

| Question | Decision | Why |
|---|---|---|
| Structure | **One long scrolling page**, left dot-rail menu with scrollspy | That IS the ai-2027 experience; reviewers read top-to-bottom and never miss a section |
| Headings | `about · research · publications · cv · teaching · talks · software` — Sarshar's set & order | Owner asked to keep them |
| `team` | **Skipped** | Owner rule: skip pages without great content. A one-person "team" reads as inflation |
| Experience | Lives **inside the cv section** (timeline), like on a professor's site | Sarshar has no "experience" heading; industry roles belong on the CV |
| Projects | Live under **software** | Sarshar's "software" = his packages; Carol's = uqcalibrate + systems |
| Theme | **Palette untouched** — the light "Lab Paper" theme was already tuned to the ai-2027 look (tokens carry contrast ratios); dark + sunshine stays one toggle away | Don't re-tune a verified ramp for a 2-point hex difference |
| Old URLs | `/projects → /#software`, `/experience → /#cv`, `/research → /#research` redirects | Cool URIs don't change — links already shared keep working |
| CV PDF | Button points at `/cv.pdf` (public/); Carol supplies the real PDF | Never generate a divergent CV; her document is authoritative |

## New pieces

- `sections` registry in content.ts — single source of truth for rail, mobile menu, and section order
- `SideRail.tsx` — fixed left rail: line + dot + label per section; IntersectionObserver scrollspy (the middle-band trick: a section is "current" while it crosses the viewport's middle), hidden below xl
- `src/sections/*` — About (hero + essay + panel + stats + contributions), Research (new research-statement prose), Publications, Cv (download + education + experience timeline + skills), Teaching (new: 4 CSULB TA courses), Talks, Software (uqcalibrate first)
- `Scroll.tsx` assembles them; `Navbar` slims down (brand + cv.pdf + theme toggle; hamburger = anchors on mobile)

## Content rules

All new prose (research statement, teaching) states only CV-verified facts; the
`team` heading is omitted entirely rather than padded.

## Verification

tsc + build clean · full-page light & dark screenshots · scrollspy checked in
headless Chromium · legacy-route redirects land on the right anchors.
