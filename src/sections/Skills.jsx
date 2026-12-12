import { useRef } from "react";
import { LuDatabase, LuGauge } from "react-icons/lu";
import { FiCheck } from "react-icons/fi";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "../lib/gsap";
import { metrics, featuredSkill, skillGroups, webVitals, seoPractices } from "../data/skills";
import SectionHeading from "../components/ui/SectionHeading";
import Chip from "../components/ui/Chip";
import LogoTile from "../components/ui/LogoTile";

const metricTone = {
  lime: { card: "bg-lime text-ink", sub: "text-lime-ink" },
  paper: { card: "bg-paper text-ink", sub: "text-paper-muted" },
  dark: { card: "border border-line bg-card", sub: "text-muted" },
};

function MetricCard({ value, decimals = 0, suffix, title, text, tone }) {
  const t = metricTone[tone];
  return (
    <div className={`skill-card min-w-0 flex-[1_1_250px] rounded-[32px] p-8 ${t.card}`}>
      <p className="m-0 flex items-baseline text-[88px] leading-[0.85] font-semibold tracking-[-0.05em]">
        <span className="metric-value" data-value={value} data-decimals={decimals}>
          {value.toFixed(decimals)}
        </span>
        <span className={suffix.length > 1 ? "ml-1 text-[34px] tracking-[-0.03em]" : ""}>{suffix}</span>
      </p>
      <p className="m-0 mt-5 text-lg font-semibold">{title}</p>
      <p className={`m-0 mt-1.5 text-[15px] leading-normal ${t.sub}`}>{text}</p>
    </div>
  );
}

function SkillGroupCard({ group, index }) {
  return (
    <div className="skill-card group min-w-0 flex-[1_1_300px] rounded-[32px] border border-line bg-card p-8 transition-colors duration-500 hover:border-lime/60 md:p-9">
      <span className="text-sm text-faint">{String(index).padStart(2, "0")}</span>
      <div className="mt-4 flex gap-2.5">
        {group.icon === "database" ? (
          <div className="flex size-16 items-center justify-center rounded-[20px] bg-raised text-[30px] text-lime">
            <LuDatabase aria-hidden />
          </div>
        ) : (
          group.logos.map((src) => <LogoTile key={src} src={src} size="sm" />)
        )}
      </div>
      <h3 className="m-0 mt-5 text-[30px] leading-[1.05] font-semibold tracking-[-0.02em] transition-colors duration-500 group-hover:text-lime">
        {group.title}
      </h3>
      <div className="mt-4 flex flex-wrap gap-2">
        {group.highlight?.map((t) => (
          <Chip key={t} tone="lime">
            {t}
          </Chip>
        ))}
        {group.tags.map((t) => (
          <Chip key={t}>{t}</Chip>
        ))}
      </div>
    </div>
  );
}

function VitalsCard({ index }) {
  return (
    <div className="skill-card vitals min-w-0 flex-[2_1_560px] rounded-[32px] border border-line bg-card p-8 md:p-9">
      <div className="flex items-center justify-between gap-4">
        <span className="text-sm text-faint">{String(index).padStart(2, "0")}</span>
        <span className="flex items-center gap-2 rounded-full border border-lime/40 px-3 py-1.5 text-xs font-semibold tracking-[0.08em] text-lime uppercase">
          <LuGauge aria-hidden /> Performance first
        </span>
      </div>
      <h3 className="m-0 mt-4 text-[34px] leading-none font-semibold tracking-[-0.03em] md:text-[40px]">
        Core Web Vitals <span className="text-outline">&amp;</span> SEO
      </h3>
      <p className="m-0 mt-3 max-w-[560px] text-base leading-relaxed text-muted">
        Fast pages rank higher and convert better. I build to Google&apos;s &ldquo;good&rdquo; thresholds from day one and
        make every page easy for search engines to crawl, understand and share.
      </p>

      <div className="mt-7 grid gap-6 md:grid-cols-[1.15fr_1fr] md:gap-10">
        <ul className="m-0 flex list-none flex-col gap-5 p-0">
          {webVitals.map((v) => (
            <li key={v.name}>
              <div className="flex items-baseline justify-between gap-3">
                <p className="m-0 text-sm">
                  <span className="text-xl font-semibold tracking-[-0.02em] text-fg">{v.name}</span>
                  <span className="ml-2 text-muted">{v.label}</span>
                </p>
                <p className="m-0 text-sm whitespace-nowrap">
                  {v.best && <span className="mr-2 font-semibold text-lime">{v.best}</span>}
                  <span className="text-faint">good {v.target}</span>
                </p>
              </div>
              <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-raised">
                <div
                  className="vital-fill h-full origin-left rounded-full bg-gradient-to-r from-lime-deep to-lime"
                  style={{ width: `${v.fill * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
        <ul className="m-0 grid list-none content-start gap-3 p-0">
          {seoPractices.map((t) => (
            <li key={t} className="seo-item flex items-center gap-3 text-[15px] text-soft">
              <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-lime text-[11px] text-ink">
                <FiCheck aria-hidden />
              </span>
              {t}
            </li>
          ))}
        </ul>
      </div>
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

      // Count the metrics up from zero (supports decimals like 0.9 or 1.6).
      gsap.utils.toArray(".metric-value").forEach((el) => {
        const n = { v: 0 };
        const decimals = Number(el.dataset.decimals);
        gsap.to(n, {
          v: Number(el.dataset.value),
          duration: 2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => (el.textContent = n.v.toFixed(decimals)),
        });
      });

      // Core Web Vitals bars sweep into the "good" zone, SEO checklist slides in.
      gsap.from(".vital-fill", {
        scaleX: 0,
        stagger: 0.15,
        duration: 1.6,
        ease: "expo.out",
        scrollTrigger: { trigger: ".vitals", start: "top 80%", once: true },
      });
      gsap.from(".seo-item", {
        x: -24,
        opacity: 0,
        stagger: 0.07,
        duration: 0.8,
        scrollTrigger: { trigger: ".vitals", start: "top 75%", once: true },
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

  const [firstGroup, ...otherGroups] = skillGroups;

  return (
    <section id="skills" ref={root} className="mx-auto max-w-[1200px] px-6 pt-36 pb-10 md:px-8">
      <SectionHeading
        index="02"
        label="Specialities"
        title="What I'm"
        outline="great at"
        aside="Six areas I've shipped to production, from fast, SEO-ready marketing sites to real-time SaaS."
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

        <SkillGroupCard group={firstGroup} index={2} />
        <VitalsCard index={3} />
        {otherGroups.map((g, i) => (
          <SkillGroupCard key={g.title} group={g} index={i + 4} />
        ))}
      </div>
    </section>
  );
}
