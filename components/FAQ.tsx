"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";
import { usePrefs } from "@/components/Preferences";

export default function FAQ() {
  const { t } = usePrefs();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section-padding bg-page">
      <div className="section-container">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <span className="section-eyebrow">{t.faq.eyebrow}</span>
            <h2 className="mt-4 max-w-xl font-heading text-3xl font-bold leading-[1.08] tracking-tight text-ink sm:text-4xl lg:text-5xl">{t.faq.title}</h2>
            <p className="mt-5 max-w-md text-base leading-7 text-muted-ink">{t.faq.subtitle}</p>
            <a href="#contact" className="btn btn-brand mt-7">{t.faq.cta}<ArrowRight size={16}/></a>
          </aside>
        <div className="space-y-3">
          {t.faq.items.map((item, index) => {
            const isOpen = open === index;

            return (
              <div key={item.q} className={`card overflow-hidden transition-colors ${isOpen ? "border-brand/25" : ""}`}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${index}`}
                    onClick={() => setOpen(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-7"
                  >
                    <span className="flex items-start gap-4 text-[15px] font-semibold leading-6 text-ink"><span className="mt-0.5 text-xs font-bold tabular-nums text-brand">{String(index + 1).padStart(2,"0")}</span>{item.q}</span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--bg-soft)] text-[var(--brand)] transition-transform duration-300 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      <Plus size={16} />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl px-5 pb-6 pl-12 text-sm leading-7 text-muted-ink sm:px-7 sm:pb-7 sm:pl-[3.75rem]">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div></div>
      </div>
    </section>
  );
}
