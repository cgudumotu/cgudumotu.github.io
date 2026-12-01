import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * SPAs don't reload on navigation, so the browser keeps the old scroll
 * position. On every route change this resets to the top — UNLESS the
 * location carries a #fragment: then we scroll TO that element instead.
 *
 * The fragment target often lives in a lazy-loaded page that hasn't
 * mounted yet (the same race the scrollspy hits), so we retry on a
 * short timer until the element exists — capped, then give up quietly.
 * Centralized here, every page gets working deep links for free.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      let tries = 0;
      let timer: number | undefined;
      let cancelled = false;
      const jump = () => {
        if (cancelled) return;
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView();
          return;
        }
        tries += 1;
        if (tries < 40) timer = window.setTimeout(jump, 100);
      };
      jump();
      return () => {
        cancelled = true;
        if (timer !== undefined) window.clearTimeout(timer);
      };
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);

  return null;
}
