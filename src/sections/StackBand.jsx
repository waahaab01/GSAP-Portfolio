import { marqueeStack } from "../data/skills";
import Marquee from "../components/ui/Marquee";

/** Tilted lime band with the core stack, reacting to scroll speed. */
export default function StackBand() {
  return (
    <div className="relative z-10 -mx-5 mt-5 -rotate-[1.5deg] bg-lime py-5 text-ink">
      <Marquee
        items={marqueeStack}
        duration={28}
        className="gap-8 text-[28px] font-semibold tracking-[-0.02em] uppercase md:text-[40px]"
      />
    </div>
  );
}
