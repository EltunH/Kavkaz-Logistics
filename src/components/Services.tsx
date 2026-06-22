import { Reveal } from "./ui/Reveal";
import { SpotlightCard } from "./ui/SpotlightCard";
import { services } from "../data/site";

export function Services() {
  return (
    <section id="services" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <Reveal>
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-brand-500">Xidmətlər</p>
        <h2 className="mt-3 max-w-2xl font-display text-4xl font-extrabold text-ink-900 sm:text-5xl">
          Bir koridor, tam logistika zənciri
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map(({ Icon, title, text }, i) => (
          <Reveal key={title} delay={i * 0.05}>
            <SpotlightCard className="group h-full p-7 hover:-translate-y-1 hover:border-brand-500/40">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-cream-100 text-brand-500 ring-1 ring-line transition-all group-hover:bg-brand-500 group-hover:text-oncrimson group-hover:ring-brand-500">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-ink-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{text}</p>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
