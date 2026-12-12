import { useRef } from "react";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/gsap";
import { featuredProjects, gsapBuilds } from "../data/projects";
import { profile } from "../data/profile";
import SectionHeading from "../components/ui/SectionHeading";
import MagneticButton from "../components/ui/MagneticButton";
import Chip from "../components/ui/Chip";

function ProjectVisual({ project, tilt }) {
  const inner = project.image ? (
    <img
      src={project.image}
      alt={`${project.title} screenshot`}
      loading="lazy"
      className="proj-img block aspect-[16/10] w-full rounded-[20px] object-cover"
    />
  ) : (
    // Designed placeholder until a screenshot is added to /public/images/projects.
    <div className="proj-img relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-[20px] bg-raised p-8">
      <div className="flex gap-1.5">
        <span className="size-3 rounded-full bg-line-strong" />
        <span className="size-3 rounded-full bg-line-strong" />
        <span className="size-3 rounded-full bg-line-strong" />
      </div>
      <p className="m-0 text-[clamp(32px,4vw,56px)] leading-[0.95] font-semibold tracking-[-0.04em]">
        PreConstruction
        <br />
        <span className="text-lime">Estimation</span>
      </p>
      <div className="absolute -right-16 -bottom-16 size-64 rounded-full border border-dashed border-line-strong" />
    </div>
  );

  return (
    <a
      href={project.url}
      target="_blank"
      rel="noreferrer"
      data-cursor="hover"
      aria-label={`Open ${project.title}`}
      className="proj-visual block min-w-0 flex-[1.5_1_560px] overflow-hidden rounded-[30px] border border-line bg-card p-3 shadow-[0_40px_80px_rgba(212,255,63,0.07)]"
      style={{ rotate: `${tilt}deg` }}
    >
      <div className="overflow-hidden rounded-[20px]">{inner}</div>
    </a>
  );
}

export default function Projects() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.utils.toArray(".proj-row").forEach((row) => {
        const visual = row.querySelector(".proj-visual");
        const img = row.querySelector(".proj-img");

        // Clip-path reveal of the frame.
        gsap.fromTo(
          visual,
          { clipPath: "inset(18% 12% 18% 12% round 30px)", opacity: 0.2 },
          {
            clipPath: "inset(0% 0% 0% 0% round 30px)",
            opacity: 1,
            duration: 1.6,
            ease: "expo.out",
            scrollTrigger: { trigger: row, start: "top 80%", once: true },
          }
        );
        // Image parallax / zoom while scrolling past.
        gsap.fromTo(img, { scale: 1.25, yPercent: -6 }, { scale: 1, yPercent: 6, ease: "none", scrollTrigger: { trigger: row, scrub: true } });

        const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: "top 75%", once: true } });
        tl.from(row.querySelector(".proj-num"), { yPercent: 100, opacity: 0, duration: 1.2, ease: "expo.out" }).from(
          row.querySelectorAll(".proj-copy > *:not(.proj-num-wrap)"),
          { y: 40, opacity: 0, stagger: 0.08, duration: 1, ease: "expo.out" },
          "-=0.9"
        );
      });

      gsap.from(".build-card", {
        y: 80,
        opacity: 0,
        stagger: 0.15,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: ".builds", start: "top 85%", once: true },
      });
    },
    { scope: root }
  );

  return (
    <section id="work" ref={root} className="mx-auto max-w-[1200px] px-6 pt-36 pb-10 md:px-8">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading index="04" label="Selected work" title="Recent" outline="projects" className="mb-0" />
        <MagneticButton href={profile.socials.github} variant="ghost" icon={FiGithub} className="!px-5 !py-3 text-[15px]">
          More on GitHub
        </MagneticButton>
      </div>

      <div className="mt-20 flex flex-col gap-28">
        {featuredProjects.map((p, i) => {
          const flip = i % 2 === 1;
          return (
            <article key={p.title} className={`proj-row flex flex-wrap items-center gap-14 ${flip ? "flex-wrap-reverse" : ""}`}>
              {!flip && <ProjectVisual project={p} tilt={-1.5} />}
              <div className="proj-copy min-w-0 flex-[1_1_320px]">
                <div className="proj-num-wrap overflow-hidden">
                  <p className="proj-num text-outline m-0 text-[96px] leading-[0.85] font-semibold tracking-[-0.05em] md:text-[120px]">
                    0{i + 1}
                  </p>
                </div>
                <h3 className="m-0 mt-5 text-[32px] leading-[1.05] font-semibold tracking-[-0.02em] md:text-[40px]">{p.title}</h3>
                <p className="m-0 mt-3.5 text-[17px] leading-relaxed text-muted">{p.text}</p>
                <div className="mt-[18px] flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <Chip key={t} tone="filled" className="text-[13px]">
                      {t}
                    </Chip>
                  ))}
                </div>
                <div className="mt-7">
                  <MagneticButton href={p.url} variant={i === 0 ? "lime" : "ghost"} icon={FiArrowUpRight} className="!px-5.5 !py-3.5 text-[15px]">
                    {p.cta}
                  </MagneticButton>
                </div>
              </div>
              {flip && <ProjectVisual project={p} tilt={1.5} />}
            </article>
          );
        })}

        <div className="builds flex flex-wrap gap-6">
          {gsapBuilds.map((b, i) => (
            <a
              key={b.title}
              href={b.url}
              target="_blank"
              rel="noreferrer"
              data-cursor="hover"
              className="build-card group block min-w-0 flex-[1_1_480px] rounded-[28px] border border-line bg-card p-3 transition-colors duration-500 hover:border-lime/60"
            >
              <div className="overflow-hidden rounded-[18px]">
                <img
                  src={b.image}
                  alt={`${b.title} screenshot`}
                  loading="lazy"
                  className="block aspect-video w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between gap-4 px-2.5 pt-5 pb-2">
                <div>
                  <p className="m-0 text-[13px] text-faint">0{featuredProjects.length + i + 1} · GSAP build</p>
                  <p className="m-0 mt-1 text-2xl font-semibold">{b.title}</p>
                </div>
                <span className="flex size-[46px] shrink-0 items-center justify-center rounded-full border border-line-strong text-lg transition-all duration-500 group-hover:rotate-45 group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
                  <FiArrowUpRight />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
