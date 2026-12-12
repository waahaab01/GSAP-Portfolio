import { useRef } from "react";
import { FiArrowUpRight, FiArrowUp, FiMail, FiDownload, FiLinkedin } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/gsap";
import { profile } from "../data/profile";
import Marquee from "../components/ui/Marquee";
import MagneticButton from "../components/ui/MagneticButton";

export default function Contact() {
  const root = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        ".contact-card",
        { scale: 0.86, borderRadius: "120px", y: 80 },
        {
          scale: 1,
          borderRadius: "40px",
          y: 0,
          ease: "none",
          scrollTrigger: { trigger: ".contact-card", start: "top bottom", end: "top 45%", scrub: 0.8 },
        }
      );
      gsap.from(".contact-copy > *, .contact-actions > *", {
        y: 50,
        opacity: 0,
        stagger: 0.08,
        duration: 1.1,
        ease: "expo.out",
        scrollTrigger: { trigger: ".contact-card", start: "top 65%", once: true },
      });
    },
    { scope: root }
  );

  return (
    <section id="contact" ref={root} className="pt-40">
      <Marquee
        items={["Let's work together", "Let's work together"]}
        duration={40}
        className="mb-[72px] gap-12 text-[clamp(64px,10vw,150px)] leading-none font-semibold tracking-[-0.045em] [&_span>span:last-child]:text-lime"
        itemClassName={(i) => (i % 2 ? "text-outline" : "")}
      />

      <div className="mx-auto max-w-[1200px] px-6 pb-12 md:px-8">
        <div className="contact-card relative flex flex-wrap items-center justify-between gap-12 overflow-hidden rounded-[40px] bg-paper px-7 py-12 text-ink md:px-14 md:py-16">
          <div className="animate-spin-slow absolute -top-[180px] -right-[140px] size-[480px] rounded-full border border-dashed border-[#dadad2]" />
          <div className="absolute -top-[100px] -right-[60px] size-[320px] rounded-full border border-[#dadad2]" />

          <div className="contact-copy relative min-w-0 flex-[2_1_520px]">
            <p className="m-0 mb-[18px] text-sm tracking-[0.16em] text-lime-deep uppercase">(05) Contact</p>
            <h2 className="m-0 text-[clamp(40px,5vw,68px)] leading-none font-semibold tracking-[-0.035em]">
              Let's turn your vision into <span className="text-lime-deep">reality.</span>
            </h2>
            <p className="m-0 mt-[22px] max-w-[480px] text-lg leading-relaxed text-paper-muted">
              Have a project, a role or an idea? Send a message and let's build something great.
            </p>
          </div>

          <div className="contact-actions relative flex min-w-0 flex-[1_1_300px] flex-col gap-3">
            <a
              href={`mailto:${profile.email}`}
              data-cursor="hover"
              className="group flex items-center justify-between rounded-[18px] bg-ink px-6 py-5 text-lg font-medium text-fg"
            >
              <span className="flex items-center gap-3">
                <FiMail /> Email me
              </span>
              <FiArrowUpRight className="text-xl transition-transform duration-300 group-hover:rotate-45" />
            </a>
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noreferrer"
              data-cursor="hover"
              className="group flex items-center justify-between rounded-[18px] bg-lime px-6 py-5 text-lg font-semibold text-ink"
            >
              <span className="flex items-center gap-3">
                <FaWhatsapp /> WhatsApp
              </span>
              <FiArrowUpRight className="text-xl transition-transform duration-300 group-hover:rotate-45" />
            </a>
            <div className="flex gap-3">
              <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="flex flex-1 items-center justify-center gap-2 rounded-[18px] border border-[#d0d0c8] p-4 text-base transition-colors hover:bg-ink hover:text-fg">
                <FiLinkedin /> LinkedIn
              </a>
              <a href={profile.resume} download className="flex flex-1 items-center justify-center gap-2 rounded-[18px] border border-[#d0d0c8] p-4 text-base transition-colors hover:bg-ink hover:text-fg">
                <FiDownload /> CV
              </a>
            </div>
          </div>
        </div>
      </div>

      <footer className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 border-t border-line px-6 pt-7 pb-10 text-sm text-faint md:px-8">
        <span>
          © 2026 {profile.fullName} · {profile.location}
        </span>
        <span>Built with React, GSAP &amp; Tailwind</span>
        <MagneticButton to="home" variant="ghost" icon={FiArrowUp} className="!px-4 !py-2.5 text-sm">
          Back to top
        </MagneticButton>
      </footer>
    </section>
  );
}
