"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  BrainCircuit,
  Code2,
  Database,
  Network,
  ShieldCheck,
  Terminal,
} from "lucide-react";

import SectionHeading from "@/components/SectionHeading";
import { usePrefs } from "@/components/Preferences";

const icons = [Code2, BrainCircuit, ShieldCheck, Network, Database, Terminal];
const colors = ["#2F6BFF", "#6D4DF0", "#FF7A3D", "#3B4FD8", "#14B8A6", "#EC4899"];

export default function Services() {
  const { t } = usePrefs();

  return (
    <section id="services" className="section-padding bg-page">
      <div className="section-container">
        <SectionHeading
          lines
          title={t.services.title}
          subtitle={t.services.subtitle}
        />

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.12 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {t.services.items.map((service, index) => {
            const Icon = icons[index % icons.length];
            const color = colors[index % colors.length];

            return (
              <motion.article
                key={service.title}
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
                }}
                style={{ ["--c" as string]: color }}
                className="tint-card card-hover group flex flex-col p-6"
              >
                {/* Mini illustration */}
                <div className="relative flex h-36 items-center justify-center overflow-hidden rounded-2xl bg-surface/70">
                  <span
                    aria-hidden="true"
                    className="absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-20 blur-xl"
                    style={{ background: color }}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 left-4 h-2 w-16 rounded-full opacity-25"
                    style={{ background: color }}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 left-4 mb-4 h-2 w-10 rounded-full opacity-15"
                    style={{ background: color }}
                  />
                  <span
                    className="relative flex h-16 w-16 items-center justify-center rounded-2xl text-white transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
                    style={{
                      background: `linear-gradient(135deg, ${color}, color-mix(in srgb, ${color} 55%, #0b1033))`,
                      boxShadow: `0 16px 30px -12px ${color}`,
                    }}
                  >
                    <Icon size={30} strokeWidth={1.7} />
                  </span>
                </div>

                <h3 className="mt-5 font-heading text-lg font-bold text-ink">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-7 text-muted-ink">
                  {service.description}
                </p>

                <div className="mt-5 flex items-center justify-between">
                  <span
                    className="rounded-full px-3 py-1 text-xs font-semibold"
                    style={{
                      color,
                      background: `color-mix(in srgb, ${color} 12%, transparent)`,
                    }}
                  >
                    {service.tag}
                  </span>

                  <a
                    href="#contact"
                    aria-label={service.title}
                    className="flex h-9 w-9 items-center justify-center rounded-full text-white transition-transform duration-300 group-hover:translate-x-1"
                    style={{ background: color }}
                  >
                    <ArrowRight size={16} />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
