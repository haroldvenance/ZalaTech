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
        <SectionHeading eyebrow={t.projects.eyebrow} title={t.projects.title} />

        {/* Filtres */}
        <div className="mt-10 flex flex-wrap justify-center gap-2" role="group" aria-label="Filtrer">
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
                  className="card card-hover flex flex-col overflow-hidden"
                >
                  <div
                    className="h-1.5"
                    style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <span
                      className="w-fit rounded-full px-3 py-1 text-[11px] font-bold"
                      style={{ color, background: `color-mix(in srgb, ${color} 12%, transparent)` }}
                    >
                      {project.domain}
                    </span>
                    <h3 className="mt-4 font-heading text-lg font-bold text-ink">{project.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-7 text-muted-ink">{project.desc}</p>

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
