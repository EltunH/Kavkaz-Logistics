import { useEffect, useRef } from "react";

/**
 * Ambient logistics-corridor field — full-page canvas behind all content.
 * Small crimson "cargo" dots drift left→right (the China → Baku direction)
 * along horizontal lanes, each leaving a short fading trail, evoking shipments
 * moving down the corridor. Monochrome crimson so it reads on both the cream
 * and dark themes. Performance-budgeted: count scales to viewport but is
 * capped, DPR-aware, paused off-screen, single static frame under
 * prefers-reduced-motion. Only the canvas paints — no layout work.
 */

type Cargo = { x: number; y: number; sp: number; r: number; trail: number };

const MAX = 30;
const BRAND = "219,59,43"; // --color-brand-500 rgb

export function RouteField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let cargo: Cargo[] = [];
    let raf = 0;
    let running = true;

    const rand = (a: number, b: number) => a + Math.random() * (b - a);

    function build() {
      const count = Math.min(MAX, Math.floor(w / 55));
      cargo = Array.from({ length: count }, () => {
        const sp = rand(0.4, 1.3);
        return {
          x: Math.random() * w,
          y: rand(0.06, 0.94) * h,
          sp,
          r: rand(1.4, 3),
          trail: rand(34, 70) * sp,
        };
      });
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      canvas!.style.width = w + "px";
      canvas!.style.height = h + "px";
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    }

    function draw() {
      ctx!.clearRect(0, 0, w, h);

      for (const c of cargo) {
        if (!reduce) {
          c.x += c.sp;
          if (c.x - c.trail > w) {
            c.x = -c.trail;
            c.y = rand(0.06, 0.94) * h;
          }
        }

        // fading trail behind the dot (the route it travelled)
        const tailX = c.x - c.trail;
        const grad = ctx!.createLinearGradient(tailX, 0, c.x, 0);
        grad.addColorStop(0, `rgba(${BRAND},0)`);
        grad.addColorStop(1, `rgba(${BRAND},0.34)`);
        ctx!.strokeStyle = grad;
        ctx!.lineWidth = c.r * 0.9;
        ctx!.lineCap = "round";
        ctx!.beginPath();
        ctx!.moveTo(tailX, c.y);
        ctx!.lineTo(c.x, c.y);
        ctx!.stroke();

        // cargo head
        ctx!.beginPath();
        ctx!.arc(c.x, c.y, c.r, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(${BRAND},0.7)`;
        ctx!.fill();
      }

      if (running && !reduce) raf = requestAnimationFrame(draw);
    }

    const onVisibility = () => {
      running = !document.hidden;
      if (running && !reduce) {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(draw);
      }
    };

    resize();
    draw(); // first frame (also the only frame under reduced-motion)

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  );
}
