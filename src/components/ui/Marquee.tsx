import { marqueeItems } from "../../data/site";

/** Infinite logo/keyword marquee (duplicated track for seamless loop). */
export function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];
  return (
    <div className="marquee-pause relative overflow-hidden border-y border-line bg-cream-100 py-5">
      <div className="marquee-track gap-10">
        {items.map((it, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap">
            <span className="font-display text-lg font-semibold text-ink-500">{it}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
          </span>
        ))}
      </div>
      {/* edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-cream-100 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-cream-100 to-transparent" />
    </div>
  );
}
