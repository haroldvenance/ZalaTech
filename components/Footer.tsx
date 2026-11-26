"use client";

import { Mail, Phone } from "lucide-react";

import Logo from "@/components/Logo";
import { usePrefs } from "@/components/Preferences";
import { EMAIL, PHONE_DISPLAY } from "@/lib/constants";

export default function Footer() {
  const { t } = usePrefs();
  const year = new Date().getFullYear();
  const tel = `tel:${PHONE_DISPLAY.replace(/[^\d+]/g, "")}`;

  const links = [
    { label: t.nav.services, href: "#services" },
    { label: t.nav.expertise, href: "#expertise" },
    { label: t.nav.work, href: "#realisations" },
    { label: t.nav.about, href: "#a-propos" },
    { label: t.nav.contact, href: "#contact" },
  ];

  return (
    <footer className="border-t border-line bg-surface">
      {/* Barre de contact (comme sur la maquette) */}
      <div className="section-container flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:gap-10">
        <a href={`mailto:${EMAIL}`} className="flex items-center gap-3 text-ink hover:text-[var(--brand)]">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--navy)] text-white">
            <Mail size={20} />
          </span>
          <span className="break-all text-lg font-bold sm:text-xl">{EMAIL}</span>
        </a>

        <a href={tel} className="flex items-center gap-3 text-ink hover:text-[var(--brand)]">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--navy)] text-white">
            <Phone size={20} />
          </span>
          <span className="text-lg font-bold sm:text-xl">{PHONE_DISPLAY}</span>
        </a>
      </div>

      <div className="border-t border-line">
        <div className="section-container grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-7 text-muted-ink">{t.footer.desc}</p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-ink">{t.footer.navTitle}</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-ink">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-[var(--brand)]">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-ink">{t.footer.contactTitle}</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-ink">
              <li><a href={tel} className="hover:text-[var(--brand)]">{PHONE_DISPLAY}</a></li>
              <li><a href={`mailto:${EMAIL}`} className="break-all hover:text-[var(--brand)]">{EMAIL}</a></li>
            </ul>
          </div>
        </div>

        <div className="section-container flex flex-col gap-2 border-t border-line py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-ink">© {year} Zala Tech. {t.footer.rights}</p>
          <p className="text-xs text-muted-ink">{t.footer.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
