"use client";

import { motion } from "framer-motion";
import { Compass, Layers3, ShieldCheck, Workflow } from "lucide-react";

import { usePrefs } from "@/components/Preferences";

const icons = [Compass, Layers3, ShieldCheck, Workflow];
const colors = ["#2F6BFF", "#6D4DF0", "#FF7A3D", "#14A89A"];

export default function Features() {
  const { t } = usePrefs();

  return (
    <section aria-label="Atouts" className="relative z-20 -mt-8 pb-12 sm:-mt-10 sm:pb-16">
      <div className="section-container">
        <motion.ul
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {t.features.items.map((feature, index) => {
            const Icon = icons[index];

            return (
              <li
                key={feature.title}
                className="group relative flex min-h-[15rem] flex-col overflow-hidden rounded-2xl border border-line bg-surface p-6 text-left shadow-[var(--shadow-sm)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-md)]"
              >
                <span aria-hidden="true" className="absolute right-5 top-3 select-none font-heading text-6xl font-black tracking-tighter text-ink/[0.035]">0{index + 1}</span>
                <span
                  className="relative flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-lg transition-transform duration-300 group-hover:scale-105"
                  style={{
                    background: colors[index],
                    boxShadow: `0 12px 24px -10px ${colors[index]}`,
                  }}
                >
                  <Icon size={24} strokeWidth={1.9} />
                </span>

                <span className="mt-6 text-[10px] font-bold uppercase tracking-[0.18em] text-muted-ink">ZALATECH · 0{index + 1}</span>
                <h3 className="mt-2 max-w-[15rem] font-heading text-base font-bold leading-6 text-ink">{feature.title}</h3>
                <p className="mt-2 max-w-[18rem] text-sm leading-6 text-muted-ink">
                  {feature.description}
                </p>
                <span aria-hidden="true" className="mt-auto block h-1 w-10 rounded-full pt-1 transition-all duration-300 group-hover:w-16" style={{background: colors[index]}} />
              </li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
