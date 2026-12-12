import { useRef, useState } from "react";
import { gsap, useGSAP } from "../../lib/gsap";
import { profile } from "../../data/profile";

/**
 * 0 → 100 counter, then a lime + ink curtain wipes up to reveal the page.
 * Calls onReveal as the curtain starts moving so the hero intro overlaps it.
 */
export default function Preloader({ onReveal, onDone }) {
  const root = useRef(null);
  const count = useRef(null);
  const [gone, setGone] = useState(false);

  useGSAP(
    () => {
      const counter = { v: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          setGone(true);
          onDone?.();
        },
      });

      tl.from(".pl-name span", { yPercent: 110, stagger: 0.08, duration: 0.9, ease: "expo.out" })
        .to(
          counter,
          {
            v: 100,
            duration: 2,
            ease: "power2.inOut",
            onUpdate: () => {
              if (count.current) count.current.textContent = String(Math.round(counter.v)).padStart(3, "0");
            },
          },
          0.2
        )
        .to(".pl-bar", { scaleX: 1, duration: 2, ease: "power2.inOut" }, 0.2)
        .to(".pl-content", { yPercent: -30, opacity: 0, duration: 0.6, ease: "power2.in" })
        .add(() => onReveal?.())
        .to(".pl-lime", { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, "<0.1")
        .to(".pl-ink", { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, "<0.12");
    },
    { scope: root }
  );

  if (gone) return null;

  return (
    <div ref={root} className="fixed inset-0 z-[100]" aria-hidden>
      <div className="pl-lime absolute inset-0 bg-lime" />
      <div className="pl-ink absolute inset-0 flex flex-col justify-between bg-ink p-8 md:p-12">
        <div className="pl-content flex h-full flex-col justify-between">
          <div className="pl-name flex gap-3 overflow-hidden text-xl text-soft md:text-2xl">
            <span className="inline-block">{profile.fullName}</span>
            <span className="inline-block text-lime">—</span>
            <span className="inline-block">Portfolio 2026</span>
          </div>
          <div>
            <div
              ref={count}
              className="text-right text-[28vw] leading-[0.8] font-semibold tracking-[-0.06em] text-fg md:text-[18vw]"
            >
              000
            </div>
            <div className="mt-6 h-[2px] w-full bg-line">
              <div className="pl-bar h-full origin-left scale-x-0 bg-lime" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
