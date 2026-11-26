"use client";

import { motion } from "framer-motion";
import { Code2, Cpu, Shield, Users, Zap } from "lucide-react";

import SectionHeading from "@/components/SectionHeading";
import { usePrefs } from "@/components/Preferences";

const icons = [Code2, Shield, Cpu, Zap, Users];
const colors = ["#2F6BFF", "#6D4DF0", "#14B8A6", "#FF7A3D", "#EC4899"];

export default function WhyUs() {
  const { t } = usePrefs();

  return (
    <section id="a-propos" className="section-padding bg-soft">
      <div className="section-container">
        <SectionHeading eyebrow={t.whyUs.eyebrow} title={t.whyUs.title} />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {t.whyUs.items.map((reason, index) => {
            const Icon = icons[index % icons.length];
            const color = colors[index % colors.length];
            // 3 cartes en haut, 2 plus larges en bas
            const span = index < 3 ? "lg:col-span-2" : "lg:col-span-3";

            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`card card-hover flex gap-5 p-6 ${span}`}
              >
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white"
                  style={{ background: color }}
                >
                  <Icon size={22} />
                </span>
                <div>
                  <h3 className="font-heading text-base font-bold text-ink">{reason.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted-ink">{reason.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
