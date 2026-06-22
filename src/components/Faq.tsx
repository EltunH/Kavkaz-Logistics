import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { faq } from "../data/site";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative mx-auto max-w-3xl px-5 py-24 sm:px-8 sm:py-32">
      <Reveal>
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-brand-500">
            Tez-tez verilən suallar
          </p>
          <h2 className="mt-3 font-display text-4xl font-extrabold text-ink-900 sm:text-5xl">
            Bilmək istədikləriniz
          </h2>
          <p className="mt-4 text-ink-500">Ən çox soruşulan suallar və cavablar.</p>
        </div>
      </Reveal>

      <div className="mt-12 space-y-3">
        {faq.map((item, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={item.q} delay={i * 0.05}>
              <div className="overflow-hidden rounded-2xl border border-line bg-surface transition-colors duration-300 hover:border-brand-500/30">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-base font-semibold text-ink-900 sm:text-lg">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-brand-500 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className="grid transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-sm leading-relaxed text-ink-500">{item.a}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
