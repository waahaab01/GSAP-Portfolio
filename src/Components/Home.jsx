import { cubicBezier, motion, useInView } from "motion/react";
import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const headingVariants = {
  hidden: { y: -120, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

const Home = () => {
  const containerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth < 768);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full min-h-screen flex flex-col items-center justify-center bg-ink relative overflow-hidden"
    >
      {isMobile && (
        <motion.img
          src="/pfp.png"
          alt="profile"
          className="floating-img w-38 h-38 my-8 rounded-full border-2 border-accent shadow-[0_0_30px_rgba(124,92,255,0.6)]"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 1.5 }}
        />
      )}

      <div className="relative z-10 w-full flex flex-col items-center justify-center md:pt-24">
        {/* Frontend */}
        <div className="w-full overflow-hidden">
          <motion.h1
            variants={headingVariants}
            initial="hidden"
            animate="visible"
            transition={{ duration: 2, ease: "easeIn" }}
            className={`frontend text-5xl md:text-9xl font-bold uppercase ${
              isMobile ? "text-center" : "pl-5"
            }`}
          >
            <span className="text-gradient">Frontend</span>
          </motion.h1>
        </div>

        {/* Developer */}
        <div className="w-full overflow-hidden mt-2">
          <motion.h1
            variants={headingVariants}
            initial={{ y: 110 }}
            animate="visible"
            transition={{ duration: 2, ease: "easeInOut" }}
            className={`developer text-5xl md:text-9xl font-bold uppercase ${
              isMobile
                ? "text-center text-muted"
                : "text-right w-full pr-8 text-muted/80"
            }`}
          >
            Developer
          </motion.h1>
        </div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 2 }}
          className={`pt-4 ${
            isMobile
              ? "text-center w-[90%] text-base font-medium text-fg/80"
              : "w-[82%] m-auto text-sm md:text-lg text-right font-semibold text-fg/80"
          }`}
        >
          Driven by curiosity, creativity, and a commitment <br /> to crafting
          beautiful web solutions.
        </motion.p>
        {isMobile && (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              const section = document.getElementById("projects");
              if (section) {
                section.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="mt-10 px-6 py-3 rounded-full text-white font-semibold bg-brand-gradient shadow-[0_0_20px_rgba(124,92,255,0.5)] hover:shadow-[0_0_35px_rgba(34,211,238,0.6)] transition-all duration-300"
          >
            Explore My Work
          </motion.button>
        )}

        <div className="h-1 bg-brand-gradient w-32 md:w-80 mt-10 mb-10 rounded-full shadow-[0_0_15px_rgba(124,92,255,0.6)]" />
      </div>
    </div>
  );
};

export default Home;
