"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles } from "lucide-react";

import HeroIllustration from "@/components/HeroIllustration";
import { usePrefs } from "@/components/Preferences";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export default function Hero() {
  const { t } = usePrefs();

  return (
    <section
      id="accueil"
      className="relative overflow-hidden bg-page pb-20 pt-28 sm:pt-32 lg:pb-28"
    >
      {/* Ambiance : halos doux + trame de points (comme sur la maquette) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-10 h-[420px] w-[420px] rounded-full bg-[var(--brand)]/10 blur-[110px]" />
        <div className="absolute right-[-12%] top-[8%] h-[520px] w-[520px] rounded-full bg-[var(--brand-2)]/10 blur-[120px]" />
        <div className="absolute right-8 top-28 hidden h-24 w-24 opacity-30 [background-image:radial-gradient(var(--brand)_1.3px,transparent_1.3px)] [background-size:12px_12px] md:block" />
      </div>

      <div className="section-container relative z-10 grid items-center gap-12 lg:grid-cols-[1.02fr_1fr] lg:gap-6">
        {/* Texte */}
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p
            variants={item}
            className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand)]"
          >
            {t.hero.eyebrow}
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-5 font-heading text-[2.6rem] font-extrabold leading-[1.06] tracking-tight text-ink sm:text-6xl xl:text-[4.4rem]"
          >
            <span className="block">{t.hero.titleLead}</span>
            <span className="block text-[var(--brand)]">{t.hero.titleAccentA}</span>
            <span
              className="block bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(95deg, var(--brand-2), var(--brand-3))",
              }}
            >
              {t.hero.titleAccentB}
            </span>
          </motion.h1>

          <motion.svg
            variants={item}
            aria-hidden="true"
            viewBox="0 0 60 12"
            className="mt-4 h-3 w-14 text-[var(--brand)]"
            fill="none"
          >
            <path
              d="M2 6 Q9 -1 16 6 T30 6 T44 6 T58 6"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </motion.svg>

          <motion.p
            variants={item}
            className="mt-6 max-w-lg text-base leading-8 text-muted-ink sm:text-lg"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-5">
            <a href="#realisations" className="btn btn-navy">
              {t.hero.ctaPrimary}
              <ArrowRight size={17} />
            </a>

            <a
              href="#methode"
              className="group inline-flex items-center gap-3 text-sm font-semibold text-ink"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[var(--brand)] text-[var(--brand)] transition-colors group-hover:bg-[var(--brand)] group-hover:text-white">
                <Play size={15} fill="currentColor" />
              </span>
              {t.hero.ctaSecondary}
            </a>
          </motion.div>

          <motion.ul variants={item} className="mt-9 flex flex-wrap gap-2">
            {t.hero.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-muted-ink"
              >
                {tag}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative mx-auto w-full max-w-[560px]"
        >
          <HeroIllustration />

          <div className="float-c absolute right-0 top-0 flex h-28 w-28 items-center justify-center rounded-full border-2 border-[var(--brand)]/50 bg-surface p-4 text-center shadow-[var(--shadow-md)] sm:h-32 sm:w-32">
            <div>
              <Sparkles size={14} className="mx-auto mb-1 text-[var(--brand)]" />
              <p className="text-[11px] font-bold leading-tight text-ink sm:text-xs">
                {t.hero.floatBadge}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
