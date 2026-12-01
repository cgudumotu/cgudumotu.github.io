import type { ExperienceItem } from '../data/content';

/** Vertical timeline — the yellow rail + node dots carry the eye down the page. */
export default function Timeline({ items }: { items: ExperienceItem[] }) {
  return (
    <ol className="relative ml-3 space-y-10 border-l border-line-strong/25 pl-8">
      {items.map((item) => (
        <li key={`${item.role}-${item.start}`} className="relative">
          {/* node dot */}
          <span
            className="absolute -left-[39px] top-1.5 h-3 w-3 rounded-full border-2 border-accent/60 bg-canvas"
            aria-hidden="true"
          />
          <p className="font-mono text-xs text-fg-faint">
            {item.start} — {item.end} · {item.location}
          </p>
          <h3 className="mt-1 text-lg font-semibold text-fg">{item.role}</h3>
          <p className="font-mono text-sm text-accent">
            @{' '}
            {item.orgUrl ? (
              <a href={item.orgUrl} target="_blank" rel="noreferrer" className="link">
                {item.org} ↗
              </a>
            ) : (
              item.org
            )}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-fg-faint">{item.summary}</p>

          <ul className="mt-3 space-y-1.5">
            {item.highlights.map((h) => (
              <li key={h} className="flex gap-2 text-[13px] leading-snug text-fg-muted">
                <span className="mt-0.5 shrink-0 font-mono text-accent">▹</span>
                {h}
              </li>
            ))}
          </ul>

          {/* Collapsible deep-dive (spec: layer, don't cut). Native
              <details> needs zero JavaScript and is keyboard-accessible
              for free — the browser already knows how to be an accordion. */}
          {item.details && (
            <div className="mt-4 space-y-1.5">
              {item.details.map((group) => (
                <details key={group.title} className="group rounded-lg border border-line bg-surface/60">
                  <summary className="cursor-pointer select-none list-none px-4 py-2.5 font-mono text-xs text-accent transition-colors hover:bg-accent-soft/30 [&::-webkit-details-marker]:hidden">
                    <span className="mr-1 inline-block transition-transform group-open:rotate-90">▸</span>{' '}
                    {group.title}
                  </summary>
                  <ul className="space-y-1.5 px-4 pb-3 pt-1">
                    {group.bullets.map((b) => (
                      <li key={b.slice(0, 40)} className="flex gap-2 text-[13px] leading-snug text-fg-muted">
                        <span className="mt-0.5 shrink-0 font-mono text-accent/60">·</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          )}

          <div className="mt-3 flex flex-wrap gap-1.5">
            {item.tags.map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </div>

          {/* Verifiable references — e.g. the CSML lab's team page */}
          {item.links && (
            <div className="mt-3 flex flex-wrap gap-4">
              {item.links.map((l) => (
                <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="link font-mono text-xs">
                  {l.label}
                </a>
              ))}
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
