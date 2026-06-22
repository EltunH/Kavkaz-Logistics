import { Link } from "react-router-dom";
import { motion, type Variants } from "framer-motion";
import { Calculator, PackageSearch, ArrowRight, Sparkles } from "lucide-react";
import { fadeUp } from "./ui/Reveal";
import { CorridorMap } from "./CorridorMap";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

/** Entry hero — big headline + live corridor map. */
export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24">
      <div className="aurora pointer-events-none absolute -left-32 top-10 h-[44vh] w-[44vh] rounded-full bg-brand-500/10 blur-[120px]" />
      <div
        className="aurora pointer-events-none absolute right-0 top-40 h-[40vh] w-[40vh] rounded-full bg-brand-400/10 blur-[120px]"
        style={{ animationDelay: "5s" }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-ink-700"
          >
            <Sparkles className="h-3.5 w-3.5 text-brand-500" />
            Çin → Azərbaycan koridoru
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="mt-6 font-display text-[clamp(2.7rem,6.5vw,5.2rem)] font-extrabold leading-[0.98] text-ink-900"
          >
            Çindən Azərbaycana <span className="shiny-text">etibarlı</span> yükdaşıma
          </motion.h1>

          <motion.p variants={fadeUp} className="mt-7 max-w-xl text-lg leading-relaxed text-ink-500">
            Qruplaşdırma, gömrük və qapıdan-qapıya çatdırılma — tək komandadan, 18–20 günə.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="/#calculator"
              className="press group inline-flex items-center gap-2 rounded-full bg-brand-500 px-7 py-3.5 text-sm font-semibold text-oncrimson shadow-lg shadow-brand-500/20 hover:bg-brand-600 hover:shadow-xl hover:shadow-brand-500/30"
            >
              <Calculator className="h-4 w-4" />
              Qiyməti hesabla
            </a>
            <Link
              to="/track"
              className="press group inline-flex items-center gap-2 rounded-full border border-ink-900/15 bg-surface px-7 py-3.5 text-sm font-semibold text-ink-900 hover:border-brand-500/50"
            >
              <PackageSearch className="h-4 w-4 text-brand-500" />
              Yükümü izlə
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-3xl border border-line bg-surface p-6 shadow-xl shadow-ink-900/5 sm:p-8"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-500">Canlı marşrut</span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-600">
              <span className="h-2 w-2 animate-pulse rounded-full bg-brand-500" />
              Aktiv
            </span>
          </div>
          <CorridorMap />
          <div className="mt-4 grid grid-cols-3 gap-3 border-t border-line pt-4 text-center">
            <div>
              <div className="font-display text-xl font-bold text-ink-900">18–20</div>
              <div className="text-xs text-ink-500">gün tranzit</div>
            </div>
            <div>
              <div className="font-display text-xl font-bold text-ink-900">4+</div>
              <div className="text-xs text-ink-500">Çin anbarı</div>
            </div>
            <div>
              <div className="font-display text-xl font-bold text-ink-900">40%</div>
              <div className="text-xs text-ink-500">qənaət</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
