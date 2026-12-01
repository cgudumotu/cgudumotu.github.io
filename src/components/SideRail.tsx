import { useLocation } from 'react-router-dom';
import { researchNarrative } from '../data/content';
import { useScrollSpy } from '../hooks/useScrollSpy';

/**
 * The CHAPTER rail (spec 009, rev B) — ai-2027's left timeline, scoped to
 * its real job: a table of contents for the one page that scrolls.
 *
 * The site MENU lives in the top bar (Navbar). This rail renders only on
 * /research, pinned top-left under the header, one dot per narrative
 * beat, lit by the scrollspy as the reader moves through the story.
 */
export default function SideRail() {
  const { pathname } = useLocation();
  // The story is the HOMEPAGE as of spec 010.
  const onStory = pathname === '/';
  const activeBeat = useScrollSpy(onStory ? researchNarrative.beats.map((b) => b.id) : []);

  if (!onStory) return null;

  return (
    <nav
      aria-label="Chapters"
      className="fixed left-5 top-44 z-40 hidden xl:block 2xl:left-8"
    >
      <ol className="space-y-0.5 border-l border-line-strong/25">
        {researchNarrative.beats.map((b) => {
          const active = activeBeat === b.id;
          return (
            <li key={b.id}>
              <a
                href={`#${b.id}`}
                aria-current={active ? 'location' : undefined}
                className="group flex items-center gap-3 py-1.5"
              >
                <span
                  aria-hidden="true"
                  className={[
                    'h-2 w-2 shrink-0 -translate-x-[4.5px] rounded-full border-2 transition-colors',
                    active
                      ? 'border-accent bg-accent'
                      : 'border-line-strong/40 bg-canvas group-hover:border-accent/70',
                  ].join(' ')}
                />
                <span
                  className={[
                    'rounded-md border px-2 py-0.5 font-mono text-[11px] leading-5 transition-all',
                    active
                      ? 'border-accent/50 bg-accent-soft/50 text-accent opacity-100'
                      : 'border-line bg-surface/95 text-fg-faint opacity-0 group-hover:opacity-100 2xl:opacity-100',
                  ].join(' ')}
                >
                  {b.label}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
