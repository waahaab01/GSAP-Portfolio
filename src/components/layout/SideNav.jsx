import { useRef, useState } from "react";
import { FiDownload, FiGithub, FiLinkedin } from "react-icons/fi";
import { gsap, ScrollTrigger, useGSAP } from "../../lib/gsap";
import { sections } from "../../data/navigation";
import { profile } from "../../data/profile";
import { useApp } from "../../context/AppContext";

function RailItem({ label, href, onClick, active, external, children }) {
  return (
    <a
      href={href}
      onClick={onClick}
      aria-label={label}
      aria-current={active ? "true" : undefined}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      download={label === "Download CV" ? "" : undefined}
      className={`rail-item group relative flex size-11 items-center justify-center rounded-full text-[19px] transition-colors duration-300 ${
        active ? "bg-lime text-ink shadow-[0_0_24px_rgba(212,255,63,0.4)]" : "text-muted hover:bg-raised hover:text-fg"
      }`}
    >
      {children}
      <span className="pointer-events-none absolute top-1/2 right-[58px] -translate-y-1/2 translate-x-2 rounded-[10px] bg-fg px-3 py-1.5 text-[13px] font-medium whitespace-nowrap text-ink opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
        {label}
      </span>
    </a>
  );
}

/** Fixed vertical icon rail (desktop). Tracks the active section and page progress. */
export default function SideNav() {
  const root = useRef(null);
  const progress = useRef(null);
  const [active, setActive] = useState("home");
  const { ready, scrollTo } = useApp();

  useGSAP(
    () => {
      // Pick the section that spans the viewport centre. Measured live so it
      // stays correct regardless of when other triggers/pins are created.
      const pick = () => {
        const mid = window.innerHeight / 2;
        let current = sections[0].id;
        for (const { id } of sections) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= mid) current = id;
        }
        setActive(current);
      };
      ScrollTrigger.create({ start: 0, end: "max", onUpdate: pick, onRefresh: pick });
      gsap.to(progress.current, {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
      });
    },
    { scope: root }
  );

  useGSAP(
    () => {
      if (!ready) return;
      gsap.from(root.current, { xPercent: 160, duration: 1.2, ease: "expo.out", delay: 0.6 });
      gsap.from(".rail-item", { scale: 0, opacity: 0, stagger: 0.05, duration: 0.6, ease: "back.out(2)", delay: 0.9 });
    },
    { scope: root, dependencies: [ready] }
  );

  const go = (id) => (e) => {
    e.preventDefault();
    scrollTo(id);
  };

  return (
    <nav aria-label="Main" className="fixed top-1/2 right-7 z-50 hidden -translate-y-1/2 lg:block">
    <div
      ref={root}
      className="flex w-16 flex-col items-center gap-2 rounded-full border border-line bg-card/80 py-3 shadow-[0_24px_60px_rgba(0,0,0,0.5)] backdrop-blur-md"
    >
      <a
        href="#home"
        onClick={go("home")}
        aria-label="Wahab Hussain, back to top"
        className="flex size-11 items-center justify-center rounded-full bg-fg text-[17px] font-semibold tracking-[-0.04em] text-ink"
      >
        W<span className="text-lime-deep">.</span>
      </a>
      <span className="my-1.5 h-px w-5 bg-line" />

      {sections.map(({ id, label, icon }) => {
        const Icon = icon;
        return (
          <RailItem key={id} label={label} href={`#${id}`} onClick={go(id)} active={active === id}>
            <Icon />
          </RailItem>
        );
      })}

      <span className="relative my-1 h-11 w-0.5 overflow-hidden rounded bg-line">
        <span ref={progress} className="absolute inset-0 origin-top scale-y-0 bg-lime" />
      </span>

      <RailItem label="Download CV" href={profile.resume}>
        <FiDownload />
      </RailItem>
      <RailItem label="GitHub" href={profile.socials.github} external>
        <FiGithub />
      </RailItem>
      <RailItem label="LinkedIn" href={profile.socials.linkedin} external>
        <FiLinkedin />
      </RailItem>
    </div>
    </nav>
  );
}
