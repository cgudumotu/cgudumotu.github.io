import { usePageTitle } from '../hooks/usePageTitle';
import { research, scholarStats, profile } from '../data/content';
import type { Publication } from '../data/content';
import SectionHeading from '../components/SectionHeading';

const TYPE_BADGE: Record<Publication['type'], string> = {
  journal: 'text-data-alt border-data-alt/40 bg-data-alt/10',
  conference: 'text-syntax-violet border-syntax-violet/40 bg-syntax-violet/10',
  preprint: 'text-syntax-orange border-syntax-orange/40 bg-syntax-orange/10',
  article: 'text-data border-data/40 bg-data/10',
};

/* The primary link's label follows the publication TYPE — a conference
   paper links to proceedings, not a "journal DOI". Data-driven labels
   beat hard-coded strings: add a type, add a row, no JSX changes. */
const LINK_LABEL: Record<Publication['type'], string> = {
  journal: 'journal (DOI) →',
  conference: 'proceedings (ACL) →',
  preprint: 'preprint →',
  article: 'publisher →',
};

export default function Publications() {
  usePageTitle('Publications');
  const scholar = profile.socials.find((s) => s.label === 'Google Scholar');
  const maxCount = Math.max(...scholarStats.perYear.map((d) => d.count));

  return (
    <section className="section">
      <div className="container-content">
        <SectionHeading code="publications" title="Publications" />

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(300px,340px)]">
          <div className="max-w-3xl space-y-4">
            {research.publications.map((pub) => (
              <article key={pub.title} className="card card-hover p-5">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className={`rounded-full border px-2 py-0.5 font-mono text-[11px] ${TYPE_BADGE[pub.type]}`}>
                    {pub.type}
                  </span>
                  <span className="font-mono text-xs text-fg-faint">{pub.year}</span>
                </div>
                <h3 className="text-[15px] font-semibold leading-snug text-fg">{pub.title}</h3>
                <p className="mt-1 font-mono text-xs text-fg-faint">
                  {pub.authors} · <span className="italic">{pub.venue}</span>
                </p>
                {pub.note && <p className="mt-2 text-[13px] text-fg-faint">{pub.note}</p>}
                {(pub.link || pub.preprint) && (
                  <div className="mt-3 flex flex-wrap gap-4">
                    {pub.link && (
                      <a href={pub.link} target="_blank" rel="noreferrer" className="link font-mono text-xs">
                        {pub.linkLabel ?? LINK_LABEL[pub.type]}
                      </a>
                    )}
                    {pub.preprint && (
                      <a href={pub.preprint} target="_blank" rel="noreferrer" className="link font-mono text-xs">
                        preprint (arXiv) →
                      </a>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>

          {/* ── Scholar panel — the citation record, from the profile ── */}
          <aside className="lg:sticky lg:top-10 lg:self-start">
            <div className="panel p-5">
              <span className="year-pill">CITED BY</span>

              <div className="mt-5 flex items-baseline gap-10">
                <div>
                  <p className="font-mono text-4xl font-semibold text-fg">{scholarStats.citations}</p>
                  <p className="mono-label mt-1">citations</p>
                </div>
                <div>
                  <p className="font-mono text-4xl font-semibold text-fg">{scholarStats.hIndex}</p>
                  <p className="mono-label mt-1">h-index</p>
                </div>
              </div>

              {/* Citations per year — the Scholar bar chart, redrawn in
                  site colors. Heights scale to the best year. */}
              <div className="mt-6 flex items-end gap-2.5" aria-label="Citations per year">
                {scholarStats.perYear.map((d) => (
                  <div key={d.year} className="flex flex-1 flex-col items-center gap-1.5">
                    <span className="font-mono text-[10px] text-fg-muted">{d.count}</span>
                    <div
                      className="w-full rounded-sm bg-accent/85"
                      style={{ height: `${Math.max(6, (d.count / maxCount) * 64)}px` }}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[10px] text-fg-faint">{d.year}</span>
                  </div>
                ))}
              </div>

              <p className="mt-5 border-t border-line/70 pt-3 font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-fg-faint">
                source: Google Scholar · {scholarStats.asOf}
              </p>
              {scholar && (
                <a
                  href={scholar.url}
                  target="_blank"
                  rel="noreferrer"
                  className="link mt-2 inline-block font-mono text-xs"
                >
                  full profile ↗
                </a>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
