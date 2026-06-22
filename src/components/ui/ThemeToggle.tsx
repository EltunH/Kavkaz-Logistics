import { Sun, Moon } from "lucide-react";
import { type Theme } from "../../hooks/useTheme";

export function ThemeToggle({
  theme,
  toggle,
  className = "",
}: {
  theme: Theme;
  toggle: () => void;
  className?: string;
}) {
  return (
    <button
      onClick={toggle}
      aria-label={theme === "light" ? "Qaranlıq rejim" : "İşıqlı rejim"}
      aria-pressed={theme === "dark"}
      className={`press grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-ink-900 transition-colors hover:border-brand-500/60 ${className}`}
    >
      <span className="relative h-5 w-5">
        <Moon
          className={`absolute inset-0 h-5 w-5 text-brand-500 transition-all duration-300 ${
            theme === "light" ? "rotate-0 scale-100 opacity-100" : "rotate-90 scale-0 opacity-0"
          }`}
        />
        <Sun
          className={`absolute inset-0 h-5 w-5 text-brand-400 transition-all duration-300 ${
            theme === "dark" ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
          }`}
        />
      </span>
    </button>
  );
}
