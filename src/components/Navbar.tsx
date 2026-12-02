import { useEffect, useRef, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { nav, appendix, profile } from '../data/content'
import type { AppendixItem } from '../data/content'
import ThemeToggle from './ThemeToggle'

/**
 * The MASTHEAD (spec 010): four headings, ai-2027 style —
 * engineering · software · appendix ▾ · about — menu top right in one
 * line, the big serif name top left (the name is the way home to the
 * research story). No slash prefixes (owner request).
 *
 * The appendix dropdown opens on CLICK, not hover: hover menus fail on
 * touch screens and flicker at the edges. It closes on outside click,
 * on Escape, and after choosing — the three exits users reach for.
 */

function AppendixEntry({ item, onPick }: { item: AppendixItem; onPick: () => void }) {
  const cls =
    'flex items-center justify-between gap-3 rounded-md px-3 py-2 font-mono text-sm ' +
    'text-fg-muted transition-colors hover:bg-accent-soft/40 hover:text-accent'
  const badge = item.note && <span className="tag text-[10px]">{item.note}</span>
  if (item.to) {
    return (
      <Link to={item.to} className={cls} onClick={onPick}>
        {item.label} {badge}
      </Link>
    )
  }
  return (
    <a href={item.href} download={item.download} className={cls} onClick={onPick}>
      {item.label} {badge}
    </a>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false) // mobile panel
  const [drop, setDrop] = useState(false) // appendix dropdown
  const dropRef = useRef<HTMLLIElement>(null)
  const { pathname } = useLocation()

  /* Close the dropdown from the outside world: a click elsewhere or the
     Escape key. Listeners exist only while it is open — add on open,
     remove on close — so the page pays nothing the rest of the time. */
  useEffect(() => {
    if (!drop) return
    const onDown = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) setDrop(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrop(false)
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [drop])

  const allAppendix = [...appendix.items, ...appendix.ventures]
  const appendixActive = allAppendix.some(
    (i) => i.to && pathname.startsWith(i.to.split('#')[0]),
  )

  const linkClasses = ({ isActive }: { isActive: boolean }) =>
    ['font-mono text-sm transition-colors px-1 py-0.5', isActive ? 'text-accent' : 'text-fg-faint hover:text-fg'].join(' ')

  return (
    /* No bottom hairline (owner request, 30 Nov) — the masthead floats
       on the paper like ai-2027's. */
    <header>
      <div className="container-content pb-7 pt-5">
        {/* ── Menu — one thin line, top right (desktop) ── */}
        <div className="hidden items-center justify-end gap-6 lg:flex">
          <ul className="flex items-center gap-6">
            <li>
              {/* `end`: the research tab points at "/" and must not stay
                  lit on every other route (NavLink matches prefixes). */}
              <NavLink to={nav[0].to} end={nav[0].to === '/'} className={linkClasses}>
                {nav[0].label}
              </NavLink>
            </li>
            <li>
              <NavLink to={nav[1].to} className={linkClasses}>
                {nav[1].label}
              </NavLink>
            </li>
            <li>
              <NavLink to={nav[2].to} className={linkClasses}>
                {nav[2].label}
              </NavLink>
            </li>

            {/* appendix ▾ */}
            <li className="relative" ref={dropRef}>
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={drop}
                onClick={() => setDrop((v) => !v)}
                className={[
                  'flex items-center gap-1 px-1 py-0.5 font-mono text-sm transition-colors',
                  appendixActive || drop ? 'text-accent' : 'text-fg-faint hover:text-fg',
                ].join(' ')}
              >
                {appendix.label}
                <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" className={drop ? 'rotate-180 transition-transform' : 'transition-transform'}>
                  <path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>

              {drop && (
                <div
                  role="menu"
                  className="absolute right-0 top-full z-50 mt-2 w-60 rounded-xl2 border border-line bg-surface p-1.5 shadow-paper"
                >
                  {appendix.items.map((item) => (
                    <AppendixEntry key={item.label} item={item} onPick={() => setDrop(false)} />
                  ))}
                  <div className="mx-2 my-1.5 border-t border-line" />
                  {appendix.ventures.map((item) => (
                    <AppendixEntry key={item.label} item={item} onPick={() => setDrop(false)} />
                  ))}
                </div>
              )}
            </li>

            <li>
              <NavLink to={nav[3].to} className={linkClasses}>
                {nav[3].label}
              </NavLink>
            </li>
          </ul>
          <ThemeToggle />
        </div>

        {/* ── Mobile top row ── */}
        <div className="flex items-center justify-end gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="rounded-md border border-line-strong/25 p-2 text-fg-muted hover:border-accent hover:text-accent"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>

        {/* ── Title block — top left; the name goes home to the story ── */}
        <div className="mt-2">
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="font-serif text-4xl font-semibold leading-tight tracking-tight text-fg sm:text-5xl"
          >
            {profile.name}
          </Link>
          {/* The byline, clickable (owner request): each word routes to
              its home. Same serif voice; the link only shows its hand
              on hover. */}
          <p className="mt-2.5 font-serif text-[15px] text-fg-muted sm:text-lg">
            {profile.titleLinks.map((t, i) => (
              <span key={t.label}>
                {i > 0 && <span className="text-fg-faint"> · </span>}
                <Link to={t.to} className="transition-colors hover:text-accent hover:underline hover:decoration-accent/40 hover:underline-offset-4">
                  {t.label}
                </Link>
              </span>
            ))}
          </p>
        </div>
      </div>

      {/* Mobile panel */}
      {open && (
        <div id="mobile-menu" className="border-t border-line bg-canvas/95 backdrop-blur-md lg:hidden">
          <ul className="container-content flex flex-col py-3">
            {nav.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    [
                      'block border-l-2 py-2.5 pl-4 font-mono text-sm transition-colors',
                      isActive ? 'border-accent text-accent' : 'border-transparent text-fg-faint hover:text-fg',
                    ].join(' ')
                  }
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li className="mt-2 border-t border-line pt-2">
              <p className="mono-label py-1.5 pl-4">{appendix.label}</p>
            </li>
            {[...appendix.items, ...appendix.ventures].map((item) => (
              <li key={item.label}>
                {item.to ? (
                  <Link
                    to={item.to}
                    className="block border-l-2 border-transparent py-2 pl-8 font-mono text-sm text-fg-faint hover:text-fg"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                    {item.note && <span className="tag ml-2 text-[10px]">{item.note}</span>}
                  </Link>
                ) : (
                  <a
                    href={item.href}
                    download={item.download}
                    className="block border-l-2 border-transparent py-2 pl-8 font-mono text-sm text-fg-faint hover:text-fg"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
