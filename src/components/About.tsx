import { ArrowRight, Check, Boxes } from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { hero } from "../data/site";

/** "Şirkət haqqında" — image + positioning + key points (matches live site). */
export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-20 sm:py-28">
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        {/* image */}
        <Reveal>
          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] border border-line shadow-2xl shadow-ink-900/10">
              <img
                src={hero.image}
                alt="KAVKAZ Logistics — hava, dəniz və quru daşıma"
                className="aspect-[4/5] w-full object-cover sm:aspect-square"
              />
            </div>
            <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-2xl border border-line bg-surface/90 p-4 shadow-xl shadow-ink-900/10 backdrop-blur-md sm:right-auto">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-500 text-oncrimson">
                <Boxes className="h-5 w-5" />
              </span>
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-500">{hero.chipTop}</div>
                <div className="font-display text-lg font-bold text-ink-900">{hero.chipMain}</div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* content */}
        <Reveal delay={0.1}>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-600">
            {hero.eyebrow}
          </span>
          <h2 className="mt-6 font-display text-[clamp(2.2rem,4.5vw,3.6rem)] font-extrabold leading-[1.03] text-ink-900">
            Çindən Azərbaycana <span className="shiny-text">ixtisaslaşmış</span> logistika tərəfdaşı
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-500">{hero.paragraph}</p>

          <ul className="mt-8 space-y-4">
            {hero.points.map((p) => (
              <li key={p.title} className="flex gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-500/12 text-brand-600">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <div>
                  <div className="font-semibold text-ink-900">{p.title}</div>
                  <div className="text-sm text-ink-500">{p.text}</div>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-9">
            <a
              href="/#calculator"
              className="press group inline-flex items-center gap-2 rounded-full bg-brand-500 px-7 py-3.5 text-sm font-semibold text-oncrimson shadow-lg shadow-brand-500/20 hover:bg-brand-600 hover:shadow-xl hover:shadow-brand-500/30"
            >
              {hero.cta}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
