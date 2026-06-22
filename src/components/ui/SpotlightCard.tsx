import { type ReactNode, type MouseEvent } from "react";

/** Card with a mouse-following crimson glow (reactbits-style spotlight). */
export function SpotlightCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <div
      onMouseMove={onMove}
      className={`spotlight rounded-2xl border border-line bg-surface transition-all duration-300 ${className}`}
    >
      {children}
    </div>
  );
}
