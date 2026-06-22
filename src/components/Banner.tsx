import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { Calculator, PackageSearch, ArrowRight } from "lucide-react";

const tagline = "Çindən Azərbaycana etibarlı yükdaşıma həlləri";

/** Full-bleed cinematic banner using the real port/cargo image (parallax). */
export function Banner() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section ref={ref} className="relative flex min-h-[90vh] items-center overflow-hidden">
      {/* parallax image */}
      <motion.img
        style={{ y }}
        src="/banner.jpg"
        alt="KAVKAZ Logistics — beynəlxalq yükdaşıma"
        className="absolute inset-0 h-[124%] w-full object-cover"
        loading="lazy"
      />
      {/* overlays: dark base + crimson brand tint */}
      <div className="absolute inset-0 bg-ink-900/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-900/90 via-ink-900/50 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-600/30 via-transparent to-transparent" />

      <div className="relative mx-auto w-full max-w-7xl px-5 py-20 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-brand-400" />
            Çin → Azərbaycan
          </span>

          <h2 className="mt-6 font-display text-[clamp(2.2rem,5vw,4rem)] font-extrabold leading-[1.02] text-white">
            {tagline}
          </h2>

          <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/80">
            Konsolidasiya, gömrük və qapıdan-qapıya çatdırılma — tək komandadan, 18–20 günə.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="/#calculator"
              className="press group inline-flex items-center gap-2 rounded-full bg-brand-500 px-7 py-3.5 text-sm font-semibold text-oncrimson shadow-lg shadow-brand-500/30 hover:bg-brand-400"
            >
              <Calculator className="h-4 w-4" />
              Qiyməti hesabla
            </a>
            <Link
              to="/track"
              className="press group inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm hover:border-white/60"
            >
              <PackageSearch className="h-4 w-4" />
              Yükümü izlə
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
