"use client";

import SectionHeading from "@/components/SectionHeading";
import { usePrefs } from "@/components/Preferences";
import Image from "next/image";

const technologies = [
  { name: "Python", logo: "python/python-original.svg", group: "Data & IA" },
  { name: "PyTorch", logo: "pytorch/pytorch-original.svg", group: "Data & IA" },
  { name: "LangChain", logo: "https://cdn.simpleicons.org/langchain/1C3C3C", group: "Data & IA" },
  { name: "Apache Kafka", logo: "apachekafka/apachekafka-original.svg", group: "Data & IA" },
  { name: "Apache Airflow", logo: "apacheairflow/apacheairflow-original.svg", group: "Data & IA" },
  { name: "TypeScript", logo: "typescript/typescript-original.svg", group: "Développement" },
  { name: "React", logo: "react/react-original.svg", group: "Développement" },
  { name: "Next.js", logo: "nextjs/nextjs-original.svg", group: "Développement", dark: true },
  { name: "Node.js", logo: "nodejs/nodejs-original.svg", group: "Développement" },
  { name: "FastAPI", logo: "fastapi/fastapi-original.svg", group: "Développement" },
  { name: "Rust", logo: "rust/rust-original.svg", group: "Développement" },
  { name: "PostgreSQL", logo: "postgresql/postgresql-original.svg", group: "Données" },
  { name: "Redis", logo: "redis/redis-original.svg", group: "Données" },
  { name: "Docker", logo: "docker/docker-original.svg", group: "Cloud & systèmes" },
  { name: "AWS", logo: "/aws.svg", group: "Cloud & systèmes" },
  { name: "Solidity", logo: "solidity/solidity-original.svg", group: "Blockchain" },
];

export default function TechStack() {
  const { t } = usePrefs();
  return <section aria-label={t.techStack.title} className="section-padding bg-soft">
    <div className="section-container">
      <div className="grid gap-6 border-b border-line pb-8 md:grid-cols-[0.95fr_1.05fr] md:items-end md:gap-12">
        <div>
          <span className="section-eyebrow">{t.techStack.eyebrow}</span>
          <h2 className="mt-4 max-w-2xl font-heading text-3xl font-bold leading-[1.08] tracking-tight text-ink sm:text-4xl lg:text-5xl">{t.techStack.title}</h2>
        </div>
        <p className="max-w-2xl text-base leading-7 text-muted-ink md:pb-1 md:text-lg">{t.techStack.subtitle}</p>
      </div>
      <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8">
        {technologies.map((tech, index) => <article key={tech.name} className="group flex min-h-32 flex-col items-center justify-center rounded-2xl border border-line bg-surface px-3 py-5 text-center shadow-[var(--shadow-sm)] transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[var(--shadow-md)]">
          <span className={`flex h-12 w-12 items-center justify-center rounded-xl p-2.5 transition-transform duration-300 group-hover:scale-110 ${tech.dark ? "bg-[var(--navy)]" : "bg-soft"}`}>
            <Image src={tech.logo.startsWith("/") || tech.logo.startsWith("https://") ? tech.logo : `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${tech.logo}`} alt="" width={48} height={48} unoptimized className="h-full w-full object-contain" />
          </span>
          <h3 className="mt-3 text-sm font-bold text-ink">{tech.name}</h3>
          <p className="mt-1 text-[11px] text-muted-ink">{tech.group}</p>
        </article>)}
      </div>
      <div className="mx-auto mt-8 flex max-w-4xl items-start gap-4 rounded-2xl border border-line bg-surface px-5 py-4 shadow-[var(--shadow-sm)] sm:items-center sm:px-6">
        <span aria-hidden="true" className="mt-1 h-9 w-1 shrink-0 rounded-full bg-gradient-to-b from-[var(--brand)] via-[var(--brand-2)] to-[var(--brand-3)] sm:mt-0" />
        <p className="text-sm leading-6 text-muted-ink sm:text-base">Chez ZALATECH, la technologie sert un objectif précis : livrer des solutions solides, sécurisées et prêtes à évoluer avec vos activités. Nous choisissons chaque composant pour la place qu’il occupe dans votre projet, pas pour suivre une tendance.</p>
      </div>
    </div>
  </section>;
}
