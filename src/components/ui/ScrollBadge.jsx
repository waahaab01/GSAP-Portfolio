import { FiArrowDown } from "react-icons/fi";
import { useApp } from "../../context/AppContext";

/** Rotating "Scroll to explore" ring with an arrow in the middle. */
export default function ScrollBadge({ to = "about" }) {
  const { scrollTo } = useApp();
  return (
    <a
      href={`#${to}`}
      onClick={(e) => {
        e.preventDefault();
        scrollTo(to);
      }}
      aria-label="Scroll to explore"
      data-cursor="hover"
      className="relative block size-[120px] shrink-0"
    >
      <svg viewBox="0 0 120 120" className="animate-spin-badge size-full" aria-hidden>
        <defs>
          <path id="badge-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <text fontSize="11.5" letterSpacing="3.4" fill="#9a9a92">
          <textPath href="#badge-circle">SCROLL TO EXPLORE • SCROLL TO EXPLORE •</textPath>
        </text>
      </svg>
      <span className="absolute inset-9 flex items-center justify-center rounded-full bg-lime text-ink">
        <FiArrowDown className="text-lg" />
      </span>
    </a>
  );
}
