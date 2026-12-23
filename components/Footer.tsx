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
    { label: t.nav.services, href: "/#services" },
    { label: t.nav.work, href: "/#realisations" },
    { label: t.nav.about, href: "/#a-propos" },
    { label: t.nav.contact, href: "/#contact" },
  ];

  return (
    <footer className="border-t border-line bg-surface">
      <div>
        <div className="section-container grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_0.9fr] lg:gap-16">
          <div className="max-w-md">
            <Logo />
            <p className="mt-5 text-sm leading-7 text-muted-ink">{t.footer.desc}</p>
            <a href="/#services" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand">{t.nav.services}</a>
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
              <li><a href={tel} className="inline-flex items-center gap-2 hover:text-[var(--brand)]"><Phone size={15} className="shrink-0 text-brand"/>{PHONE_DISPLAY}</a></li>
              <li><a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 break-all hover:text-[var(--brand)]"><Mail size={15} className="shrink-0 text-brand"/>{EMAIL}</a></li>
              <li><a href="mailto:contact@zalatech.net" className="inline-flex items-center gap-2 break-all hover:text-[var(--brand)]"><Mail size={15} className="shrink-0 text-brand"/>contact@zalatech.net</a></li>
            </ul>
          </div>
        </div>

        <div className="section-container flex flex-col gap-2 border-t border-line py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-ink">© {year} Zala Tech. {t.footer.rights}</p>
          <p className="text-xs text-muted-ink">{t.footer.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
