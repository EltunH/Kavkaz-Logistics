import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Logo } from "./ui/Logo";
import { ThemeToggle } from "./ui/ThemeToggle";
import { useTheme } from "../hooks/useTheme";
import { navLinks, langs, type Lang } from "../data/site";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<Lang>("AZ");
  const [theme, toggleTheme] = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "border-b border-line bg-cream-50/85 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Logo />

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => {
            const cls =
              "group relative rounded-lg px-4 py-2 text-sm font-medium text-ink-700 transition-colors hover:text-ink-900";
            const underline = (
              <span className="absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 bg-brand-500 transition-transform duration-300 group-hover:scale-x-100" />
            );
            return (
              <li key={l.label}>
                {l.href.startsWith("/track") ? (
                  <Link to={l.href} className={cls}>
                    {l.label}
                    {underline}
                  </Link>
                ) : (
                  <a href={l.href} className={cls}>
                    {l.label}
                    {underline}
                  </a>
                )}
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <div className="flex items-center gap-0.5 rounded-full border border-line bg-surface p-1">
            {langs.map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-all ${
                  lang === l ? "bg-ink-900 text-cream-50" : "text-ink-500 hover:text-ink-900"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
          <ThemeToggle theme={theme} toggle={toggleTheme} />
          <Link
            to="/track"
            className="press inline-flex items-center gap-1.5 rounded-full bg-brand-500 px-5 py-2.5 text-sm font-semibold text-oncrimson shadow-sm transition-all hover:bg-brand-600"
          >
            Yükümü izlə
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle theme={theme} toggle={toggleTheme} />
          <button
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-lg border border-line bg-surface text-ink-900"
            aria-label={open ? "Bağla" : "Menyu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden border-t border-line bg-cream-50/95 backdrop-blur-xl lg:hidden"
      >
        <ul className="flex flex-col gap-1 px-5 py-4">
          {navLinks.map((l) => {
            const cls =
              "block rounded-lg px-4 py-3 text-base font-medium text-ink-700 transition-colors hover:bg-cream-100 hover:text-ink-900";
            return (
              <li key={l.label}>
                {l.href.startsWith("/track") ? (
                  <Link to={l.href} onClick={() => setOpen(false)} className={cls}>
                    {l.label}
                  </Link>
                ) : (
                  <a href={l.href} onClick={() => setOpen(false)} className={cls}>
                    {l.label}
                  </a>
                )}
              </li>
            );
          })}
          <li className="mt-2 flex items-center gap-1 px-2">
            {langs.map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`rounded-full px-3 py-1.5 text-sm font-semibold transition-all ${
                  lang === l ? "bg-ink-900 text-cream-50" : "border border-line text-ink-500"
                }`}
              >
                {l}
              </button>
            ))}
          </li>
        </ul>
      </motion.div>
    </header>
  );
}
