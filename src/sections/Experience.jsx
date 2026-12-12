import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/gsap";
import { experience } from "../data/experience";
import SectionHeading from "../components/ui/SectionHeading";
import Chip from "../components/ui/Chip";

export default function Experience() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.utils.toArray(".exp-row").forEach((row) => {
        const year = row.querySelector(".exp-year");
        const isCurrent = row.dataset.current === "true";

        // Divider draws across.
        gsap.from(row.querySelector(".exp-line"), {
          scaleX: 0,
          duration: 1.4,
          ease: "expo.inOut",
          scrollTrigger: { trigger: row, start: "top 85%", once: true },
        });

        // Year fills in from outline as the row passes through the viewport.
        gsap.fromTo(
          year,
          { color: "rgba(245,245,240,0)", webkitTextStrokeColor: "#4a4a4a" },
          {
            color: isCurrent ? "#d4ff3f" : "#f5f5f0",
            webkitTextStrokeColor: isCurrent ? "#d4ff3f" : "#f5f5f0",
            ease: "none",
            scrollTrigger: { trigger: row, start: "top 75%", end: "top 35%", scrub: true },
          }
        );
        gsap.from(year, {
          xPercent: -25,
          opacity: 0,
          duration: 1.2,
          ease: "expo.out",
          scrollTrigger: { trigger: row, start: "top 85%", once: true },
        });

        gsap.from(row.querySelectorAll(".exp-body > *"), {
          y: 40,
          opacity: 0,
          stagger: 0.08,
          duration: 1,
          ease: "expo.out",
          scrollTrigger: { trigger: row, start: "top 80%", once: true },
        });
      });
    },
    { scope: root }
  );

  return (
    <section id="experience" ref={root} className="mx-auto max-w-[1200px] px-6 pt-36 pb-10 md:px-8">
      <SectionHeading index="03" label="Journey" title="My journey" outline="so far" />

      <ol className="m-0 list-none p-0">
        {experience.map((e, i) => (
          <li key={e.year} data-current={e.current ? "true" : "false"} className="exp-row relative flex flex-wrap items-start gap-8 py-10">
            <span className="exp-line absolute inset-x-0 top-0 h-px origin-left bg-line" />
            {i === experience.length - 1 && <span className="absolute inset-x-0 bottom-0 h-px bg-line" />}

            <p className="exp-year text-outline m-0 flex-[0_1_260px] text-[72px] leading-[0.85] font-semibold tracking-[-0.05em] md:text-[104px]">
              {e.year}
            </p>

            <div className="exp-body min-w-0 flex-[1_1_520px]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="m-0 text-[26px] font-semibold md:text-[30px]">{e.role}</h3>
                <span
                  className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] ${
                    e.current ? "bg-[#1e2410] text-lime" : "bg-raised text-soft"
                  }`}
                >
                  {e.current && <span className="animate-pulse-dot size-[7px] rounded-full bg-lime" />}
                  {e.period}
                </span>
              </div>
              <p className="m-0 mt-2 text-[15px] text-lime">{e.place}</p>
              <p className="m-0 mt-4 max-w-[660px] text-[17px] leading-[1.65] text-muted">{e.text}</p>
              {e.tags.length > 0 && (
                <div className="mt-[18px] flex flex-wrap gap-2">
                  {e.tags.map((t) => (
                    <Chip key={t} className="text-[13px]">
                      {t}
                    </Chip>
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
