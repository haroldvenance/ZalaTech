"use client";

import { motion } from "framer-motion";
import { Headset, Rocket, ShieldCheck, Users } from "lucide-react";

import { usePrefs } from "@/components/Preferences";

const icons = [Rocket, ShieldCheck, Users, Headset];
const colors = ["#2D5A9E", "#6D4DF0", "#FF7A3D", "#2F6BFF"];

export default function Features() {
  const { t } = usePrefs();

  return (
    <section aria-label="Atouts" className="relative z-20 -mt-10 pb-6 sm:-mt-14">
      <div className="section-container">
        <motion.ul
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="card grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 [box-shadow:var(--shadow-md)]"
        >
          {t.features.items.map((feature, index) => {
            const Icon = icons[index];

            return (
              <li
                key={feature.title}
                className="flex flex-col items-center px-6 py-8 text-center lg:border-l lg:border-line lg:first:border-l-0"
              >
                <span
                  className="flex h-14 w-14 items-center justify-center rounded-full text-white shadow-lg"
                  style={{
                    background: colors[index],
                    boxShadow: `0 12px 24px -10px ${colors[index]}`,
                  }}
                >
                  <Icon size={24} strokeWidth={1.9} />
                </span>

                <h3 className="mt-4 text-[15px] font-bold text-ink">{feature.title}</h3>
                <p className="mt-1.5 max-w-[15rem] text-sm leading-6 text-muted-ink">
                  {feature.description}
                </p>
              </li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
