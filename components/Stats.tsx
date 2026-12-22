"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

import { usePrefs } from "@/components/Preferences";

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setN(value);
      return;
    }

    const duration = 1200;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const { t } = usePrefs();

  return (
    <section aria-label="Chiffres clés" className="bg-page py-6">
      <div className="section-container">
        <dl className="relative grid grid-cols-2 gap-y-8 overflow-hidden rounded-3xl bg-[var(--navy)] px-6 py-10 text-white sm:px-10 lg:grid-cols-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#5B3FE4]/40 blur-[90px]"
          />
          {t.stats.items.map((stat) => (
            <div key={stat.label} className="relative flex flex-col text-center">
              <dt className="order-2 mt-1 text-sm text-white/65">{stat.label}</dt>
              <dd className="order-1 font-heading text-4xl font-extrabold sm:text-5xl">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
