"use client";

import { motion } from "framer-motion";
import { FileCode2, Cpu, LineChart, Search, Send, ShieldCheck } from "lucide-react";

import SectionHeading from "@/components/SectionHeading";
import { usePrefs } from "@/components/Preferences";

const icons = [Search, FileCode2, Cpu, ShieldCheck, Send, LineChart];

export default function Process() {
  const { t } = usePrefs();

  return (
    <section id="methode" className="section-padding bg-soft">
      <div className="section-container">
        <div className="grid gap-6 border-b border-line pb-8 md:grid-cols-[0.95fr_1.05fr] md:items-end md:gap-12">
          <div><span className="section-eyebrow">{t.process.eyebrow}</span><h2 className="mt-4 max-w-2xl font-heading text-3xl font-bold leading-[1.08] tracking-tight text-ink sm:text-4xl lg:text-5xl">{t.process.title}</h2></div>
          <p className="max-w-2xl text-base leading-7 text-muted-ink md:pb-1 md:text-lg">{t.process.subtitle}</p>
        </div>

        <div className="relative mt-12">
          <div
            aria-hidden="true"
            className="absolute left-[8%] right-[8%] top-8 hidden h-0.5 bg-gradient-to-r from-[var(--brand)] via-[var(--brand-2)] to-[var(--brand-3)] opacity-40 lg:block"
          />

          <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-6 lg:gap-4">
            {t.process.items.map((step, index) => {
              const Icon = icons[index];

              return (
                <motion.li
                  key={step.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="relative flex flex-col items-center text-center"
                >
                  <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--brand)] text-white shadow-[0_14px_28px_-10px_var(--brand)]">
                    <Icon size={25} />
                    <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full border border-line bg-surface text-[11px] font-bold text-[var(--brand)]">
                      {index + 1}
                    </span>
                  </span>

                  <h3 className="mt-5 font-heading text-base font-bold text-ink">{step.title}</h3>
                  <p className="mt-2 max-w-[13rem] text-sm leading-6 text-muted-ink">
                    {step.description}
                  </p>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
