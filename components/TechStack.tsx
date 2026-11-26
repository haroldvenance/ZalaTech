"use client";

import SectionHeading from "@/components/SectionHeading";
import { usePrefs } from "@/components/Preferences";

const techs = [
  "Python", "Rust", "FastAPI", "TypeScript", "Next.js", "React", "Node.js",
  "PostgreSQL", "Redis", "Docker", "AWS", "Kafka", "LangChain", "PyTorch",
  "Solidity", "Hardhat", "Ethers.js", "Airflow",
];

const dots = ["#6D4DF0", "#2F6BFF", "#FF7A3D", "#14B8A6", "#EC4899"];

export default function TechStack() {
  const { t } = usePrefs();
  const loop = [...techs, ...techs];

  return (
    <section aria-label={t.techStack.title} className="section-padding overflow-hidden bg-page">
      <div className="section-container">
        <SectionHeading
          eyebrow={t.techStack.eyebrow}
          title={t.techStack.title}
          subtitle={t.techStack.subtitle}
        />
      </div>

      <div className="marquee relative mt-12 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
        <ul className="marquee-track flex gap-4">
          {loop.map((tech, index) => (
            <li
              key={`${tech}-${index}`}
              aria-hidden={index >= techs.length}
              className="card flex items-center gap-2.5 whitespace-nowrap px-5 py-3 text-sm font-semibold text-ink"
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ background: dots[index % dots.length] }}
              />
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
