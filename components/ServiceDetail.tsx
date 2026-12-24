"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { usePrefs } from "@/components/Preferences";
import { WHATSAPP_LINK } from "@/lib/constants";

type Pole = {
  slug: string; title: string; image: string; intro: string; problems: string;
  offers: string[]; use: string; benefit: string;
};

const english: Record<string, Omit<Pole, "slug" | "image">> = {
  "donnees-intelligence-decisionnelle": {
    title: "Data & Decision Intelligence",
    intro: "We design systems that help organizations collect, centralize, organize, store, and use their data, turning it into actionable information for better decisions.",
    problems: "Scattered or unreliable data, manual reporting, and limited visibility into sales, costs, and performance.",
    offers: ["Data engineering, collection, and centralization", "Database design and management", "Data cleaning, integration, and pipeline automation", "Data warehouses, Business Intelligence, and dashboards", "Automated reporting and forecasting where the data allows"],
    use: "A sales dashboard consolidating data from multiple business locations.",
    benefit: "Reliable, accessible, actionable data to support better decisions."
  },
  "intelligence-artificielle": {
    title: "Artificial Intelligence",
    intro: "We design intelligent systems that analyze information, recognize patterns, make predictions, and automate selected operations.",
    problems: "Slow information processing, repetitive tasks, difficulty anticipating risks, and challenges finding knowledge in documents.",
    offers: ["Machine Learning, forecasting, and recommendation systems", "Anomaly, fraud, and risk detection", "Automated classification and customer behavior analysis", "Generative AI, conversational and document assistants", "Intelligent automation, document processing, and model integration", "Multilingual solutions adapted to African organizations"],
    use: "A multilingual document assistant that finds answers in internal documents.",
    benefit: "Improve operations, make information easier to access, and automate valuable tasks."
  },
  "developpement-logiciel-systemes": {
    title: "Software Development & Systems Engineering",
    intro: "We build software, applications, and platforms, together with the architectures that make them reliable, efficient, and scalable.",
    problems: "Manual processes, unsuitable business tools, slow applications, and fragile system integrations.",
    offers: ["Web and mobile applications and business software", "Commercial, banking, and administrative management applications", "Backend development, APIs, and distributed architectures", "User management and transactional systems", "Payments where regulations and partners allow", "Automation, performance optimization, resilience, and maintenance"],
    use: "A business management platform connecting teams, customers, and transactional operations.",
    benefit: "Simplify processes and provide robust digital foundations suited to organizations."
  },
  cybersecurite: {
    title: "Cybersecurity",
    intro: "We help organizations protect their applications, data, and IT systems.",
    problems: "Application vulnerabilities, weak authentication, exposed APIs, and risks to sensitive data.",
    offers: ["Security assessments and vulnerability identification", "Application audits and authorized penetration testing", "Securing web and mobile applications and APIs", "Authentication protection and identity and access management", "Secure code reviews, DevSecOps, and risk prevention"],
    use: "An authorized web application audit with a prioritized remediation plan.",
    benefit: "Reduce risks, protect sensitive data, and strengthen trust."
  },
  "infrastructures-cloud": {
    title: "Infrastructure & Cloud",
    intro: "We support organizations in deploying, hosting, operating, and evolving their digital infrastructure.",
    problems: "Manual deployments, limited monitoring, service interruptions, and difficult-to-control hosting costs.",
    offers: ["Application deployment and server administration", "Cloud infrastructure and production environments", "Deployment automation and CI/CD", "Application and infrastructure monitoring", "Backups, continuity, maintenance, and updates", "Hosting cost optimization"],
    use: "An automated deployment pipeline with monitoring and regular backups.",
    benefit: "Reliable, scalable environments tailored to organizational needs."
  },
  "blockchain-web3-cryptomonnaies": {
    title: "Blockchain, Web3 & Cryptocurrency",
    intro: "ZALATECH designs, secures, and deploys blockchain solutions for businesses and institutions. We also provide supported cryptocurrency buying and selling services.",
    problems: "Poorly designed or unaudited smart contracts, difficulty turning Web3 ideas into reality, complex crypto payment integration, and risky access to local purchasing.",
    offers: ["Solidity smart contract development", "Security audits: code reviews, vulnerability detection, and recommendations", "DApp creation with web interfaces and wallet connections", "Crypto payment integration, invoicing, tracking, and conversion", "Supported cryptocurrency buying and selling, including wallet setup and security guidance"],
    use: "A wallet-connected DApp or crypto payment integration in a merchant checkout.",
    benefit: "Better-designed and more secure blockchain solutions, with practical support."
  },
  formation: {
    title: "Training",
    intro: "We train professionals, students, and organizations in data, AI, development, and security, using practical examples adapted to the African context.",
    problems: "Shortages of technical skills, overly theoretical training, and teams struggling to adopt new tools.",
    offers: ["Data analysis and Business Intelligence", "AI and generative AI", "Web and mobile development", "Cybersecurity awareness", "Introduction to cryptocurrency and wallet security", "Tailored corporate training"],
    use: "A hands-on team workshop using data and tools the organization actually works with.",
    benefit: "Practical skills participants can apply directly in their work."
  }
};

