import { Reveal } from "./ui/Reveal";
import { process } from "../data/site";

export function Process() {
  return (
    <section className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <Reveal>
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-brand-500">Necə işləyir</p>
        <h2 className="mt-3 max-w-2xl font-display text-4xl font-extrabold text-ink-900 sm:text-5xl">
          Sifarişdən qapınıza — 4 sadə addım
        </h2>
      </Reveal>

      <div className="relative mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {/* connecting line (desktop) */}
        <div className="pointer-events-none absolute left-0 right-0 top-7 hidden h-px bg-line lg:block" />
        {process.map(({ step, title, text, Icon }, i) => (
          <Reveal key={step} delay={i * 0.08}>
            <div className="relative">
              <div className="flex items-center gap-4">
                <span className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-ink-900 text-cream-50">
                  <Icon className="h-6 w-6" />
                </span>
                <span className="font-display text-4xl font-extrabold text-cream-200">{step}</span>
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-ink-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
