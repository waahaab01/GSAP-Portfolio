import { useRef } from "react";
import { useMagnetic } from "../../hooks/useMagnetic";
import { useApp } from "../../context/AppContext";

const variants = {
  lime: "bg-lime text-ink font-semibold shadow-[0_12px_44px_rgba(212,255,63,0.25)]",
  ghost: "border border-line-strong bg-ink/60 text-fg font-medium hover:border-fg",
  dark: "bg-ink text-fg font-medium",
};

/**
 * Pill link with a magnetic hover. `to` scrolls to a section id;
 * `href` is a normal link (external links open in a new tab).
 */
export default function MagneticButton({ to, href, variant = "lime", icon: Icon, children, className = "", ...rest }) {
  const ref = useRef(null);
  const { scrollTo } = useApp();
  useMagnetic(ref, 0.3);

  const external = href?.startsWith("http");
  const onClick = to
    ? (e) => {
        e.preventDefault();
        scrollTo(to);
      }
    : undefined;

  return (
    <a
      ref={ref}
      href={to ? `#${to}` : href}
      onClick={onClick}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      data-cursor="hover"
      className={`group inline-flex items-center gap-2.5 rounded-full px-7 py-4 text-base transition-colors duration-300 ${variants[variant]} ${className}`}
      {...rest}
    >
      <span>{children}</span>
      {Icon && <Icon className="text-lg transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />}
    </a>
  );
}
