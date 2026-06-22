import { Reveal } from "./ui/Reveal";
import { CountUp } from "./ui/CountUp";
import { stats } from "../data/site";

export function Stats() {
  return (
    <section className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8">
      <Reveal>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line lg:grid-cols-5">
          {stats.map((s) => (
            <div key={s.label} className="bg-surface px-6 py-8 text-center">
              <div className="font-display text-4xl font-extrabold tracking-tight text-ink-900 sm:text-5xl">
                {s.kind === "count" ? (
                  <CountUp value={s.value} prefix={s.prefix} suffix={s.suffix} />
                ) : (
                  s.display
                )}
              </div>
              <div className="mt-2 text-sm font-medium text-ink-500">{s.label}</div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
