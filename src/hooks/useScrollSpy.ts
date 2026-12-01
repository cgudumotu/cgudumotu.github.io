import { useEffect, useState } from 'react'

/**
 * Which section is the reader on right now? — the hook behind the left rail.
 *
 * THE MIDDLE-BAND TRICK (how ai-2027-style rails work):
 * We shrink the observer's viewport with rootMargin to a thin horizontal
 * band around the middle of the screen (top -40%, bottom -55%). A section
 * counts as "current" exactly while its box overlaps that band.
 *
 * Why not "whichever section is visible"? Because two sections are visible
 * at every boundary — the answer flickers. A thin band crosses exactly one
 * section at a time (sections are taller than the band), so the answer is
 * stable and flips at the natural moment: when a section's content reaches
 * the center of your attention.
 *
 * Same IntersectionObserver reasoning as useInView: the browser tells us
 * when the answer CHANGES, instead of us re-measuring on every scroll frame.
 */
export function useScrollSpy(ids: string[]): string {
  const [active, setActive] = useState(ids[0] ?? '')

  // A joined string is a stable dependency; the array itself would be a new
  // reference every render and re-create the observer each time.
  const key = ids.join(',')

  useEffect(() => {
    if (!key) return
    // No observer support → no highlight, but navigation still works.
    if (typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    )

    /*
     * THE LAZY-CONTENT RACE. This hook runs from the Layout (always
     * mounted), but the sections it watches live in a lazy-loaded page
     * chunk that mounts a beat later. getElementById at effect time finds
     * nothing — and an observer watching zero elements never fires. So we
     * RETRY on a short timer until the elements exist (capped — if they
     * still aren't there, observe whatever is). Same failure family as
     * "scroll to #hash before the section mounts".
     */
    const ids = key.split(',')
    let cancelled = false
    let attempts = 0
    let timer: number | undefined

    const attach = () => {
      if (cancelled) return
      const els = ids
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null)
      if (els.length === ids.length || attempts >= 50) {
        els.forEach((el) => observer.observe(el))
        return
      }
      attempts += 1
      timer = window.setTimeout(attach, 120)
    }
    attach()

    return () => {
      cancelled = true
      if (timer !== undefined) window.clearTimeout(timer)
      observer.disconnect()
    }
  }, [key])

  return active
}
