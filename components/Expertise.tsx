"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BrainCircuit,
  CheckCircle2,
  Code2,
  Database,
  Network,
  ShieldCheck,
  Zap,
} from "lucide-react";

import SectionHeading from "@/components/SectionHeading";
import { usePrefs } from "@/components/Preferences";

const icons = [Code2, BrainCircuit, ShieldCheck, Network, Database];
const colors = ["#2F6BFF", "#6D4DF0", "#FF7A3D", "#3B4FD8", "#14B8A6"];

export default function Expertise() {
  const { t } = usePrefs();
  const [active, setActive] = useState(0);

  const items = t.expertise.items;
  const current = items[active];
  const color = colors[active % colors.length];

  return (
    <section id="expertise" className="section-padding bg-soft">
      <div className="section-container">
        <SectionHeading
          eyebrow={t.expertise.eyebrow}
          title={t.expertise.title}
          subtitle={t.expertise.subtitle}
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Onglets */}
          <div
            role="tablist"
            aria-orientation="vertical"
            className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible"
          >
            {items.map((domain, index) => {
              const Icon = icons[index % icons.length];
              const isActive = index === active;
              const c = colors[index % colors.length];

              return (
                <button
                  key={domain.title}
                  type="button"
                  role="tab"
                  id={`exp-tab-${index}`}
                  aria-selected={isActive}
                  aria-controls="exp-panel"
                  onClick={() => setActive(index)}
                  className={`flex min-w-[15rem] items-center gap-4 rounded-2xl border p-4 text-left transition-all lg:min-w-0 ${
                    isActive
                      ? "border-transparent bg-surface shadow-[var(--shadow-md)]"
                      : "border-line bg-transparent hover:bg-surface/60"
                  }`}
                  style={isActive ? { boxShadow: `inset 3px 0 0 ${c}, var(--shadow-md)` } : undefined}
                >
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white"
                    style={{ background: c }}
                  >
                    <Icon size={20} />
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-ink">{domain.title}</span>
                    <span className="mt-0.5 block text-xs text-muted-ink">{domain.subtitle}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Panneau */}
          <div
            id="exp-panel"
            role="tabpanel"
            aria-labelledby={`exp-tab-${active}`}
            className="card min-h-[22rem] p-7 sm:p-9"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.25 }}
              >
                <span
                  className="inline-block rounded-full px-3 py-1 text-xs font-semibold"
                  style={{ color, background: `color-mix(in srgb, ${color} 12%, transparent)` }}
                >
                  {current.subtitle}
                </span>

                <h3 className="mt-4 font-heading text-2xl font-bold text-ink sm:text-3xl">
                  {current.tagline}
                </h3>

                <ul className="mt-6 space-y-3">
                  {current.features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-sm leading-7 text-muted-ink">
                      <CheckCircle2 size={18} className="mt-1 shrink-0" style={{ color }} />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div
                  className="mt-7 flex gap-3 rounded-2xl p-4"
                  style={{ background: `color-mix(in srgb, ${color} 10%, var(--surface))` }}
                >
                  <Zap size={18} className="mt-0.5 shrink-0" style={{ color }} />
                  <p className="text-sm font-medium leading-6 text-ink">{current.impact}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
