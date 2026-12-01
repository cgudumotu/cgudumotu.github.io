# Spec 007 — Real content: every placeholder replaced with verified CV data

**Status:** implemented · **Date:** 2026-11-30 · **Owner:** Carol
**Depends on:** 006 (lean 5-route site)

## Goal

Article IV of the constitution: *nothing on the site may look real that isn't.*
This spec replaces every `[Placeholder]` / `TODO` in rendered pages with facts
from Carol's academic CV (30 Nov 2026) — and retires the fictional trading
narrative the scaffold shipped with.

## Owner decisions (recorded, not to be relitigated)

1. **Headline = "blend both":** `Software Engineer & Researcher · Uncertainty
   Quantification · FinTech`.
2. **GitHub account = `cgudumotu`** (the account the CV links to) — drives the
   live stats panel and contribution graph. Fallbacks in `panel.ts` are
   conservative and clearly commented.
3. **Hero terminal = a real session:** `pip install uqcalibrate` +
   `evaluate(y, mean, std)` with the real corrected verdict (95% promised,
   64.5% delivered, OVERCONFIDENT) — the thesis-erratum story in four lines.

## What changed

| File | Change |
|---|---|
| `src/data/content.ts` | profile, stats, evidence links, about, 5 real projects, 4 real roles, 3 real publications (CPC 2025 · RANLP 2023 · Springer 2023), the Oct 2026 CSUDH invited lecture |
| `src/data/panel.ts` | `GITHUB_USER='cgudumotu'`, honest skill levels, papers=3, real status counts, new caption |
| `src/pages/Home.tsx` | real hero terminal, essay rewritten ("applied to real systems"), featured-work lead |
| `src/pages/Projects.tsx` | lead no longer claims a proprietary trading platform |
| `src/pages/Research.tsx` | link label is type-aware (`LINK_LABEL` map) — a conference paper links to proceedings, not a "journal DOI" |
| `index.html` | title/description/OG match the new headline |

## Accuracy rules applied

- CPC byline keeps the journal's misspelling `Gudumotou [sic]` with a note —
  the citation must match the DOI record.
- Employer systems (Enigma platform, Jeeva.ai pipeline) list **no** repo links:
  proprietary code gets architecture + outcomes, never fake links.
- Erratum wording says exactly what is public: approved erratum, corrected
  tables in the repo README. No claim of a journal corrigendum (not filed).
- Fallback GitHub numbers count only repos verified public; the live API
  overwrites them in the visitor's browser.

## Verification

`tsc -b` clean · `npm run build` clean · full-page screenshots (dark + light,
home/projects/research) reviewed · live API confirmed rendering real
`cgudumotu` data (8 repos, 2026 contributions graph) in a headless browser.
