"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";

import Logo from "@/components/Logo";
import Controls from "@/components/Controls";
import { usePrefs } from "@/components/Preferences";

export default function Navbar() {
  const { t } = usePrefs();

  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // Hors de l’accueil, les ancres doivent d’abord ramener à l’accueil.
  const base = usePathname() === "/" ? "" : "/";

  const links = [
    { label: t.nav.services, href: `${base}#services` },
    { label: t.nav.work, href: `${base}#realisations` },
    { label: t.nav.about, href: `${base}#a-propos` },
    { label: t.nav.contact, href: `${base}#contact` },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        aria-label="Navigation principale"
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl border px-4 py-2.5 sm:px-6 sm:py-3 transition-all duration-300 ${
          scrolled
            ? "border-line bg-surface shadow-[0_10px_35px_-22px_rgba(11,16,51,.45)]"
            : "border-line bg-surface shadow-sm"
        }`}
      >
        <a
          href={`${base}#accueil`}
          aria-label="Zala Tech - Accueil"
          onClick={closeMenu}
          className="relative z-10"
        >
          <Logo />
        </a>

        <ul className="hidden items-center gap-1 rounded-full border border-line/70 bg-page/70 p-1 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-full px-3.5 py-2 text-[13px] font-semibold text-ink/70 transition-colors hover:bg-surface hover:text-[var(--brand)]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-4 lg:flex">
          <Controls />

          <a
            href={`${base}#contact`}
            className="btn btn-brand !rounded-xl !py-2.5 pl-5 pr-3 shadow-md"
          >
            {t.nav.cta}
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[var(--brand)]">
              <ArrowRight size={14} />
            </span>
          </a>
        </div>

        <button
          type="button"
          aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen((open) => !open)}
          className="relative z-10 flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-ink lg:hidden"
        >
          {isOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Fermer le menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
              className="fixed inset-0 -z-10 bg-black/40 backdrop-blur-[2px] lg:hidden"
            />

            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="absolute left-3 right-3 top-[4.5rem] max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-2xl border border-line bg-surface p-5 shadow-2xl sm:left-5 sm:right-5 lg:hidden"
            >
              <p className="mb-3 px-1 text-[10px] font-bold uppercase tracking-[0.16em] text-muted-ink">{t.footer.navTitle}</p>
              <ul className="divide-y divide-line">
                {links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={closeMenu}
                      className="flex min-h-12 items-center justify-between text-sm font-semibold text-ink transition-colors hover:text-[var(--brand)]"
                    >
                      {link.label}
                      <ArrowRight size={15} className="text-muted-ink" />
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-soft p-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-ink">Langue · thème</span>
                <Controls />
              </div>

              <a
                href={`${base}#contact`}
                onClick={closeMenu}
                className="btn btn-brand mt-5 w-full"
              >
                {t.nav.cta}
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
