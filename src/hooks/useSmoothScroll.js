import { useEffect, useRef, useCallback } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../lib/gsap";

/**
 * Lenis smooth scrolling driven by GSAP's ticker, so ScrollTrigger and
 * Lenis share one frame loop. Returns a scrollTo(target) helper.
 */
export function useSmoothScroll({ paused = false } = {}) {
  const lenisRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (paused) lenis.stop();
    else lenis.start();
  }, [paused]);

  return useCallback((target) => {
    const el = typeof target === "string" ? document.getElementById(target) : target;
    if (lenisRef.current) {
      // Resolve to an absolute number from the real scroll position, so a
      // click during an in-flight scroll can't land on a stale offset.
      const y = el ? el.getBoundingClientRect().top + window.scrollY : 0;
      lenisRef.current.scrollTo(y, { duration: 1.4, force: true });
    } else if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, []);
}
