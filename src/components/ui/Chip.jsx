const tones = {
  outline: "border border-line-strong text-soft",
  filled: "bg-raised text-soft",
  lime: "bg-[#1e2410] text-lime",
};

export default function Chip({ children, tone = "outline", className = "" }) {
  return (
    <span className={`inline-block rounded-full px-3.5 py-1.5 text-sm ${tones[tone]} ${className}`}>
      {children}
    </span>
  );
}