export default function ServiceDetail({ pole, others }: { pole: Pole; others: Pole[] }) {
  const { lang } = usePrefs();
  const isEn = lang === "en";
  const content = isEn ? { ...pole, ...english[pole.slug] } : pole;
  const whatsapp = `${WHATSAPP_LINK.split("?")[0]}?text=${encodeURIComponent(isEn ? `Hello ZALATECH, I would like to discuss the ${content.title} area.` : `Bonjour ZALATECH, je souhaite échanger au sujet du pôle ${content.title}.`)}`;
  const labels = isEn ? {
    all: "All areas", talk: "Let's discuss your project", whatsapp: "Message us on WhatsApp",
    situation: "Your situation", goals: "What we aim to achieve", offers: "Our services",
    example: "Example use case", discuss: "Discuss a similar need", others: "Other areas"
  } : {
    all: "Tous les pôles", talk: "Parlons de votre projet", whatsapp: "Écrire sur WhatsApp",
    situation: "Votre situation", goals: "Ce que nous visons", offers: "Nos prestations",
    example: "Exemple de cas d’usage", discuss: "Discuter d’un besoin similaire", others: "Les autres pôles"
  };
  const h2 = "font-heading text-2xl font-bold tracking-tight text-ink sm:text-3xl";

  return <>
    <Navbar />
    <main className="bg-page pb-16 pt-28 sm:pt-36 md:pb-24">
      <div className="section-container">
        <Link href="/#services" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand"><ArrowLeft size={16}/>{labels.all}</Link>
        <header className="mt-4 grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <h1 className="font-heading text-4xl font-extrabold leading-tight tracking-tight text-ink [overflow-wrap:anywhere] sm:text-5xl">{content.title}</h1>
            <p className="mt-5 text-base leading-8 text-muted-ink sm:text-lg">{content.intro}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href="/#contact" className="btn btn-brand min-h-12">{labels.talk}<ArrowRight size={16}/></Link>
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ghost min-h-12 border border-line bg-surface"><MessageCircle size={16}/>{labels.whatsapp}</a>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-[var(--shadow-md)]">
            <Image src={pole.image} alt={`${isEn ? "Illustration" : "Illustration"}: ${content.title}`} fill priority quality={75} className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw"/>
          </div>
        </header>
        <section className="mt-14 grid overflow-hidden rounded-3xl border border-line bg-surface md:grid-cols-2">
          <div className="p-7 sm:p-10"><h2 className="font-heading text-xl font-bold text-ink">{labels.situation}</h2><p className="mt-3 leading-8 text-muted-ink">{content.problems}</p></div>
          <div className="border-t border-line bg-soft p-7 sm:p-10 md:border-l md:border-t-0"><h2 className="font-heading text-xl font-bold text-brand">{labels.goals}</h2><p className="mt-3 leading-8 text-ink">{content.benefit}</p></div>
        </section>
        <section className="mt-14"><h2 className={h2}>{labels.offers}</h2><ul className="mt-6 grid gap-x-10 md:grid-cols-2">{content.offers.map(offer=><li key={offer} className="flex gap-3 border-t border-line py-4 leading-7 text-ink"><Check size={18} aria-hidden="true" className="mt-1 shrink-0 text-brand"/>{offer}</li>)}</ul></section>
        <section className="mt-12 rounded-3xl bg-[#0b1033] p-7 text-white sm:p-12"><h2 className="text-sm font-semibold text-white/70">{labels.example}</h2><p className="mt-3 max-w-3xl font-heading text-2xl font-bold leading-snug sm:text-3xl">{content.use}</p><Link href="/#contact" className="btn btn-brand mt-7">{labels.discuss}<ArrowRight size={16}/></Link></section>
        <nav aria-label={labels.others} className="mt-14"><h2 className={h2}>{labels.others}</h2><ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{others.map(item=>{const title=isEn ? (english[item.slug]?.title || item.title) : item.title; return <li key={item.slug}><Link href={`/services/${item.slug}`} className="card card-hover flex h-full items-center gap-4 p-3"><span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl"><Image src={item.image} alt="" fill loading="lazy" quality={70} className="object-cover" sizes="64px"/></span><span className="flex-1 text-sm font-semibold leading-snug text-ink">{title}</span><ArrowRight size={16} aria-hidden="true" className="shrink-0 text-brand"/></Link></li>})}</ul></nav>
      </div>
    </main>
    <Footer/>
  </>;
}
