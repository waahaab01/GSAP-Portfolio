import { useRef } from "react";
import { gsap, useGSAP } from "../../lib/gsap";

/** Lime dot + trailing ring. Grows over anything with [data-cursor] or a link. */
export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);

  useGSAP(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    gsap.set([dot.current, ring.current], { xPercent: -50, yPercent: -50, opacity: 0 });
    const dx = gsap.quickTo(dot.current, "x", { duration: 0.12, ease: "power3" });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.12, ease: "power3" });
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.5, ease: "power3" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.5, ease: "power3" });

    const move = (e) => {
      gsap.to([dot.current, ring.current], { opacity: 1, duration: 0.3, overwrite: "auto" });
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
    };
    const over = (e) => {
      if (!e.target.closest("[data-cursor], a, button")) return;
      gsap.to(ring.current, { scale: 1.9, backgroundColor: "rgba(212,255,63,0.12)", borderColor: "#d4ff3f", duration: 0.35 });
      gsap.to(dot.current, { scale: 0, duration: 0.25 });
    };
    const out = (e) => {
      if (!e.target.closest("[data-cursor], a, button")) return;
      gsap.to(ring.current, { scale: 1, backgroundColor: "rgba(212,255,63,0)", borderColor: "rgba(245,245,240,0.5)", duration: 0.35 });
      gsap.to(dot.current, { scale: 1, duration: 0.25 });
    };
    const leave = () => gsap.to([dot.current, ring.current], { opacity: 0, duration: 0.3 });

    window.addEventListener("pointermove", move);
    document.addEventListener("pointerover", over);
    document.addEventListener("pointerout", out);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerout", out);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  });

  return (
    <div className="cursor pointer-events-none fixed inset-0 z-[90]" aria-hidden>
      <div ref={ring} className="fixed top-0 left-0 size-10 rounded-full border border-fg/50" />
      <div ref={dot} className="fixed top-0 left-0 size-2 rounded-full bg-lime" />
    </div>
  );
}
