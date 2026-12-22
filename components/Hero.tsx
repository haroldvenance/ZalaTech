"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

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
      className="relative overflow-hidden bg-page pb-20 pt-32 sm:pt-36 lg:pb-32"
    >
      {/* Ambiance : halos doux + trame de points (comme sur la maquette) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-48 top-0 hidden h-[560px] w-[560px] rounded-full bg-[var(--brand)]/[0.07] blur-[130px] md:block" />
        <div className="absolute -right-40 top-8 hidden h-[600px] w-[600px] rounded-full bg-[var(--brand-2)]/[0.08] blur-[140px] md:block" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[var(--line)] to-transparent" />
      </div>

      <div className="section-container relative z-10 grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        {/* Texte */}
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-surface/80 px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--brand)] shadow-sm"
          >
            {t.hero.eyebrow}
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-6 max-w-[13ch] font-heading text-[2.65rem] font-extrabold leading-[1.02] tracking-[-0.045em] text-ink sm:text-6xl xl:text-[4.25rem]"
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
            className="mt-6 max-w-xl text-base leading-7 text-muted-ink sm:text-lg sm:leading-8"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <a href="#services" className="btn btn-brand min-h-12 px-6">
              {t.services.eyebrow}
              <ArrowRight size={17} />
            </a>

            <a
              href="#realisations"
              className="btn btn-ghost min-h-12 border border-line bg-surface hover:border-brand/30"
            >
              {t.hero.ctaPrimary}
              <ArrowRight size={17} />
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
          className="relative mx-auto w-full max-w-[600px] lg:translate-x-3"
        >
          <HeroIllustration />

          <div className="float-c absolute right-0 top-1 flex h-24 w-24 items-center justify-center rounded-3xl border border-line bg-surface/95 p-3 text-center shadow-[var(--shadow-md)] sm:right-1 sm:h-28 sm:w-28">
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
