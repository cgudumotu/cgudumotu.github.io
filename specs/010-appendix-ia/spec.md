# Spec 010 — Four headings, an appendix dropdown, research story as homepage

**Status:** implemented · **Date:** 2026-11-30 · **Owner:** Carol
**Builds on:** 009 (pages + narrative)

## Owner request (verbatim intent)

1. A dropdown menu like ai-2027's **Supplements**.
2. Too many headings; keep only **four**: Engineering, Software, ⟨supplements-word⟩, About.
3. Remove the `/` prefix on menu items.
4. **Homepage = the research story** (like ai-2027 opening on the scenario).
5. Under the dropdown: teaching, talks, publications, CV — plus **Saint & Sage Labs**
   (Carol is the engineer behind it) and **ISF** (her philanthropy; **faithbot** coming soon).

## Decisions

| Question | Decision |
|---|---|
| Supplements word | **appendix** — the academic cousin of "Supplements"; fits the paper voice. One string in content.ts to rename. |
| Menu | `engineering · software · appendix ▾ · about` + theme toggle. `cv ↓` moved INTO the dropdown. No slash prefixes anywhere (mobile `~/` removed too). |
| Routes | `/` = The 95% Problem narrative (was /research; old URL redirects home). `/about` = the former front door. `/ventures` = new page for Saint & Sage Labs + ISF/faithbot. |
| Dropdown behavior | Click-to-toggle + closes on outside click, Escape, or selection (hover-only menus fail on touch; click works everywhere). aria-haspopup/aria-expanded set. |
| Ventures copy | Only what Carol stated: she builds the technology for Saint & Sage Labs; ISF is her philanthropy and faithbot is "coming soon" (badged). **No invented links** — hrefs land in content.ts when real. |
| Section codes | Page kickers drop their stale numbers (`02. research` → `research`). |

## Verification

tsc + build clean · screenshots: home story, dropdown open, about · redirects
(/research→/, /projects→/software, /experience→/engineering) re-tested.
