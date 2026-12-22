"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";

import SectionHeading from "@/components/SectionHeading";
import { usePrefs } from "@/components/Preferences";

const colors = ["#6D4DF0", "#2F6BFF", "#FF7A3D", "#14B8A6", "#EC4899", "#3B4FD8"];

export default function CaseStudies() {
  const { t } = usePrefs();
  const [showAll, setShowAll] = useState(false);
  // On mémorise l'index du domaine (et non son texte) pour rester valable en FR/EN.
  const [filter, setFilter] = useState<number | null>(null);

  const domains = Array.from(new Set(t.projects.items.map((p) => p.domain)));
  const colorOf = (domain: string) => colors[domains.indexOf(domain) % colors.length];

  const filtered =
    filter === null
      ? t.projects.items
      : t.projects.items.filter((p) => p.domain === domains[filter]);

  const visible = showAll || filter !== null ? filtered : filtered.slice(0, 6);
  const canToggle = filter === null && filtered.length > 6;

  return (
    <section id="realisations" className="section-padding bg-page">
      <div className="section-container">
        <div className="grid gap-6 border-b border-line pb-8 md:grid-cols-[1fr_0.8fr] md:items-end md:gap-12">
          <div><span className="section-eyebrow">{t.projects.eyebrow}</span><h2 className="mt-4 max-w-3xl font-heading text-3xl font-bold leading-[1.08] tracking-tight text-ink sm:text-4xl lg:text-5xl">{t.projects.title}</h2></div>
          <p className="max-w-xl text-base leading-7 text-muted-ink md:pb-1 md:text-lg">{t.projects.subtitle}</p>
        </div>

        {/* Filtres */}
        <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="Filtrer">
          {[t.projects.all, ...domains].map((label, i) => {
            const idx = i === 0 ? null : i - 1;
            const isActive = filter === idx;

            return (
              <button
                key={label}
                type="button"
                aria-pressed={isActive}
                onClick={() => setFilter(idx)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                  isActive
                    ? "border-transparent bg-[var(--brand)] text-white"
                    : "border-line bg-surface text-muted-ink hover:text-ink"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <motion.div layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => {
              const color = colorOf(project.domain);

              return (
                <motion.article
                  layout
                  key={project.title}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25 }}
                  className="group card card-hover flex flex-col overflow-hidden"
                >
                  <div
                    className="h-1.5"
                    style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
                  />
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-3"><span className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted-ink">{t.projects.modalIndex}</span><span
                      className="w-fit rounded-full px-3 py-1 text-[10px] font-bold"
                      style={{ color, background: `color-mix(in srgb, ${color} 12%, transparent)` }}
                    >
                      {project.domain}
                    </span></div>
                    <h3 className="mt-5 font-heading text-lg font-bold leading-6 text-ink transition-colors group-hover:text-brand">{project.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-7 text-muted-ink">{project.desc}</p>

                    <ul className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
                      {project.stack.map((s) => (
                        <li
                          key={s}
                          className="rounded-md bg-[var(--bg-soft)] px-2.5 py-1 font-mono text-[11px] text-muted-ink"
                        >
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {canToggle && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="btn border border-line bg-surface text-ink hover:border-[var(--brand)]"
            >
              {showAll ? t.projects.seeLess : t.projects.seeMore}
              {showAll ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
