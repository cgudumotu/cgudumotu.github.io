import { useEffect, useRef, useState } from 'react';
import { usePageTitle } from '../hooks/usePageTitle';
import { researchNarrative, profile } from '../data/content';
import { useScrollSpy } from '../hooks/useScrollSpy';
import SectionHeading from '../components/SectionHeading';

type Figure = NonNullable<(typeof researchNarrative.beats)[number]['figure']>;

/**
 * Intrinsic pixel size of every figure (width, height), so the browser
 * reserves space before the file loads — no layout shift, and deep
 * links land true.
 */
const FIGURE_DIMS: Record<string, [number, number]> = {
  '/figures/coverage-promise.png': [1480, 880],
  '/figures/published-vs-corrected.png': [1480, 920],
  '/figures/bands-1-simple-nn.png': [630, 518],
  '/figures/bands-2-deep-operator-nn.png': [630, 518],
  '/figures/bands-3-deep-ensemble.png': [630, 518],
  '/figures/bands-4-bayesian-nn.png': [630, 518],
  '/figures/bands-5-mc-dropout.png': [630, 518],
  '/figures/ladder-1-rung1-published.png': [650, 518],
  '/figures/ladder-2-rung2-total-variance.png': [650, 518],
  '/figures/ladder-3-rung3-196sigma.png': [650, 518],
  '/figures/package-1-before.png': [1440, 880],
  '/figures/package-2-after.png': [1440, 880],
};

const { beats } = researchNarrative;

/** The figures a beat contributes to the stage (panels, or the single figure). */
function itemsOf(i: number): Figure[] | null {
  const b = beats[i];
  if (b.panels && b.panels.length > 0) return b.panels;
  if (b.figure) return [b.figure];
  return null;
}

/** Nearest beat at-or-above `idx` that contributes figures. */
function providerFor(idx: number): number {
  for (let i = idx; i >= 0; i -= 1) if (itemsOf(i)) return i;
  return -1;
}

/**
 * / — The 95% Problem.
 *
 * THE STAGE (spec 011 rev D, owner request): on desktop every figure
 * lives in the RIGHT column only — the numbers card stays pinned on
 * top, and beneath it ONE figure at a time, advancing through a beat's
 * panels as the reader scrolls through that beat (a "2 / 5" indicator
 * keeps the reader oriented). Prose stays a clean single column. On
 * phones, with no right column, figures render inline with their beat.
 */
