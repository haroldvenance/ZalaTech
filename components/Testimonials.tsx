"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

import SectionHeading from "@/components/SectionHeading";
import { usePrefs } from "@/components/Preferences";

export default function Testimonials() {
  const { t } = usePrefs();
  const items = t.testimonials.items;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => setIndex((i) => (i + 1) % items.length), [items.length]);
  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 7000);
    return () => clearInterval(timer);
  }, [next, paused]);

  const current = items[index];

  return (
    <section className="section-padding bg-page">
      <div className="section-container">
        <SectionHeading eyebrow={t.testimonials.eyebrow} title={t.testimonials.title} />

        <div
          className="relative mx-auto mt-12 max-w-3xl"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="card relative overflow-hidden p-8 text-center sm:p-12">
            <Quote
              aria-hidden="true"
              size={90}
              className="absolute -left-2 -top-2 text-[var(--brand)] opacity-10"
            />

            <div aria-live="polite" className="relative min-h-[11rem]">
              <AnimatePresence mode="wait">
                <motion.figure
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <blockquote className="text-lg leading-8 text-ink sm:text-xl">
                    “{current.quote}”
                  </blockquote>
                  <figcaption className="mt-6">
                    <span className="block text-sm font-bold text-ink">{current.author}</span>
                    <span className="text-sm text-muted-ink">{current.business}</span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              aria-label="Précédent"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink hover:border-[var(--brand)]"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex gap-2">
              {items.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Témoignage ${i + 1}`}
                  aria-current={i === index}
                  onClick={() => setIndex(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === index ? "w-6 bg-[var(--brand)]" : "w-2 bg-[var(--line)]"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Suivant"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink hover:border-[var(--brand)]"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
