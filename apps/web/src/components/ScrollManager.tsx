import { useCallback, useEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { useLenis } from "lenis/react";

const positions = new Map<string, number>();

function scrollToHash(hash: string, scrollInstantly: (target: number | Element) => void) {
  const id = decodeURIComponent(hash.replace(/^#/, ""));
  // wait for the new route to paint before looking for the target
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      const el = id ? document.getElementById(id) : null;
      if (el) scrollInstantly(el);
      else scrollInstantly(0);
    }),
  );
}

/**
 * Scrolls to the top on route changes. Back/Forward restore their saved position, direct hash links
 * land on their section, and refreshing the home page clears a section hash and starts at the top.
 */
export default function ScrollManager() {
  const { pathname, search, hash, key } = useLocation();
  const navType = useNavigationType();
  const lenis = useLenis();
  const keyRef = useRef(key);
  const first = useRef(true);
  const scrollInstantly = useCallback((target: number | Element) => {
    if (lenis) {
      lenis.scrollTo(target, { immediate: true, force: true });
    } else if (typeof target === "number") {
      window.scrollTo({ top: target, left: 0, behavior: "instant" });
    } else {
      target.scrollIntoView({ behavior: "instant", block: "start" });
    }
  }, [lenis]);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => positions.set(keyRef.current, window.scrollY));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    keyRef.current = key;
    if (first.current) {
      first.current = false;
      const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
      if (navigation?.type === "reload" && pathname === "/" && hash) {
        window.history.replaceState(window.history.state, "", `${pathname}${search}`);
        requestAnimationFrame(() => requestAnimationFrame(() => scrollInstantly(0)));
        return;
      }
      if (hash) scrollToHash(hash, scrollInstantly);
      return;
    }
    if (navType === "POP") {
      const saved = positions.get(key);
      if (saved !== undefined) {
        requestAnimationFrame(() => scrollInstantly(saved));
      } else if (hash) scrollToHash(hash, scrollInstantly);
      else scrollInstantly(0);
      return;
    }
    if (hash) scrollToHash(hash, scrollInstantly);
    else scrollInstantly(0);
    // Only an actual route change should trigger this.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, scrollInstantly]);

  return null;
}
