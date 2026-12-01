import { Link } from 'react-router-dom';
import { usePageTitle } from '../hooks/usePageTitle';
import { profile } from '../data/content';
import Typewriter from '../components/Typewriter';
import TerminalWindow from '../components/TerminalWindow';

/**
 * /about — hero + terminal, nothing else. Lean by owner request
 * (spec 009): no stats row, no contribution graph, no status badge —
 * and no work-essay band or telemetry panel (removed 1 Dec).
 */
export default function About() {
  usePageTitle('About');

  return (
    <>
      {/* ─────────────────────────── Hero ─────────────────────────── */}
      <section className="section">
        <div className="container-content grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="animate-fade-up">
            {/* The big serif name now lives in the MASTHEAD (spec 009
                rev C) — repeating it here would say it twice on one
                screen. The h1 stays for structure, invisibly. */}
            <h1 className="sr-only">{profile.name} — about</h1>

            <p className="mb-3 font-mono text-sm text-fg-faint">
              <span className="text-accent">~/{profile.firstName.toLowerCase()}</span>{' '}
              <span className="text-accent/60">$</span> whoami
            </p>

            <p className="min-h-[1.75rem] text-base sm:text-lg">
              <span className="font-mono text-accent/70">&gt; </span>
              <Typewriter lines={profile.typewriterLines} />
            </p>

            {/* heroIntro is a list of paragraphs — content stays in
                content.ts, the page only decides spacing. */}
            <div className="mt-5 max-w-xl space-y-3">
              {profile.heroIntro.map((para) => (
                <p key={para.slice(0, 32)} className="leading-relaxed text-fg-muted">
                  {para}
                </p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/software" className="btn-primary">
                view software →
              </Link>
              {/* mailto in a new tab (owner request): the page stays open
                  while the mail client takes over. */}
              <a
                href={`mailto:${profile.contactEmail}`}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                get in touch
              </a>
            </div>
          </div>

          {/* Terminal side — a real session: uqcalibrate 0.1.0 on PyPI. */}
          <div className="animate-fade-up">
            <TerminalWindow title={`${profile.firstName.toLowerCase()}@portfolio: ~/uq`}>
              <p>
                <span className="text-data">➜</span> <span className="text-data-alt">~/uq</span>{' '}
                <span className="text-fg">pip install uqcalibrate</span>
              </p>
              <p className="mt-2 text-fg-faint">
                <span className="text-data">✓</span> Successfully installed uqcalibrate-0.1.0
              </p>
              <p className="mt-2">
                <span className="text-data">➜</span> <span className="text-data-alt">~/uq</span>{' '}
                <span className="text-fg">python -q</span>
              </p>
              <p>
                <span className="text-syntax-violet">&gt;&gt;&gt;</span>{' '}
                <span className="text-fg">from uqcalibrate import evaluate</span>
              </p>
              <p>
                <span className="text-syntax-violet">&gt;&gt;&gt;</span>{' '}
                <span className="text-fg">evaluate(y, mean, std)</span>
              </p>
              <p className="text-fg-muted">
                95% promised · <span className="text-accent">64.5%</span> delivered —{' '}
                <span className="text-accent">OVERCONFIDENT</span>
              </p>
              <p className="mt-2">
                <span className="text-data">➜</span> <span className="text-data-alt">~/uq</span>{' '}
                <span className="animate-blink text-accent">▍</span>
              </p>
            </TerminalWindow>
          </div>
        </div>
      </section>

      {/* "The work" essay + telemetry panel removed on owner request
          (1 Dec); "Reviewing my credentials?" band removed 30 Nov —
          the menu already takes reviewers everywhere. */}
    </>
  );
}
