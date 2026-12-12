import { useRef } from "react";
import { useRevealText } from "../../hooks/useRevealText";

/** "(01) Label" eyebrow + big heading where `outline` renders as stroked text. */
export default function SectionHeading({ index, label, title, outline, aside, className = "" }) {
  const titleRef = useRef(null);
  useRevealText(titleRef, { type: "words", stagger: 0.06 });

  return (
    <div className={`mb-14 flex flex-wrap items-end justify-between gap-6 ${className}`}>
      <div>
        <p className="eyebrow mb-4">
          ({index}) {label}
        </p>
        <h2
          ref={titleRef}
          className="m-0 text-[clamp(44px,6vw,84px)] leading-[0.95] font-semibold tracking-[-0.04em]"
        >
          {title} {outline && <span className="text-outline">{outline}</span>}
        </h2>
      </div>
      {aside && <p className="m-0 max-w-[380px] text-[17px] leading-relaxed text-muted">{aside}</p>}
    </div>
  );
}
