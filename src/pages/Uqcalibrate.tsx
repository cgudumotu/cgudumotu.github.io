import { Link } from 'react-router-dom';
import { usePageTitle } from '../hooks/usePageTitle';
import SectionHeading from '../components/SectionHeading';

/**
 * /uqcalibrate — the package's deep-dive page (spec 012): install, a
 * worked example whose output was RUN, not typed (honesty rule), the
 * design choices, and a roadmap that shows the project is alive.
 */

const EXAMPLE_CODE = `import numpy as np
from uqcalibrate import evaluate, fit_scaling

rng = np.random.default_rng(7)
mean = rng.normal(0.0, 2.0, 400)        # the model's predictions
y = mean + rng.normal(0.0, 1.0, 400)    # truth: noise sigma = 1.0
std = np.full(400, 0.6)                 # model claims sigma = 0.6

print(evaluate(y, mean, std).headline)
s = fit_scaling(y, mean, std)           # closed form: 1.619
print(evaluate(y, mean, std * s).headline)`;

const EXAMPLE_OUT = `OVERCONFIDENT: 95% promised, 77.5% delivered.
CONSISTENT: 95% promised, 94.5% delivered. No evidence of miscalibration.`;

const DESIGN_CHOICES = [
  'Coverage is judged with a 95% Wilson interval, never a bare percentage — CONSISTENT means “no evidence of a problem,” not “proof of calibration.”',
  'A “95%” band is mean ± 1.96σ. Never a rounded 2.',
  'Proper scoring rules (negative log-likelihood, interval score) sit beside coverage, so a model cannot win by gaming one metric.',
  'One function computes total predictive spread, by the law of total variance — every model goes through it.',
  'fit_scaling() is a closed-form NLL minimizer on held-out data: exact, fast, auditable.',
  'compare() names a winner only when the paired per-point lead clears two standard errors; epistemic-only models are reported, never ranked.',
];

const ROADMAP = [
  {
    tag: 'v0.1.0 · shipped',
    text: 'Regression calibration on PyPI — 107 tests at 100% line coverage, CI across Python 3.10–3.14 on Ubuntu and Windows, signed releases via Trusted Publishing.',
  },
  {
    tag: 'v0.2 · in progress',
    text: 'Classification calibration (reliability diagrams, expected calibration error) — then evals that test whether a language model’s stated confidence matches its accuracy.',
  },
  {
    tag: 'later',
    text: 'Calibration under distribution shift: what happens to a verdict when the data stops resembling the training set.',
  },
];

export default function Uqcalibrate() {
  usePageTitle('uqcalibrate');

  return (
    <section className="section">
      <div className="container-content">
        <SectionHeading
          code="uqcalibrate"
          title="uqcalibrate"
          lead="Does your model’s confidence survive contact with data? NumPy-only calibration checks for regression uncertainty."
        />

        <div className="max-w-3xl space-y-10">
          {/* ── install + links ── */}
          <div>
            <pre className="card overflow-x-auto p-4 font-mono text-sm text-fg">pip install uqcalibrate</pre>
            <div className="mt-3 flex flex-wrap gap-4">
              <a href="https://pypi.org/project/uqcalibrate/" target="_blank" rel="noreferrer" className="link font-mono text-xs">
                PyPI ↗
              </a>
              <a href="https://github.com/cgudumotu/uq" target="_blank" rel="noreferrer" className="link font-mono text-xs">
                GitHub ↗
              </a>
              <a href="https://github.com/cgudumotu/uq/blob/main/CHANGELOG.md" target="_blank" rel="noreferrer" className="link font-mono text-xs">
                changelog ↗
              </a>
            </div>
          </div>

          {/* ── thirty seconds ── */}
          <div>
            <h2 className="mb-3 font-serif text-2xl font-semibold tracking-tight text-fg">Thirty seconds</h2>
            <p className="prose-paper mb-4">
              A model claims σ = 0.6 where the true noise is 1.0 — overconfident by design. evaluate() catches it,
              fit_scaling() repairs it with a single closed-form factor.
            </p>
            <pre className="card overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-fg">{EXAMPLE_CODE}</pre>
            <pre className="mt-2 overflow-x-auto rounded-xl2 border border-accent/25 bg-accent-soft/30 p-4 font-mono text-[13px] leading-relaxed text-fg">{EXAMPLE_OUT}</pre>
            <p className="mt-2 font-mono text-[11px] text-fg-faint">
              Output verbatim — run with uqcalibrate 0.1.0 before this page was published.
            </p>
          </div>

          {/* ── before / after ── */}
          <div>
            <h2 className="mb-3 font-serif text-2xl font-semibold tracking-tight text-fg">What that looks like</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <figure>
                <div className="card overflow-hidden p-2">
                  <img
                    src="/figures/package-1-before.png"
                    alt="An overconfident band delivering 73.0% against a 95% promise"
                    width={1440}
                    height={880}
                    loading="lazy"
                    className="h-auto w-full rounded-lg"
                  />
                </div>
                <figcaption className="mt-2 font-mono text-[11px] leading-relaxed text-fg-faint">
                  Before — OVERCONFIDENT: 95% promised, 73.0% delivered on held-out data.
                </figcaption>
              </figure>
              <figure>
                <div className="card overflow-hidden p-2">
                  <img
                    src="/figures/package-2-after.png"
                    alt="The same model after fit_scaling, delivering 94.5%"
                    width={1440}
                    height={880}
                    loading="lazy"
                    className="h-auto w-full rounded-lg"
                  />
                </div>
                <figcaption className="mt-2 font-mono text-[11px] leading-relaxed text-fg-faint">
                  After — fit_scaling() finds ×1.75 in closed form: 94.5% delivered.
                </figcaption>
              </figure>
            </div>
          </div>

          {/* ── design choices ── */}
          <div>
            <h2 className="mb-3 font-serif text-2xl font-semibold tracking-tight text-fg">
              Design choices a statistician will recognize
            </h2>
            <ul className="space-y-2">
              {DESIGN_CHOICES.map((c) => (
                <li key={c.slice(0, 32)} className="flex gap-2 text-[14px] leading-relaxed text-fg-muted">
                  <span className="mt-0.5 shrink-0 font-mono text-accent">▹</span>
                  {c}
                </li>
              ))}
            </ul>
          </div>

          {/* ── roadmap ── */}
          <div>
            <h2 className="mb-3 font-serif text-2xl font-semibold tracking-tight text-fg">Roadmap</h2>
            <ol className="space-y-3">
              {ROADMAP.map((r) => (
                <li key={r.tag} className="card p-4">
                  <p className="font-mono text-xs text-accent">{r.tag}</p>
                  <p className="mt-1 text-[14px] leading-relaxed text-fg-muted">{r.text}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* ── provenance ── */}
          <p className="border-t border-line pt-4 text-[14px] leading-relaxed text-fg-faint">
            uqcalibrate exists because these exact checks caught an error in my own published thesis.{' '}
            <Link to="/#correction" className="link">
              That story, in full →
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
