import { useRef } from "react";
import { LuDatabase } from "react-icons/lu";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "../lib/gsap";
import { metrics, featuredSkill, skillGroups } from "../data/skills";
import SectionHeading from "../components/ui/SectionHeading";
import Chip from "../components/ui/Chip";
import LogoTile from "../components/ui/LogoTile";

const metricTone = {
  lime: { card: "bg-lime text-ink", sub: "text-lime-ink" },
  paper: { card: "bg-paper text-ink", sub: "text-paper-muted" },
  dark: { card: "border border-line bg-card", sub: "text-muted" },
};

function MetricCard({ value, suffix, label, title, text, tone }) {
  const t = metricTone[tone];
  return (
    <div className={`skill-card min-w-0 flex-[1_1_300px] rounded-[32px] p-8 ${t.card}`}>
      {label ? (
        <p className="m-0 flex items-center gap-3.5 text-[80px] leading-[0.9] font-semibold tracking-[-0.05em]">
          <span className="animate-pulse-dot size-[18px] rounded-full bg-lime shadow-[0_0_18px_#d4ff3f]" />
          {label}
        </p>
      ) : (
        <p className="m-0 text-8xl leading-[0.85] font-semibold tracking-[-0.05em]">
          <span className="metric-value" data-value={value}>
            {value}
          </span>
          {suffix}
        </p>
      )}
      <p className="m-0 mt-5 text-lg font-semibold">{title}</p>
      <p className={`m-0 mt-1.5 text-[15px] leading-normal ${t.sub}`}>{text}</p>
    </div>
  );
}

export default function Skills() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.set(".skill-card", { y: 90, opacity: 0, rotateX: -12, transformPerspective: 900 });
      ScrollTrigger.batch(".skill-card", {
        start: "top 88%",
        once: true,
        onEnter: (els) =>
          gsap.to(els, { y: 0, opacity: 1, rotateX: 0, stagger: 0.12, duration: 1.2, ease: "expo.out" }),
      });

      // Count the metrics up from zero.
      gsap.utils.toArray(".metric-value").forEach((el) => {
        const n = { v: 0 };
        gsap.to(n, {
          v: Number(el.dataset.value),
          duration: 2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => (el.textContent = Math.round(n.v)),
        });
      });

      // Logo tiles pop in one after another.
      gsap.from(".featured [data-tile]", {
        scale: 0,
        opacity: 0,
        stagger: 0.07,
        duration: 0.8,
        ease: "back.out(2.2)",
        scrollTrigger: { trigger: ".featured", start: "top 75%", once: true },
      });
    },
    { scope: root }
  );

  return (
    <section id="skills" ref={root} className="mx-auto max-w-[1200px] px-6 pt-36 pb-10 md:px-8">
      <SectionHeading
        index="02"
        label="Specialities"
        title="What I'm"
        outline="great at"
        aside="Five areas I've shipped to production, from marketplace frontends to real-time SaaS."
      />

      <div className="flex flex-wrap gap-4">
        {metrics.map((m) => (
          <MetricCard key={m.title} {...m} />
        ))}

        {/* Featured: frontend */}
        <div className="skill-card featured min-w-0 flex-[2_1_560px] rounded-[32px] border border-lime bg-card p-8 shadow-[0_0_60px_rgba(212,255,63,0.08)] md:p-9">
          <div className="flex items-center justify-between">
            <span className="text-sm text-lime">01</span>
            <span className="rounded-full bg-lime px-3 py-1.5 text-xs font-semibold tracking-[0.08em] text-ink uppercase">Core strength</span>
          </div>
          <h3 className="m-0 mt-4 text-[34px] leading-none font-semibold tracking-[-0.03em] md:text-[40px]">{featuredSkill.title}</h3>
          <p className="m-0 mt-3 max-w-[520px] text-base leading-relaxed text-muted">{featuredSkill.text}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {featuredSkill.logos.map((l) => (
              <LogoTile key={l.name} {...l} />
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {featuredSkill.tags.map((t) => (
              <Chip key={t}>{t}</Chip>
            ))}
          </div>
        </div>

        {skillGroups.map((g, i) => (
          <div key={g.title} className="skill-card group min-w-0 flex-[1_1_300px] rounded-[32px] border border-line bg-card p-8 transition-colors duration-500 hover:border-lime/60 md:p-9">
            <span className="text-sm text-faint">0{i + 2}</span>
            <div className="mt-4 flex gap-2.5">
              {g.icon === "database" ? (
                <div className="flex size-16 items-center justify-center rounded-[20px] bg-raised text-[30px] text-lime">
                  <LuDatabase aria-hidden />
                </div>
              ) : (
                g.logos.map((src) => <LogoTile key={src} src={src} size="sm" />)
              )}
            </div>
            <h3 className="m-0 mt-5 text-[30px] leading-[1.05] font-semibold tracking-[-0.02em] transition-colors duration-500 group-hover:text-lime">
              {g.title}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {g.highlight?.map((t) => (
                <Chip key={t} tone="lime">
                  {t}
                </Chip>
              ))}
              {g.tags.map((t) => (
                <Chip key={t}>{t}</Chip>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