export default function Research() {
  usePageTitle();
  const { title, dek, panel } = researchNarrative;
  const scholar = profile.socials.find((s) => s.label === 'Google Scholar');

  const activeBeat = useScrollSpy(beats.map((b) => b.id));
  const activeBeatRef = useRef(activeBeat);
  activeBeatRef.current = activeBeat;

  const [zoom, setZoom] = useState<Figure | null>(null);
  const [panelIdx, setPanelIdx] = useState(0);

  /* Lightbox exits: ×, backdrop, Escape. */
  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoom(null);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [zoom]);

  /* Which panel is on stage: progress through the providing beat picks
     the panel — scroll 40% of the way through "the benchmark" and you
     are on panel 2 of 5. rAF-throttled; one listener for the page. */
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const idxActive = Math.max(
        0,
        beats.findIndex((b) => b.id === activeBeatRef.current),
      );
      const provider = providerFor(idxActive);
      if (provider < 0) return;
      const items = itemsOf(provider);
      if (!items) return;
      if (items.length < 2) {
        setPanelIdx(0);
        return;
      }
      // A finished stack (reader moved past its beat) rests on its last panel.
      if (provider !== idxActive) {
        setPanelIdx(items.length - 1);
        return;
      }
      const el = document.getElementById(beats[provider].id);
      if (!el) return;
      const r = el.getBoundingClientRect();
      const mid = window.innerHeight * 0.45;
      const progress = Math.min(0.999, Math.max(0, (mid - r.top) / r.height));
      setPanelIdx(Math.floor(progress * items.length));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const activeIdx = Math.max(
    0,
    beats.findIndex((b) => b.id === activeBeat),
  );
  const providerIdx = providerFor(activeIdx);
  const stageList = providerIdx >= 0 ? itemsOf(providerIdx) : null;
  const stageIdx = stageList ? Math.min(Math.max(panelIdx, 0), stageList.length - 1) : 0;
  const stageFigure = stageList ? stageList[stageIdx] : undefined;

  const figureCard = (f: Figure) => (
    <figure>
      <button
        type="button"
        onClick={() => setZoom(f)}
        className="panel block w-full cursor-zoom-in p-2 transition-colors hover:border-accent/70"
        aria-label={`Enlarge figure: ${f.alt}`}
      >
        <img
          src={f.src}
          alt={f.alt}
          loading="lazy"
          width={FIGURE_DIMS[f.src]?.[0]}
          height={FIGURE_DIMS[f.src]?.[1]}
          className="h-auto w-full"
        />
      </button>
      <figcaption className="mt-2.5 text-[12.5px] leading-relaxed text-fg-muted">
        {f.caption} <span className="font-mono text-[11px] text-fg-faint">· click to enlarge</span>
      </figcaption>
    </figure>
  );

  const numbersCard = (
    <div className="panel p-4">
      <span className="year-pill">{panel.pill}</span>
      <dl className="mt-3 space-y-2">
        {panel.rows.map((r) => (
          <div
            key={r.label}
            className="flex items-baseline justify-between gap-4 border-b border-line/70 pb-1.5"
          >
            <dt className="mono-label">{r.label}</dt>
            <dd className="font-mono text-base font-semibold text-fg">{r.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-fg-faint">
        {panel.caption}
      </p>
    </div>
  );

  return (
    <section className="section">
      <div className="container-content">
        <SectionHeading code="research" title={title} lead={dek} />

        {/* Mobile: the numbers card opens the story inline */}
        <div className="mb-10 lg:hidden">{numbersCard}</div>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(380px,440px)]">
          {/* ── The narrative — clean single column on desktop ── */}
          <div>
            {beats.map((b) => (
              /* Beats whose panels moved to the right column get extra
                 scroll room (desktop), so the stage advances at reading
                 pace instead of flashing through five panels in two
                 paragraphs. */
              <article
                key={b.id}
                id={b.id}
                className={[
                  'mb-14 scroll-mt-24 last:mb-0',
                  // Prose carries the scroll now; a sliver of cushion on the
                  // five-panel beat only, so panel 5 gets its moment.
                  b.panels && b.panels.length >= 4 ? 'lg:pb-[6vh]' : '',
                ].join(' ')}
              >
                <p className="mono-label mb-2">
                  <span className="text-accent">{b.kicker}</span> · {b.label}
                </p>
                <h2 className="font-serif text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
                  {b.heading}
                </h2>
                <div className="prose-paper mt-4 max-w-prose">
                  {b.body.map((p) => (
                    <p key={p.slice(0, 40)}>{p}</p>
                  ))}
                </div>

                {/* Phones only: figures inline with their beat */}
                {b.figure && <div className="mt-6 lg:hidden">{figureCard(b.figure)}</div>}
                {b.panels && (
                  <div className="mt-8 max-w-prose space-y-8 lg:hidden">
                    {b.panels.map((p) => (
                      <div key={p.src}>{figureCard(p)}</div>
                    ))}
                  </div>
                )}
              </article>
            ))}

            <div className="mt-10 flex flex-wrap gap-4">
              {scholar && (
                <a href={scholar.url} target="_blank" rel="noreferrer" className="btn-ghost">
                  gs · Google Scholar ↗
                </a>
              )}
              <a
                href="https://sarshar.dev/team/"
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                csml lab · team ↗
              </a>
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

          {/* ── The right column: numbers pinned, one figure beneath ── */}
          <aside className="hidden lg:sticky lg:top-6 lg:block lg:self-start">
            {numbersCard}

            {stageFigure && (
              <div key={stageFigure.src} className="mt-5 animate-fade-up">
                {stageList && stageList.length > 1 && (
                  <p className="mb-2 font-mono text-[11px] text-fg-faint">
                    <span className="text-accent">{beats[providerIdx].label}</span> · figure{' '}
                    {stageIdx + 1} / {stageList.length} — keep scrolling
                  </p>
                )}
                {figureCard(stageFigure)}
              </div>
            )}
          </aside>
        </div>
      </div>

      {/* ── Lightbox ── */}
      {zoom && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoom.alt}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-ink-950/85 p-4 sm:p-8"
          onClick={() => setZoom(null)}
        >
          <figure
            className="max-h-full w-full max-w-6xl overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <img src={zoom.src} alt={zoom.alt} className="w-full rounded-md bg-paper-50 p-2 sm:p-3" />
            <figcaption className="mx-auto mt-4 max-w-3xl text-center text-sm leading-relaxed text-mist-100">
              {zoom.caption}
            </figcaption>
          </figure>
          <button
            type="button"
            onClick={() => setZoom(null)}
            aria-label="Close enlarged figure"
            className="absolute right-4 top-4 rounded-md border border-mist-700 p-2 text-mist-100 transition-colors hover:border-sunshine-500 hover:text-sunshine-500"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      )}
    </section>
  );
}
