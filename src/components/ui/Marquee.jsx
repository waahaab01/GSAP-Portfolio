import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "../../lib/gsap";

/**
 * Infinite marquee that speeds up with scroll velocity and flips
 * direction with the scroll direction.
 */
export default function Marquee({ items, separator = "✦", duration = 28, reverse = false, className = "", itemClassName = () => "" }) {
  const root = useRef(null);
  const track = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const base = reverse ? -1 : 1;
      const loop = gsap.fromTo(
        track.current,
        { xPercent: reverse ? -50 : 0 },
        { xPercent: reverse ? 0 : -50, duration, ease: "none", repeat: -1 }
      );

      let direction = base;
      const st = ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          direction = self.direction === 1 ? base : -base;
          const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 400, 4);
          gsap.to(loop, { timeScale: direction * boost, duration: 0.2, overwrite: true });
          gsap.to(loop, { timeScale: direction, duration: 1.2, delay: 0.25, overwrite: false });
        },
      });
      return () => st.kill();
    },
    { scope: root, dependencies: [duration, reverse] }
  );

  const row = (copy) =>
    items.map((item, i) => (
      <span key={`${copy}-${i}`} className="flex shrink-0 items-center gap-[inherit]" aria-hidden={copy > 0}>
        <span className={itemClassName(i)}>{item}</span>
        <span className="opacity-90">{separator}</span>
      </span>
    ));

  return (
    <div ref={root} className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div ref={track} className="flex w-max items-center gap-[inherit]" style={{ gap: "inherit" }}>
        {row(0)}
        {row(1)}
      </div>
    </div>
  );
}
