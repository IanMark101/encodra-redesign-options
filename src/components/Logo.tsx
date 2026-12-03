import { links } from "./site";

export function Logo({ size = 34 }: { size?: number }) {
  return (
    <span className="flex items-center gap-2.5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={links.logoMark} alt="" width={size} height={size} className="object-contain" style={{ width: size, height: size }} />
      <span className="font-display text-[17px] font-bold tracking-[0.08em] text-ink">ENCODRA</span>
    </span>
  );
}
