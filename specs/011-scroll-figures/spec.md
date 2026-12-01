# Spec 011 — Scroll-companion figures on the research story

**Status:** implemented · **Date:** 2026-11-30 · **Owner:** Carol
**Builds on:** 010 (story as homepage)

## Owner request

ai-2027's signature mechanic: as the reader scrolls the story, the right side
should show the matching figures/graphs — "take the graphs and images from my
repo and put the figures alongside as we scroll down."

## The figures (all real, provenance in every caption)

| Beat | Figure | Source |
|---|---|---|
| the question | `coverage-promise.png` | **Computed live with uqcalibrate 0.1.0** (band, coverage, Wilson verdict from `evaluate()`), drawn in the site palette |
| the benchmark | `bands-five-models.png` | **Committed output of the reproduction pipeline** (`uq/reproduce/output/figures/bands_all_models_run0.png`) |
| ground rules | — (keeps the previous figure on stage) | |
| the twist | `correction-ladder.png` | **Committed pipeline output** (`donn_ladder_run0.png`): 91.0% → 66.0% → 65.0% as each fix lands |
| the correction | `published-vs-corrected.png` | **Drawn from the thesis repo README's corrected Table 32** (slope chart; DONN 89.05 → 64.5 onto the ≈65% ceiling) |
| the package | `package-fix.png` | **Computed live with uqcalibrate 0.1.0**: `evaluate()` flags OVERCONFIDENT (73.0%), `fit_scaling()` ×1.75, after 94.5% — shuffled held-out split |
| what's next | — | |

Figures the repo's own pipeline committed keep their original matplotlib look
(they are artifacts, not decorations); the three new ones use the site palette.
The `donn_arch_em*` box plots were reviewed and skipped (not story-relevant).

## Mechanics

- The same middle-band `useScrollSpy` that drives the left rail picks the
  figure "on stage" in the sticky right panel; a beat without a figure keeps
  the nearest previous figure up, so the panel never blanks mid-story.
- `key={src}` remounts the figure card on change, replaying the fade-up
  animation — a crossfade with zero animation code.
- **Mobile** (no second column): each figure renders inline beneath its own
  beat. Every reader sees every figure.
- The 95%-Problem numbers card stays pinned beneath the figure.
- Images live in `public/figures/` (~0.9 MB total, lazy-loaded inline).

## Honesty rules

Nothing synthetic is passed off as an experiment result: the two pipeline PNGs
are bit-identical to the repo's committed output; the three generated ones are
demonstrations computed by the released package and say so in their captions.

## Verification

Build clean · scrollspy stage-swap exercised headless at three scroll depths ·
mobile inline figures checked at 390px.
