import { Reveal } from "./ui/Reveal";
import { warehouses } from "../data/site";

function ChinaFlag() {
  return (
    <svg viewBox="0 0 30 20" className="h-4 w-6 rounded-sm shadow" aria-label="Çin">
      <rect width="30" height="20" fill="#de2910" />
      <g fill="#ffde00">
        <path d="M5 3 l1.18 3.63 -3.09 -2.24 h3.82 l-3.09 2.24z" />
        <circle cx="10.5" cy="2.2" r="0.9" />
        <circle cx="12" cy="4" r="0.9" />
        <circle cx="12" cy="6.4" r="0.9" />
        <circle cx="10.5" cy="8.2" r="0.9" />
      </g>
    </svg>
  );
}

export function Warehouses() {
  return (
    <section id="warehouses" className="relative overflow-hidden border-y border-line bg-cream-100 py-24 sm:py-32">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-brand-500">Çindəki anbarlar</p>
            <h2 className="mt-3 font-display text-4xl font-extrabold text-ink-900 sm:text-5xl">
              4 strateji nöqtə, bütün Çin əlçatandır
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-ink-500">
              Çinin əsas ixrac qovşaqlarında öz anbarlarımız var.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {warehouses.map((w, i) => (
            <Reveal key={w.city} delay={i * 0.07}>
              <div className="group h-full overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/40 hover:shadow-xl hover:shadow-ink-900/5">
                {/* image */}
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={w.img}
                    alt={`${w.city} anbarı`}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-ink-900/10 to-transparent" />
                  <div className="absolute left-3 top-3"><ChinaFlag /></div>
                  <span className="absolute right-3 top-3 font-display text-sm font-bold text-white/80">
                    {w.specialty ? `0${i + 1}` : ""}
                  </span>
                  <div className="absolute bottom-3 left-4 right-4">
                    <div className="font-display text-2xl font-bold text-white">{w.city}</div>
                    <div className="text-xs text-white/75">{w.sub}</div>
                  </div>
                </div>

                {/* rows */}
                <dl className="divide-y divide-line px-5 py-2 text-sm">
                  <div className="flex items-center justify-between py-2.5">
                    <dt className="text-ink-500">İxtisas</dt>
                    <dd className="font-semibold text-ink-900">{w.specialty}</dd>
                  </div>
                  <div className="flex items-center justify-between py-2.5">
                    <dt className="text-ink-500">Sahə</dt>
                    <dd className="font-semibold text-ink-900">{w.area}</dd>
                  </div>
                  <div className="flex items-center justify-between py-2.5">
                    <dt className="text-ink-500">Tranzit</dt>
                    <dd className="font-semibold text-brand-600">{w.transit} gün</dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
