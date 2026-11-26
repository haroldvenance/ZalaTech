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
        <SectionHeading eyebrow={t.process.eyebrow} title={t.process.title} />

        <div className="relative mt-16">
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
