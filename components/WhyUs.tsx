"use client";

import { motion } from "framer-motion";
import { Code2, Cpu, Shield, Users, Zap } from "lucide-react";

import { usePrefs } from "@/components/Preferences";

const icons = [Code2, Shield, Cpu, Zap, Users];
const colors = ["#2F6BFF", "#6D4DF0", "#14B8A6", "#FF7A3D", "#EC4899"];

export default function WhyUs() {
  const { t } = usePrefs();

  return (
    <section id="a-propos" className="section-padding bg-soft">
      <div className="section-container">
        <div className="grid gap-6 border-b border-line pb-8 md:grid-cols-[1fr_0.8fr] md:items-end md:gap-12">
          <div><span className="section-eyebrow">{t.whyUs.eyebrow}</span><h2 className="mt-4 max-w-2xl font-heading text-3xl font-bold leading-[1.08] tracking-tight text-ink sm:text-4xl lg:text-5xl">{t.whyUs.title}</h2></div>
          <p className="max-w-xl text-base leading-7 text-muted-ink md:pb-1 md:text-lg">{t.whyUs.subtitle}</p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {t.whyUs.items.map((reason, index) => {
            const Icon = icons[index % icons.length];
            const color = colors[index % colors.length];
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="card card-hover group relative flex min-h-56 flex-col overflow-hidden p-6"
              >
                <span aria-hidden="true" className="absolute right-5 top-3 font-heading text-4xl font-black tracking-tighter text-ink/[0.07]">0{index + 1}</span>
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white shadow-md transition-transform group-hover:-translate-y-0.5"
                  style={{ background: color }}
                >
                  <Icon size={22} />
                </span>
                <div className="mt-6"><h3 className="font-heading text-base font-bold text-ink">{reason.title}</h3><p className="mt-2 text-sm leading-6 text-muted-ink">{reason.description}</p></div>
                <span aria-hidden="true" className="mt-auto block h-1 w-10 rounded-full pt-1" style={{background:color}}/>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
