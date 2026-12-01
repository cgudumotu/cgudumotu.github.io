# Spec 009 — Separate pages, narrative research, top-left menu (owner revision of 008)

**Status:** implemented · **Date:** 2026-11-30 · **Owner:** Carol
**Supersedes parts of:** 008 (one-page scroll) — after local preview, Carol revised the structure.

## Owner corrections (verbatim intent, 30 Nov evening)

1. Menu items at the **top left** like ai-2027.com (the 008 rail floated mid-screen).
2. **Remove every mention of immigration reviewers** — site copy and code comments.
3. Remove the terminal line `# my own thesis made this mistake. I fixed the record.`
4. **Get in touch** → opens in a new tab, addressed to `carol.g@enigentgrp.com`.
5. **No CV section on the site** — CV is a download only (`cv ↓` in the header → /cv.pdf).
6. **Research = long-form narrative** like ai-2027; **every other heading = its own page**, no long scrolling.
7. New **engineering** page holding the industry roles (the old experience timeline).
8. Remove the **GitHub contribution graph**, the **stats row** (screenshot #4), and the
   **"Open to collaborations…" status badge** (follow-up message).

## Resulting architecture

- **Routes:** `/` (about) · `/research` (The 95% Problem narrative) · `/publications` ·
  `/teaching` · `/talks` · `/engineering` · `/software` · legacy redirects
  (`/projects→/software`, `/experience→/engineering`) · 404.
- **Masthead (rev C, after Carol's annotated ai-2027 screenshot):** the header is AI-2027's
  arrangement literally — her NAME large in serif at the top left with the title line under it
  (the authors-byline slot), the menu small at the top right of the same band, and the whole
  masthead NON-STICKY (it scrolls away; on /research the chapter rail takes over). The about
  hero no longer repeats the name (sr-only h1 for structure).
- **Menu (rev B, superseded by rev C above):** the page links sit in the
  **header, immediately right of the wordmark** — one left-aligned cluster in the top-left
  corner, visible at every desktop width (hamburger below lg). The vertical left rail is now
  only the **chapter TOC on /research** (one dot per narrative beat, scrollspy-lit, xl+) —
  which mirrors how ai-2027 itself is built: nav in the top band, timeline dots on the left
  for the scrolling story.
- **Research narrative:** `researchNarrative` in content.ts — title "The 95% Problem" (Carol's
  documented story framing: science-first, the twist mid-story, correction as a confident
  chapter, one calm dek clause disclosing the connection). Seven beats + a sticky right
  instrument panel with the headline numbers (95% promised · 89.05% published · 64.5% corrected
  · ≈65% ceiling · 1.6× bands · 15 values within 3 SE · 107 tests).
- **CV:** `cv ↓` header button → `/cv.pdf` (Carol supplies the PDF; never generated).

## Content & accuracy

Every narrative number is in the approved erratum / public README. No mention of any journal
corrigendum (not filed). **Note to Carol:** push the `uq` repo's erratum before (or with) the
site so each number on the page is publicly checkable.

## Verification

tsc + build clean · screenshots: about & research (light), research rail sub-dots mid-scroll ·
redirects re-tested.
