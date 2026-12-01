import { usePageTitle } from '../hooks/usePageTitle';
import { teaching, research } from '../data/content';
import SectionHeading from '../components/SectionHeading';

/** /teaching — teaching & talks on one page (owner request, 30 Nov). */
export default function Teaching() {
  usePageTitle('Teaching & Talks');

  return (
    <section className="section">
      <div className="container-content">
        <SectionHeading code="teaching & talks" title="Teaching & talks" lead={teaching.intro} />

        <div className="grid max-w-4xl gap-4 sm:grid-cols-2">
          {teaching.courses.map((c) => (
            <article key={c.code} className="card card-hover p-5">
              <div className="flex items-center justify-between gap-2">
                <p className="font-mono text-sm font-semibold text-accent">{c.code}</p>
                <span
                  className={[
                    'rounded-full border px-2 py-0.5 font-mono text-[11px]',
                    c.level === 'Graduate'
                      ? 'border-data-alt/40 bg-data-alt/10 text-data-alt'
                      : 'border-line text-fg-faint',
                  ].join(' ')}
                >
                  {c.level.toLowerCase()}
                </span>
              </div>
              <h3 className="mt-2 text-[15px] font-semibold text-fg">{c.title}</h3>
              <p className="mt-1 font-mono text-xs text-fg-faint">
                {c.role} · {c.org} · {c.term}
              </p>
            </article>
          ))}
        </div>

        {/* ── Talks ── */}
        <h3 className="mb-4 mt-14 font-mono text-sm uppercase tracking-[0.12em] text-accent">
          invited talks
        </h3>
        <ul className="max-w-4xl space-y-3">
          {research.talks.map((t) => (
            <li key={t.title} className="card p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="tag-accent">{t.badge}</span>
                <span className="font-mono text-xs text-fg-faint">{t.year}</span>
              </div>
              <p className="mt-3 text-lg font-semibold tracking-tight text-fg">{t.title}</p>
              {t.subtitle && (
                <p className="mt-0.5 font-serif text-[15px] italic text-fg-muted">{t.subtitle}</p>
              )}
              <p className="mt-3 font-mono text-xs text-fg-faint">
                {t.course} · {t.org}
                {t.audience && <> · {t.audience}</>}
              </p>
              {t.abstract && (
                <p className="mt-4 max-w-prose text-sm leading-relaxed text-fg-muted">{t.abstract}</p>
              )}
              {t.outline && (
                <p className="mt-3 max-w-prose font-mono text-[11px] leading-relaxed text-fg-faint">
                  {t.outline}
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
