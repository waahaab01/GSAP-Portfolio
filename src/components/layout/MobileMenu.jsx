import { useRef, useState } from "react";
import { FiDownload, FiGithub, FiLinkedin } from "react-icons/fi";
import { gsap, useGSAP } from "../../lib/gsap";
import { sections } from "../../data/navigation";
import { profile } from "../../data/profile";
import { useApp } from "../../context/AppContext";

/** Menu button + full-screen overlay for screens without the side rail. */
export default function MobileMenu() {
  const root = useRef(null);
  const tl = useRef(null);
  const [open, setOpen] = useState(false);
  const { scrollTo } = useApp();

  useGSAP(
    () => {
      tl.current = gsap
        .timeline({ paused: true })
        .set(".mm-panel", { display: "flex" })
        .fromTo(".mm-panel", { clipPath: "circle(0% at 100% 0%)" }, { clipPath: "circle(150% at 100% 0%)", duration: 0.8, ease: "expo.inOut" })
        .from(".mm-link", { yPercent: 120, opacity: 0, stagger: 0.06, duration: 0.7, ease: "expo.out" }, "-=0.35")
        .from(".mm-foot", { opacity: 0, y: 20, duration: 0.5 }, "-=0.4");
    },
    { scope: root }
  );

  const toggle = () => {
    const next = !open;
    setOpen(next);
    if (next) tl.current.timeScale(1).play();
    else tl.current.timeScale(1.6).reverse();
  };

  const go = (id) => (e) => {
    e.preventDefault();
    toggle();
    setTimeout(() => scrollTo(id), 450);
  };

  return (
    <div ref={root} className="lg:hidden">
      <button
        onClick={toggle}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        className="fixed top-5 right-5 z-[60] flex size-12 items-center justify-center rounded-full border border-line bg-card text-fg"
      >
        <span className="relative block h-3 w-5">
          <span className={`absolute left-0 h-0.5 w-5 bg-current transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
          <span className={`absolute left-0 h-0.5 w-5 bg-current transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-2.5"}`} />
        </span>
      </button>

      <div className="mm-panel fixed inset-0 z-[55] hidden flex-col justify-between bg-lime p-6 pt-24 text-ink">
        <nav aria-label="Mobile" className="flex flex-col gap-1">
          {sections.map(({ id, label }, i) => (
            <div key={id} className="overflow-hidden">
              <a href={`#${id}`} onClick={go(id)} className="mm-link flex items-baseline gap-3 text-[13vw] leading-[1.05] font-semibold tracking-[-0.04em]">
                <span className="text-sm font-medium opacity-60">0{i + 1}</span>
                {label}
              </a>
            </div>
          ))}
        </nav>
        <div className="mm-foot flex flex-wrap items-center gap-3 text-base font-medium">
          <a href={profile.resume} download className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-fg">
            <FiDownload /> Download CV
          </a>
          <a href={profile.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="flex size-12 items-center justify-center rounded-full border border-ink/30 text-xl">
            <FiGithub />
          </a>
          <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="flex size-12 items-center justify-center rounded-full border border-ink/30 text-xl">
            <FiLinkedin />
          </a>
        </div>
      </div>
    </div>
  );
}
