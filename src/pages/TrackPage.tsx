import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { PackageSearch, Check, Truck, Boxes, Warehouse, ArrowLeft, Clock, MapPin } from "lucide-react";
import { Reveal } from "../components/ui/Reveal";
import { contact } from "../data/site";

const demoTimeline = [
  { Icon: Boxes, label: "Çin anbarında qəbul edildi", at: "Yiwu · 12 İyun", done: true },
  { Icon: Truck, label: "Koridorda — tranzitdə", at: "Horgos sərhədi · 18 İyun", done: true },
  { Icon: Warehouse, label: "Bakı gömrüyündə", at: "Gözlənilir", done: false },
  { Icon: Check, label: "Çatdırılma", at: "Gözlənilir", done: false },
];

/** Dedicated /track page (UI-only demo). */
export function TrackPage() {
  const [code, setCode] = useState("");
  const [shown, setShown] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (code.trim()) setShown(true);
  };

  return (
    <section className="relative min-h-screen overflow-hidden pt-32 pb-24 sm:pt-40">
      <div className="aurora pointer-events-none absolute -right-24 top-10 h-[40vh] w-[40vh] rounded-full bg-brand-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-3xl px-5 sm:px-8">
        <Reveal>
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-500 transition-colors hover:text-brand-600">
            <ArrowLeft className="h-4 w-4" /> Ana səhifə
          </Link>
          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.22em] text-brand-500">Yükümü izlə</p>
          <h1 className="mt-3 font-display text-4xl font-extrabold text-ink-900 sm:text-5xl">Yükünüz harada?</h1>
          <p className="mt-4 max-w-xl text-ink-500">
            İzləmə kodunu daxil edin — yükünüzün koridordakı mövqeyini real vaxtda görün.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <PackageSearch className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-500" />
              <input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="İzləmə kodu (məs. KZ-2026-0042)"
                className="w-full rounded-full border border-line bg-surface py-3.5 pl-12 pr-4 text-ink-900 outline-none transition-all focus:border-brand-500/70 focus:ring-2 focus:ring-brand-500/15"
              />
            </div>
            <button
              type="submit"
              className="press rounded-full bg-brand-500 px-7 py-3.5 text-sm font-semibold text-oncrimson shadow-lg shadow-brand-500/20 transition-all hover:bg-brand-600"
            >
              İzlə
            </button>
          </form>
        </Reveal>

        {shown && (
          <div className="mt-10 rounded-3xl border border-line bg-surface p-6 shadow-xl shadow-ink-900/5 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
              <p className="text-sm text-ink-500">
                Kod: <span className="font-semibold text-ink-900">{code}</span>
              </p>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-600">
                <Truck className="h-3.5 w-3.5" /> Tranzitdə
              </span>
            </div>
            <ol className="mt-6 space-y-5">
              {demoTimeline.map(({ Icon, label, at, done }, i) => (
                <li key={i} className="flex items-center gap-4">
                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${
                      done ? "bg-brand-500 text-oncrimson" : "border border-line bg-cream-50 text-ink-500"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="flex-1">
                    <div className={`text-sm font-semibold ${done ? "text-ink-900" : "text-ink-500"}`}>{label}</div>
                    <div className="text-xs text-ink-500">{at}</div>
                  </div>
                  {done && <Check className="h-4 w-4 text-brand-500" />}
                </li>
              ))}
            </ol>

            <div className="mt-6 grid gap-3 border-t border-line pt-5 text-sm sm:grid-cols-2">
              <div className="flex items-center gap-2 text-ink-700">
                <Clock className="h-4 w-4 text-brand-500" /> Təxmini çatdırılma: 18–20 gün
              </div>
              <div className="flex items-center gap-2 text-ink-700">
                <MapPin className="h-4 w-4 text-brand-500" /> Təyinat: {contact.address}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
