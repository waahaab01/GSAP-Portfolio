import { useRef } from "react";
import { FiMapPin } from "react-icons/fi";
import { LuGraduationCap } from "react-icons/lu";
import { gsap, ScrollTrigger, SplitText, useGSAP, prefersReducedMotion } from "../lib/gsap";
import { profile } from "../data/profile";
import SectionHeading from "../components/ui/SectionHeading";
import Chip from "../components/ui/Chip";

const focus = ["Performance", "Clean architecture", "Motion design", "Real-time apps"];

export default function About() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      // Bento cards rise in, in batches as they enter.
      gsap.set(".bento", { y: 80, opacity: 0, scale: 0.96 });
      ScrollTrigger.batch(".bento", {
        start: "top 88%",
        once: true,
        onEnter: (els) =>
          gsap.to(els, { y: 0, opacity: 1, scale: 1, stagger: 0.12, duration: 1.1, ease: "expo.out" }),
      });

      // Intro paragraph lights up word by word while scrolling.
      const split = SplitText.create(".about-statement", { type: "words" });
      gsap.fromTo(
        split.words,
        { opacity: 0.18 },
        {
          opacity: 1,
          stagger: 0.05,
          ease: "none",
          scrollTrigger: { trigger: ".about-statement", start: "top 80%", end: "bottom 45%", scrub: true },
        }
      );

      // Photo parallax inside its card.
      gsap.fromTo(
        ".about-photo",
        { yPercent: -12, scale: 1.2 },
        { yPercent: 8, scale: 1.05, ease: "none", scrollTrigger: { trigger: ".about-photo-card", scrub: true } }
      );

      // Floating avatar.
      gsap.to(".about-avatar", { y: -14, duration: 2.6, ease: "sine.inOut", yoyo: true, repeat: -1 });

      // "3+" counter.
      const n = { v: 0 };
      gsap.to(n, {
        v: 3,
        duration: 1.6,
        ease: "power2.out",
        scrollTrigger: { trigger: ".about-years", start: "top 85%", once: true },
        onUpdate: () => (document.querySelector(".about-years").textContent = `${Math.round(n.v)}+`),
      });

      return () => split.revert();
    },
    { scope: root }
  );

  return (
    <section id="about" ref={root} className="mx-auto max-w-[1200px] px-6 pt-36 pb-10 md:px-8">
      <SectionHeading index="01" label="About me" title="The person" outline="behind the pixels" />

      <div className="flex flex-wrap gap-4">
        {/* Statement */}
        <div className="bento flex min-w-0 flex-[2_1_560px] flex-col justify-between gap-10 rounded-[32px] border border-line bg-card p-8 md:p-11">
          <p className="m-0 text-[13px] tracking-[0.14em] text-muted uppercase">Hello there</p>
          <p className="about-statement m-0 text-2xl leading-[1.3] font-medium tracking-[-0.02em] md:text-[32px]">
            I'm a {profile.role} who turns complex products into <span className="text-lime">fast</span>,{" "}
            <em>animated</em> experiences people love to use. Architecture first, pixels perfect, motion with purpose.
          </p>
          <div className="flex flex-wrap gap-2.5">
            {focus.map((f) => (
              <Chip key={f} tone="filled">
                {f}
              </Chip>
            ))}
          </div>
        </div>

        {/* Avatar */}
        <div className="bento relative min-h-[440px] min-w-0 flex-[1_1_300px] overflow-hidden rounded-[32px] bg-lime">
          <div className="animate-spin-slow absolute top-1/2 left-1/2 -mt-[280px] -ml-[280px] size-[560px] rounded-full border border-dashed border-ink/30" />
          <p aria-hidden className="absolute top-[70px] left-[22px] m-0 text-[118px] leading-[0.85] font-semibold tracking-[-0.05em] text-transparent [-webkit-text-stroke:1.5px_rgba(10,10,10,0.3)]">
            WHO?
          </p>
          <div className="absolute inset-x-0 bottom-0 flex h-[86%] justify-center">
            <img src="/images/avatar-3d.webp" alt="3D avatar of Wahab" loading="lazy" className="about-avatar h-full w-auto object-contain" />
          </div>
          <span className="absolute top-5 left-5 rounded-full bg-ink px-3.5 py-2 text-sm font-medium text-fg">Hi! I'm Wahab</span>
        </div>

        {/* Photo */}
        <div className="bento about-photo-card group relative min-h-[320px] min-w-0 flex-[1_1_260px] overflow-hidden rounded-[32px] bg-raised">
          <img
            src="/images/portrait.webp"
            alt="Wahab in the mountains"
            loading="lazy"
            className="about-photo absolute inset-0 size-full object-cover object-[50%_25%] grayscale transition-[filter] duration-700 group-hover:grayscale-0"
          />
          <div className="absolute inset-x-4 bottom-4 flex items-center gap-2.5 rounded-2xl bg-ink/85 px-4 py-3 text-[15px] font-medium backdrop-blur">
            <FiMapPin className="text-lime" /> {profile.location}
          </div>
        </div>

        {/* Currently */}
        <div className="bento flex min-w-0 flex-[1_1_260px] flex-col justify-between gap-6 rounded-[32px] bg-paper p-8 text-ink">
          <div className="flex items-center justify-between">
            <span className="text-[13px] tracking-[0.14em] text-paper-muted uppercase">Currently</span>
            <span className="animate-pulse-dot size-2.5 rounded-full bg-[#22a35a]" />
          </div>
          <div>
            <p className="m-0 text-[28px] leading-[1.1] font-semibold tracking-[-0.02em]">{profile.role}</p>
            <p className="m-0 mt-2 text-base text-paper-muted">{profile.company} · since Oct 2025</p>
          </div>
        </div>

        {/* Years */}
        <div className="bento flex min-w-0 flex-[1_1_260px] flex-col justify-between gap-6 rounded-[32px] border border-line bg-card p-8">
          <span className="text-[13px] tracking-[0.14em] text-muted uppercase">Experience</span>
          <div>
            <p className="about-years m-0 text-8xl leading-[0.85] font-semibold tracking-[-0.05em] text-lime">3+</p>
            <p className="m-0 mt-3 text-base text-soft">years shipping production web apps</p>
          </div>
        </div>

        {/* Education */}
        <div className="bento flex min-w-0 flex-[1_1_260px] flex-col justify-between gap-6 rounded-[32px] border border-line bg-card p-8">
          <LuGraduationCap className="text-[30px] text-lime" aria-hidden />
          <div>
            <p className="m-0 text-[13px] tracking-[0.14em] text-muted uppercase">Education</p>
            <p className="m-0 mt-2 text-2xl font-semibold">BS Computer Science</p>
            <p className="m-0 mt-1 text-[15px] text-muted">Lahore Garrison University · 2021–2025</p>
          </div>
        </div>
      </div>
    </section>
  );
}
