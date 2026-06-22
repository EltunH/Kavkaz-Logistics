/**
 * Ambient page background — sits behind every section (fixed, -z-10).
 * Faint crimson map-grid (static) + two soft drifting glows so the cream
 * sections never read as empty. Pure CSS transform/opacity, off the main
 * thread, very low opacity so it never competes with content.
 */
export function SiteBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="map-grid absolute inset-0" />
      <div className="aurora absolute -left-[12%] top-[18%] h-[42vh] w-[42vh] rounded-full bg-brand-500/[0.05] blur-[120px]" />
      <div
        className="aurora absolute right-[-10%] top-[58%] h-[40vh] w-[40vh] rounded-full bg-brand-400/[0.045] blur-[120px]"
        style={{ animationDelay: "8s" }}
      />
    </div>
  );
}
