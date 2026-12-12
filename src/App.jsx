import { useEffect, useMemo, useState } from "react";
import { ScrollTrigger, prefersReducedMotion } from "./lib/gsap";
import { AppContext } from "./context/AppContext";
import { useSmoothScroll } from "./hooks/useSmoothScroll";

import Preloader from "./components/layout/Preloader";
import Cursor from "./components/layout/Cursor";
import SideNav from "./components/layout/SideNav";
import MobileMenu from "./components/layout/MobileMenu";

import Hero from "./sections/Hero";
import StackBand from "./sections/StackBand";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";

export default function App() {
  const skipIntro = prefersReducedMotion();
  const [ready, setReady] = useState(skipIntro); // hero intro may start
  const [loading, setLoading] = useState(!skipIntro); // preloader on screen
  const scrollTo = useSmoothScroll({ paused: loading });

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    // Re-measure triggers once fonts and images have settled.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    return () => window.removeEventListener("load", refresh);
  }, []);

  const value = useMemo(() => ({ ready, scrollTo }), [ready, scrollTo]);

  return (
    <AppContext.Provider value={value}>
      {loading && <Preloader onReveal={() => setReady(true)} onDone={() => setLoading(false)} />}
      <Cursor />
      <SideNav />
      <MobileMenu />

      <main className="overflow-x-clip">
        <Hero />
        <StackBand />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
    </AppContext.Provider>
  );
}
