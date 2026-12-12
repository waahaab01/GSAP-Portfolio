import { useRef } from "react";
import { FiArrowRight, FiDownload } from "react-icons/fi";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "../lib/gsap";
import { useApp } from "../context/AppContext";
import { profile } from "../data/profile";
import MagneticButton from "../components/ui/MagneticButton";
import ScrollBadge from "../components/ui/ScrollBadge";

export default function Hero() {
  const root = useRef(null);
  const intro = useRef(null);
  const { ready } = useApp();

  // 1) Build the intro timeline once (paused) so the start state is set before the preloader lifts.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const wahab = SplitText.create(".hero-wahab", { type: "chars", mask: "chars" });
      const hussain = SplitText.create(".hero-hussain", { type: "chars", mask: "chars" });

      intro.current = gsap
        .timeline({ paused: true, defaults: { ease: "expo.out" } })
        .from(".hero-disc", { scale: 0, duration: 1.6, ease: "elastic.out(1, 0.6)" }, 0)
        .from(".hero-ring", { scale: 0.6, opacity: 0, duration: 1.4 }, 0.1)
        .from(wahab.chars, { yPercent: 110, duration: 1.2, stagger: 0.06 }, 0.15)
        .from(hussain.chars, { yPercent: -110, duration: 1.2, stagger: { each: 0.05, from: "end" } }, 0.3)
        .from(".hero-figure", { yPercent: 25, opacity: 0, duration: 1.6 }, 0.35)
        .from(".hero-first", { opacity: 0, x: -30, duration: 1 }, 0.6)
        .from(".hero-meta > *", { opacity: 0, y: -20, stagger: 0.1, duration: 1 }, 0.7)
        .from(".hero-chip", { scale: 0, rotate: -12, opacity: 0, stagger: 0.12, duration: 1, ease: "back.out(2)" }, 1)
        .from(".hero-bottom > *", { opacity: 0, y: 40, stagger: 0.12, duration: 1.1 }, 0.9);

      return () => {
        wahab.revert();
        hussain.revert();
      };
    },
    { scope: root }
  );

  // 2) Play it when the preloader starts lifting.
  useGSAP(() => {
    if (ready) intro.current?.play();
  }, { dependencies: [ready] });

  // 3) Mouse parallax + scroll-out, layered on wrapper elements.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const mm = gsap.matchMedia();

      mm.add("(pointer: fine)", () => {
        const layers = gsap.utils.toArray("[data-depth]").map((el) => ({
          depth: parseFloat(el.dataset.depth),
          x: gsap.quickTo(el, "x", { duration: 1.2, ease: "power3" }),
          y: gsap.quickTo(el, "y", { duration: 1.2, ease: "power3" }),
        }));
        const move = (e) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          layers.forEach((l) => {
            l.x(nx * l.depth);
            l.y(ny * l.depth * 0.6);
          });
        };
        root.current.addEventListener("pointermove", move);
        return () => root.current?.removeEventListener("pointermove", move);
      });

      gsap
        .timeline({
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 },
        })
        .to(".hero-wahab-wrap", { xPercent: -18, ease: "none" }, 0)
        .to(".hero-hussain-wrap", { xPercent: 14, ease: "none" }, 0)
        .to(".hero-figure-wrap", { yPercent: 18, ease: "none" }, 0)
        .to(".hero-disc-wrap", { scale: 1.35, opacity: 0.4, ease: "none" }, 0)
        .to(".hero-bottom", { yPercent: -40, opacity: 0, ease: "none" }, 0);

      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section
      id="home"
      ref={root}
      className="relative flex min-h-[max(100svh,780px)] flex-col overflow-hidden px-6 pb-10 md:px-12 md:pb-12 lg:min-h-[max(100svh,900px)] lg:pr-[120px]"
    >
      {/* Disc + ring */}
      <div className="absolute top-[250px] left-1/2 z-[1] -translate-x-1/2 md:top-[16%] md:left-[54%]">
        <div className="hero-disc-wrap">
        <div data-depth="-24">
          <div className="hero-ring absolute top-1/2 left-1/2 -mt-[min(280px,60vw)] -ml-[min(280px,60vw)] size-[min(560px,120vw)] rounded-full border border-dashed border-[#3a3a3a]">
            <div className="animate-spin-slow absolute inset-0 rounded-full">
              <span className="absolute top-[-6px] left-1/2 -ml-1.5 size-3 rounded-full bg-lime shadow-[0_0_16px_#d4ff3f]" />
            </div>
          </div>
          <div className="hero-disc size-[300px] md:size-[min(440px,92vw)] rounded-full bg-[radial-gradient(circle_at_40%_35%,#efffb0_0%,#d4ff3f_40%,#6b8f00_100%)] shadow-[0_0_70px_rgba(212,255,63,0.3)] md:shadow-[0_0_160px_rgba(212,255,63,0.35)]" />
        </div>
        </div>
      </div>

      {/* Figure */}
      <div className="absolute top-[215px] left-1/2 z-[3] -translate-x-1/2 md:top-auto md:bottom-0 md:left-[54%]">
        <div className="hero-figure-wrap">
        <div data-depth="18">
          <img
            src="/images/hero-cutout.webp"
            alt={profile.fullName}
            className="hero-figure block h-[400px] w-auto [mask-image:linear-gradient(to_bottom,#000_70%,transparent)] md:h-[clamp(420px,54vw,790px)] md:[mask-image:none] md:drop-shadow-[0_30px_40px_rgba(0,0,0,0.6)]"
            fetchPriority="high"
          />
        </div>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[4] h-[280px] bg-gradient-to-b from-ink/0 to-ink to-80%" />

      {/* Meta row */}
      <div className="hero-meta relative z-[6] flex flex-wrap items-center justify-between gap-4 pt-6 pr-16 md:pt-9 lg:pr-0">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-line bg-card/80 px-4 py-2 text-sm text-soft backdrop-blur">
          <span className="animate-pulse-dot size-2 rounded-full bg-lime shadow-[0_0_12px_#d4ff3f]" />
          Currently @ {profile.company}
        </div>
        <p className="m-0 hidden text-sm tracking-[0.08em] text-muted uppercase sm:block">
          {profile.location} — Portfolio 2026
        </p>
      </div>

      {/* Giant name */}
      <h1 className="relative m-0 mt-10 font-semibold md:mt-11">
        <span className="hero-first relative z-[2] mb-2.5 flex items-center gap-4 text-lg font-normal text-soft md:text-[22px]">
          <span className="h-0.5 w-14 bg-lime" />
          {profile.firstName}
        </span>
        <span className="hero-wahab-wrap relative z-[2] block">
          <span data-depth="-30" className="block">
            <span className="hero-wahab block text-[15.5vw] leading-[0.8] tracking-[-0.06em]">WAHAB</span>
          </span>
        </span>
        <span className="hero-hussain-wrap relative z-[5] mt-[0.06em] block text-right">
          <span data-depth="30" className="block">
            <span className="hero-hussain text-outline-strong block text-[15.5vw] leading-[0.8] tracking-[-0.06em]">HUSSAIN</span>
          </span>
        </span>

        <span className="hero-chip absolute top-[58%] left-[2%] z-[6] hidden items-center gap-2.5 rounded-2xl border border-line bg-card/90 px-4 py-3 text-sm font-medium backdrop-blur md:inline-flex">
          <img src="/images/stack/next.webp" alt="" className="size-6 object-contain" />
          Next.js 15 · TypeScript
        </span>
        <span className="hero-chip absolute top-[8%] right-[6%] z-[6] hidden rotate-[4deg] rounded-2xl bg-lime px-4 py-3 text-sm font-semibold text-ink md:inline-block">
          GSAP motion ✦
        </span>
      </h1>

      {/* Reserves room for the figure on small screens */}
      <div aria-hidden className="h-[330px] shrink-0 md:hidden" />

      {/* Bottom row */}
      <div className="hero-bottom relative z-[6] mt-auto flex flex-wrap items-end justify-between gap-8 pt-6 md:pt-12">
        <div className="max-w-[440px]">
          <p className="m-0 text-lg leading-relaxed text-soft md:text-xl">
            <span className="font-medium text-fg">{profile.role}</span> {profile.intro}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <MagneticButton to="work" icon={FiArrowRight}>
              View my work
            </MagneticButton>
            <MagneticButton href={profile.resume} variant="ghost" icon={FiDownload} download>
              Download CV
            </MagneticButton>
          </div>
        </div>
        <ScrollBadge to="about" />
      </div>
    </section>
  );
}
