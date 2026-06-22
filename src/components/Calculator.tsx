import { useMemo, useState, type FormEvent } from "react";
import { Check, Send, CheckCircle2 } from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { warehouses, calc } from "../data/site";

const inputCls =
  "w-full rounded-xl border border-line bg-cream-50 px-4 py-3 text-ink-900 placeholder-ink-500/50 outline-none transition-all focus:border-brand-500/70 focus:bg-surface focus:ring-2 focus:ring-brand-500/15";

const labelCls = "text-sm font-medium text-ink-700";

/** Full quote form (UI-only) mirroring the live site's calculator. */
export function Calculator() {
  const [source, setSource] = useState(warehouses[0].city);
  const [dest, setDest] = useState(calc.destinations[0]);
  const [mode, setMode] = useState(calc.modes[0].key);
  const [weight, setWeight] = useState("500");
  const [volume, setVolume] = useState("2.5");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [sent, setSent] = useState(false);

  const estimate = useMemo(() => {
    const w = parseFloat(weight) || 0;
    const v = parseFloat(volume) || 0;
    if (!w && !v) return null;
    const rate = calc.modes.find((m) => m.key === mode)?.rate ?? 2;
    const chargeable = Math.max(w, v * 167);
    return Math.round(chargeable * rate);
  }, [weight, volume, mode]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="calculator" className="relative overflow-hidden border-y border-line bg-cream-100 py-24 sm:py-32">
      <div className="aurora pointer-events-none absolute -right-20 top-0 h-[40vh] w-[40vh] rounded-full bg-brand-500/10 blur-[120px]" />
      <div className="relative mx-auto grid max-w-7xl items-start gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        {/* left info */}
        <Reveal className="lg:sticky lg:top-28">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-brand-500">{calc.eyebrow}</p>
          <h2 className="mt-3 font-display text-4xl font-extrabold text-ink-900 sm:text-5xl">{calc.heading}</h2>
          <p className="mt-4 max-w-md text-ink-500">{calc.paragraph}</p>

          <ul className="mt-8 space-y-3">
            {calc.checkpoints.map((c) => (
              <li key={c} className="flex items-center gap-3 text-ink-900">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-500/12 text-brand-600">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span className="font-medium">{c}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* form card */}
        <Reveal delay={0.1}>
          <div className="rounded-3xl border border-line bg-surface p-6 shadow-xl shadow-ink-900/5 sm:p-8">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-bold text-ink-900">Yük məlumatları</h3>
              <span className="rounded-full bg-brand-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-600">
                Ödənişsiz
              </span>
            </div>

            {sent ? (
              <div className="flex flex-col items-center gap-4 py-12 text-center">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-brand-500/12 text-brand-600">
                  <CheckCircle2 className="h-8 w-8" />
                </span>
                <h4 className="font-display text-2xl font-bold text-ink-900">Təklifiniz qəbul edildi</h4>
                <p className="max-w-sm text-ink-500">
                  KAVKAZ Logistics komandası 1 saat ərzində sizinlə əlaqə saxlayacaq.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="press mt-1 rounded-full border border-line px-6 py-2.5 text-sm font-semibold text-ink-900 hover:border-brand-500/50"
                >
                  Yeni hesablama
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-2 sm:col-span-2">
                  <span className={labelCls}>Mənbə anbarı (Çin)</span>
                  <select value={source} onChange={(e) => setSource(e.target.value)} className={inputCls}>
                    {warehouses.map((w) => (
                      <option key={w.city} value={w.city}>{w.city}</option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-2 sm:col-span-2">
                  <span className={labelCls}>Təyinat (Azərbaycan)</span>
                  <select value={dest} onChange={(e) => setDest(e.target.value)} className={inputCls}>
                    {calc.destinations.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-2">
                  <span className={labelCls}>Çəki (kq)</span>
                  <input type="number" min="0" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="500" className={inputCls} />
                </label>
                <label className="flex flex-col gap-2">
                  <span className={labelCls}>Həcm (m³)</span>
                  <input type="number" min="0" step="0.01" value={volume} onChange={(e) => setVolume(e.target.value)} placeholder="2.5" className={inputCls} />
                </label>

                <div className="flex flex-col gap-2 sm:col-span-2">
                  <span className={labelCls}>Daşıma növü</span>
                  <div className="grid grid-cols-2 gap-2">
                    {calc.modes.map((m) => (
                      <button
                        type="button"
                        key={m.key}
                        onClick={() => setMode(m.key)}
                        aria-pressed={mode === m.key}
                        className={`press rounded-xl border px-3 py-2.5 text-sm font-semibold transition-all ${
                          mode === m.key
                            ? "border-brand-500 bg-brand-500/8 text-brand-600"
                            : "border-line bg-cream-50 text-ink-700 hover:border-brand-500/40"
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="flex flex-col gap-2">
                  <span className={labelCls}>Ad Soyad</span>
                  <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Əli Məmmədov" className={inputCls} />
                </label>
                <label className="flex flex-col gap-2">
                  <span className={labelCls}>Email</span>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@example.com" className={inputCls} />
                </label>

                <label className="flex flex-col gap-2 sm:col-span-2">
                  <span className={labelCls}>Telefon</span>
                  <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+994 50 215 42 55" className={inputCls} />
                </label>

                <label className="flex flex-col gap-2 sm:col-span-2">
                  <span className={labelCls}>Əlavə qeyd</span>
                  <textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Əlavə qeyd (məhsul növü, ölçü və s.)" className={`${inputCls} resize-none`} />
                </label>

                {/* Estimate — live, shown immediately (no calculate step) */}
                {estimate !== null && (
                  <div className="sm:col-span-2 flex items-center justify-between rounded-2xl bg-ink-900 px-5 py-4 text-cream-50">
                    <div>
                      <div className="text-xs font-medium uppercase tracking-wide text-cream-200/80">Təxmini qiymət</div>
                      <div className="text-xs text-cream-200/70">18–20 gün tranzit · Bakıya çatdırılma daxil</div>
                    </div>
                    <div className="font-display text-4xl font-extrabold text-brand-400">
                      ${estimate.toLocaleString("az-AZ")}
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  className="press sm:col-span-2 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-7 py-3.5 text-sm font-semibold text-oncrimson shadow-lg shadow-brand-500/20 transition-all hover:bg-brand-600"
                >
                  Təklif göndər
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
