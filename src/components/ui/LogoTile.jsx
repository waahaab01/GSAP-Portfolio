/** Square tile with a tech logo (or a text badge) and optional caption. */
export default function LogoTile({ src, badge, name, size = "md" }) {
  const box = size === "md" ? "w-[92px] pt-3.5 pb-2.5" : "size-16 justify-center";
  return (
    <div data-tile className={`flex flex-col items-center gap-2 rounded-[20px] bg-raised ${box}`}>
      {badge ? (
        <span className="flex size-10 items-end justify-end rounded-lg bg-[#3178c6] pr-1.5 pb-0.5 text-[15px] font-semibold text-white">
          {badge}
        </span>
      ) : (
        <img src={src} alt="" loading="lazy" className={size === "md" ? "size-10 object-contain" : "size-9 object-contain"} />
      )}
      {size === "md" && <span className="text-[13px] text-soft">{name}</span>}
    </div>
  );
}
