"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  ArrowRight,
  BrainCircuit,
  Code2,
  Database,
  Network,
  ShieldCheck,
  Terminal,
  Sparkles,
  Cloud,
  GraduationCap,
  Blocks,
} from "lucide-react";

import SectionHeading from "@/components/SectionHeading";
import { usePrefs } from "@/components/Preferences";

const icons = [Database, BrainCircuit, Code2, ShieldCheck, Network, Cloud, Blocks, GraduationCap];
const colors = ["#2F6BFF", "#6D4DF0", "#14B8A6", "#FF7A3D", "#3B4FD8", "#14B8A6", "#EC4899", "#F59E0B"];
const slugs = ["donnees-intelligence-decisionnelle", "intelligence-artificielle", "developpement-logiciel-systemes", "cybersecurite", "infrastructures-cloud", "blockchain-web3-cryptomonnaies", "formation"];
const images = ["/data3.jpeg", "/IA2.jpg", "/logiciel1.jpg", "/cybersecurite1.jpg", "/cloud.jpeg", "/BlockchainWeb3Crypto1.jpeg", "/formation1.jpeg"];
const details = [
  { intro: "Nous organisons les données pour les rendre fiables, accessibles et utiles aux décisions.", problems: "Données dispersées, reporting manuel et manque de visibilité sur les coûts ou les ventes.", uses: "Suivi des ventes, analyse client, tableaux de bord de gestion.", benefit: "Des décisions plus rapides fondées sur des informations fiables.", offers: ["Ingénierie et intégration de données", "Bases de données, nettoyage et pipelines", "Business Intelligence, tableaux de bord et reporting", "Analyses prévisionnelles lorsque les données le permettent"] },
  { intro: "Nous concevons des systèmes capables d’analyser, prévoir et automatiser certaines opérations.", problems: "Trop d’informations à traiter, tâches répétitives et difficulté à anticiper les risques.", uses: "Assistant documentaire, prévision des ventes, classification et détection d’anomalies.", benefit: "Un accès facilité à l’information et des opérations plus efficaces.", offers: ["Machine Learning et prévisions", "Détection d’anomalies et de fraudes", "Assistants conversationnels et documentaires", "Automatisation intelligente et intégration de modèles"] },
  { intro: "Nous réalisons des applications et logiciels adaptés aux processus des entreprises et institutions.", problems: "Outils manuels, logiciels inadaptés et processus difficiles à suivre.", uses: "Application métier, portail administratif, gestion commerciale ou relation client.", benefit: "Des processus simplifiés avec des outils adaptés à vos activités.", offers: ["Applications web et mobiles", "Logiciels métier et plateformes", "Modernisation, maintenance et évolution", "Solutions intégrant l’intelligence artificielle"] },
  { intro: "Nous protégeons les applications, les données et les systèmes informatiques.", problems: "Vulnérabilités, accès insuffisamment protégés et risques de fuite de données.", uses: "Audit d’application, revue de code, sécurisation d’API et tests autorisés.", benefit: "Des risques réduits et une confiance renforcée dans vos outils.", offers: ["Audits et identification de vulnérabilités", "Tests d’intrusion autorisés", "Sécurisation des applications et des API", "Accompagnement DevSecOps et gestion des accès"] },
  { intro: "Nous bâtissons les fondations qui permettent aux applications de fonctionner de manière fiable et évolutive.", problems: "Applications lentes, échanges fragiles entre systèmes et opérations difficiles à automatiser.", uses: "API, gestion des utilisateurs, systèmes transactionnels et services à forte charge.", benefit: "Des fondations robustes et des services numériques plus résilients.", offers: ["Développement backend et API", "Architecture logicielle et distribuée", "Systèmes transactionnels et automatisation", "Optimisation des performances et résilience"] },
  { intro: "Nous déployons et exploitons des infrastructures numériques fiables et adaptées aux besoins.", problems: "Déploiements manuels, interruptions de service et coûts d’hébergement mal maîtrisés.", uses: "Mise en production, supervision, sauvegarde et continuité des services.", benefit: "Des environnements disponibles, évolutifs et mieux maîtrisés.", offers: ["Serveurs et infrastructures Cloud", "Automatisation et CI/CD", "Supervision et sauvegardes", "Maintenance, mises à jour et optimisation des coûts"] },
  { intro: "ZALATECH conçoit, sécurise et déploie des solutions blockchain pour les entreprises et institutions, et accompagne l’achat et la vente de cryptomonnaies.", problems: "Contrats exposés, projets Web3 difficiles à concrétiser, paiements crypto complexes et accès local risqué.", uses: "DApp avec portefeuille, paiement en ligne en crypto et accompagnement à la sécurisation d’un portefeuille.", benefit: "Des usages blockchain mieux conçus, sécurisés et accompagnés.", offers: ["Smart contracts Solidity et audits de sécurité", "DApps avec interface web et connexion aux portefeuilles", "Paiements crypto, facturation et suivi des transactions", "Achat et vente de cryptomonnaies avec accompagnement portefeuille"] },
  { intro: "Nous formons professionnels, étudiants et organisations aux métiers de la donnée, de l’IA, du développement et de la sécurité, avec des cas pratiques adaptés au contexte africain.", problems: "Pénurie de compétences, formations trop théoriques et adoption difficile des nouveaux outils.", uses: "Ateliers d’équipe, parcours pratiques et formations sur mesure en entreprise.", benefit: "Des compétences directement mobilisables dans le travail quotidien.", offers: ["Analyse de données et Business Intelligence", "IA et IA générative", "Développement web et mobile", "Sensibilisation cybersécurité et cryptomonnaies", "Sécurité des portefeuilles et formations sur mesure"] },
];
export default function Services() {
  const { t } = usePrefs();

  return (
    <section id="services" className="section-padding bg-page">
      <div className="section-container">
        <div className="grid gap-6 border-b border-line pb-8 md:grid-cols-[0.95fr_1.05fr] md:items-end md:gap-12">
          <div>
            <span className="section-eyebrow">{t.services.eyebrow}</span>
            <h2 className="mt-4 max-w-2xl font-heading text-3xl font-bold leading-[1.08] tracking-tight text-ink sm:text-4xl lg:text-5xl">{t.services.title}</h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-muted-ink md:pb-1 md:text-lg">{t.services.subtitle}</p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.12 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
          className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {t.services.items.filter((_, index) => index !== 4).map((service, index) => {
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
                <div className="relative h-40 overflow-hidden rounded-2xl bg-surface/70">
                  <Image src={images[index]} alt={`Illustration du pôle ${service.title}`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[var(--navy)]/55 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-lg" style={{background: color}}><Icon size={20} strokeWidth={1.8} /></span>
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
                    href={`/services/${slugs[index]}`}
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
