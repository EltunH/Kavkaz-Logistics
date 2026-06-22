export function Logo({ className = "", imgClassName = "h-11" }: { className?: string; imgClassName?: string }) {
  return (
    <a href="/#top" className={`group inline-flex items-center ${className}`} aria-label="KAVKAZ Logistics">
      <img
        src="/logo.png"
        alt="KAVKAZ Logistics — China–Azerbaijan"
        className={`brand-logo w-auto transition-transform group-hover:scale-[1.03] ${imgClassName}`}
      />
    </a>
  );
}
