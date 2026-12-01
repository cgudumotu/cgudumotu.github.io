/**
 * DATA FOR THE TELEMETRY PANEL (the home-page dashboard).
 *
 * The panel prefers LIVE numbers from the GitHub API (src/hooks/useGitHub).
 * Everything in this file is either configuration (which skills to show)
 * or the FALLBACK shown while the API loads / if it is rate-limited.
 */

export const GITHUB_USER = 'cgudumotu'
export const GITHUB_URL = `https://github.com/${GITHUB_USER}`

/* ------------------------------------------------------------------ */
/* Skill meters — htop-style gauges                                    */
/* ------------------------------------------------------------------ */
/* `level` is 0–10 and is a SELF-ASSESSMENT — calibrated honestly;
   reviewers trust a 6 next to a 9 far more than a row of 10s. */

export const skills: { label: string; level: number }[] = [
  { label: 'python', level: 9 },
  { label: 'uncertainty-quant', level: 8 },
  { label: 'testing & ci', level: 8 },
  { label: 'fastapi/postgres', level: 7 },
  { label: 'typescript/react', level: 6 },
  { label: 'cloud/aws', level: 4 }, // honest: still learning this
]

/* ------------------------------------------------------------------ */
/* Fallbacks while the GitHub API loads (or if it's rate-limited)      */
/* ------------------------------------------------------------------ */

/** Conservative fallbacks for github.com/cgudumotu — the live API
 *  replaces every one of these in the visitor's browser. Only repos
 *  verified public (uq, uncertainty-quantification-dnn) are counted. */
export const fallback = {
  repos: 2, // verified public 2026-11; live API supplies the real count
  stars: 0, // live API supplies the real sum
  since: 2023, // live API supplies created_at year
  languages: [
    { label: 'Python', percent: 85 },
    { label: 'Jupyter', percent: 10 },
    { label: 'Other', percent: 5 },
  ], // live API computes the real split
  activity: [
    { year: 2023, cumulative: 1 },
    { year: 2024, cumulative: 1 },
    { year: 2025, cumulative: 1 },
    { year: 2026, cumulative: 2 },
  ], // live API derives the real curve
}

/* ------------------------------------------------------------------ */
/* Facts that do NOT come from GitHub                                  */
/* ------------------------------------------------------------------ */

export const papers = 3 // CPC 2025 (journal) · RANLP 2023 (conference) · Springer 2023 (chapter)

/** The status line under the chart: shipped / building / exploring. */
export const status = [
  // shipped: uqcalibrate 0.1.0 (PyPI) · thesis correction · RAG pipeline · NER systems
  { glyph: '▲', label: 'shipped', count: 4, tone: 'accent' as const },
  // building: FinTech platform (Enigma) · uqcalibrate roadmap
  { glyph: '●', label: 'building', count: 2, tone: 'fg' as const },
  // exploring: calibration under distribution shift · conformal methods
  { glyph: '○', label: 'exploring', count: 2, tone: 'faint' as const },
]

export const panelCaption =
  'uncertainty quantification for deep learning · production FinTech systems'
