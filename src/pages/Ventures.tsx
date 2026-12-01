import { usePageTitle } from '../hooks/usePageTitle';
import { ventures } from '../data/content';
import SectionHeading from '../components/SectionHeading';

/**
 * /ventures — two sections (spec 010 rev C): Faith & Philanthropy, then
 * Entrepreneurship. Every blurb is the organization's own description,
 * condensed from its site — never "I built this" (owner rule, 30 Nov).
 */
export default function Ventures() {
  usePageTitle(ventures.title);

  return (
    <section className="section">
      <div className="container-content">
        <SectionHeading code="ventures" title={ventures.title} />

        {ventures.groups.map((group) => (
          <div key={group.id} id={group.id} className="mb-14 scroll-mt-24 last:mb-0">
            <h3 className="mb-5 font-serif text-2xl font-semibold tracking-tight text-fg">
              {group.title}
            </h3>
            <div className="grid max-w-4xl gap-4 sm:grid-cols-2">
              {group.items.map((v) => (
                <article key={v.id} id={v.id} className="card card-hover scroll-mt-24 p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-lg font-semibold text-fg">{v.name}</h4>
                    {v.badge && <span className="tag-accent">{v.badge}</span>}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-fg-muted">
                    {v.blurb}
                    {v.tail && (
                      <>
                        {v.tail.pre}
                        <a href={v.tail.url} target="_blank" rel="noreferrer" className="link">
                          {v.tail.label}
                        </a>
                        {v.tail.post}
                      </>
                    )}
                  </p>
                  {v.href && (
                    <div className="mt-4">
                      <a href={v.href} target="_blank" rel="noreferrer" className="link font-mono text-xs">
                        visit ↗
                      </a>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
