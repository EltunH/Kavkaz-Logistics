import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Logo } from "./ui/Logo";
import { navLinks, contact } from "../data/site";

export function Footer() {
  return (
    <footer className="border-t border-line bg-cream-100">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-500">
              Çindən Azərbaycana etibarlı yükdaşıma həlləri — konsolidasiya, gömrük və
              qapıdan-qapıya çatdırılma.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-ink-700">Naviqasiya</h3>
            <ul className="mt-4 space-y-3 text-sm text-ink-500">
              {navLinks.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="transition-colors hover:text-brand-600">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-ink-700">Əlaqə</h3>
            <ul className="mt-4 grid gap-3 text-sm text-ink-700 sm:grid-cols-2">
              <li>
                <a href={contact.phoneHref} className="group flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-surface text-brand-500 ring-1 ring-line">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span className="font-medium transition-colors group-hover:text-brand-600">{contact.phone}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="group flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-surface text-brand-500 ring-1 ring-line">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span className="font-medium transition-colors group-hover:text-brand-600">{contact.email}</span>
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-surface text-brand-500 ring-1 ring-line">
                  <MapPin className="h-4 w-4" />
                </span>
                <span className="font-medium">{contact.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-surface text-brand-500 ring-1 ring-line">
                  <Clock className="h-4 w-4" />
                </span>
                <span className="font-medium">{contact.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-line pt-7 sm:flex-row">
          <p className="text-xs text-ink-500">© {new Date().getFullYear()} KAVKAZ Logistics</p>
          <p className="text-xs text-ink-500">Çin → Azərbaycan koridoru</p>
        </div>
      </div>
    </footer>
  );
}
