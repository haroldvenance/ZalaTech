"use client";

import { Cloud, Cpu, DatabaseZap, Radar, Brain, Wrench } from "lucide-react";

import SectionHeading from "@/components/SectionHeading";
import { usePrefs } from "@/components/Preferences";

const icons = [Brain, Cloud, Radar, Cpu, DatabaseZap, Wrench];
const colors = ["#6D4DF0", "#2F6BFF", "#FF7A3D", "#3B4FD8", "#14B8A6", "#EC4899"];

export default function Vision() {
  const { t } = usePrefs();
  const f = t.futureProducts;

  return (
    <section id="vision" className="section-padding bg-soft">
      <div className="section-container">
        <SectionHeading eyebrow={f.eyebrow} title={f.title} subtitle={f.subtitle} />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {f.items.map((product, index) => {
            const Icon = icons[index % icons.length];
            const color = colors[index % colors.length];

            return (
              <article
                key={product.name}
                style={{ ["--c" as string]: color }}
                className="tint-card card-hover p-6"
              >
                <div className="flex items-start justify-between">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-xl text-white"
                    style={{ background: color }}
                  >
                    <Icon size={21} />
                  </span>
                  <span className="rounded-full border border-line bg-surface px-2.5 py-1 text-[11px] font-semibold text-muted-ink">
                    {f.badge}
                  </span>
                </div>
                <h3 className="mt-5 font-heading text-lg font-bold text-ink">{product.name}</h3>
                <p className="mt-2 text-sm leading-7 text-muted-ink">{product.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
