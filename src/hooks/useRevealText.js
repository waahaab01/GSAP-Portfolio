import { gsap, SplitText, useGSAP, prefersReducedMotion } from "../lib/gsap";

/**
 * Splits the target into masked lines and slides them up when scrolled into view.
 * type: "lines" | "words" | "chars"
 */
export function useRevealText(ref, { type = "lines", stagger = 0.08, start = "top 85%", delay = 0 } = {}) {
  useGSAP(
    () => {
      if (!ref.current || prefersReducedMotion()) return;
      const split = SplitText.create(ref.current, {
        type: type === "lines" ? "lines" : `lines,${type}`,
        mask: "lines",
        linesClass: "split-line",
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self[type], {
            yPercent: 110,
            opacity: 0,
            duration: 1.1,
            stagger,
            delay,
            ease: "expo.out",
            scrollTrigger: { trigger: ref.current, start, once: true },
          }),
      });
      return () => split.revert();
    },
    { scope: ref }
  );
}
