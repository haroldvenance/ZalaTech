import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft, ArrowRight, Check, MessageCircle } from "lucide-react";
import { WHATSAPP_LINK } from "@/lib/constants";

const poles = [
 { slug:"donnees-intelligence-decisionnelle", title:"Données & Intelligence décisionnelle", image:"/data.jpeg", intro:"Nous concevons des systèmes permettant aux organisations de collecter, centraliser, organiser, stocker et exploiter leurs données, puis de les transformer en informations utiles à la décision.", problems:"Données dispersées ou peu fiables, reporting manuel, manque de visibilité sur les ventes, les coûts et les performances.", offers:["Ingénierie, collecte et centralisation des données","Conception et gestion de bases de données","Nettoyage, intégration et automatisation des pipelines","Entrepôts de données, Business Intelligence et tableaux de bord","Reporting automatisé et analyses prévisionnelles lorsque les données le permettent"], use:"Tableau de bord de ventes consolidant les données de plusieurs points d’activité.", benefit:"Des données fiables, accessibles et exploitables pour améliorer les décisions."},
 { slug:"intelligence-artificielle", title:"Intelligence artificielle", image:"/IA.jpeg", intro:"Nous concevons des systèmes intelligents capables d’analyser des informations, de reconnaître des situations, de réaliser des prévisions et d’automatiser certaines opérations.", problems:"Traitement d’informations trop lent, tâches répétitives, difficulté à anticiper les risques et à retrouver des connaissances dans les documents.", offers:["Machine Learning, prévisions et systèmes de recommandation","Détection d’anomalies, de fraudes et de risques","Classification automatique et analyse des comportements clients","IA générative, assistants conversationnels et documentaires","Automatisation intelligente, traitement de documents et intégration de modèles","Solutions multilingues adaptées aux organisations africaines"], use:"Assistant documentaire multilingue recherchant des réponses dans les documents internes.", benefit:"Améliorer les opérations, faciliter l’accès à l’information et automatiser des tâches à valeur ajoutée."},
 { slug:"developpement-logiciel-systemes", title:"Développement logiciel & ingénierie des systèmes", image:"/logiciel.jpeg", intro:"Nous concevons des logiciels, applications et plateformes ainsi que les architectures qui les rendent fiables, performants et évolutifs.", problems:"Processus manuels, outils métier inadaptés, applications lentes ou échanges fragiles entre systèmes.", offers:["Applications web, mobiles et logiciels métier","Applications de gestion commerciale, bancaire et administrative","Développement backend, API et architectures distribuées","Systèmes de gestion des utilisateurs et systèmes transactionnels","Paiements lorsque le cadre réglementaire et les partenaires le permettent","Automatisation, optimisation des performances, résilience et maintenance"], use:"Plateforme de gestion métier reliant les équipes, les clients et les opérations transactionnelles.", benefit:"Simplifier les processus et fournir des fondations numériques robustes adaptées aux organisations."},
 { slug:"cybersecurite", title:"Cybersécurité", image:"/cybersecurite.jpg", intro:"Nous accompagnons les organisations dans la protection de leurs applications, de leurs données et de leurs systèmes informatiques.", problems:"Vulnérabilités applicatives, mécanismes d’authentification fragiles, API exposées et risques sur les données sensibles.", offers:["Évaluation de sécurité et identification des vulnérabilités","Audit applicatif et tests d’intrusion autorisés","Sécurisation des applications web, mobiles et API","Protection des authentifications et gestion des identités et accès","Revue de code sécurisée, DevSecOps et prévention des risques"], use:"Audit autorisé d’une application web et plan de correction priorisé.", benefit:"Réduire les risques, protéger les données sensibles et renforcer la confiance."},
 { slug:"infrastructures-cloud", title:"Infrastructures & Cloud", image:"/cloud.jpeg", intro:"Nous accompagnons les organisations dans le déploiement, l’hébergement, l’exploitation et l’évolution de leurs infrastructures numériques.", problems:"Déploiements manuels, manque de supervision, interruptions de services et coûts d’hébergement difficiles à maîtriser.", offers:["Déploiement d’applications et administration de serveurs","Infrastructures Cloud et environnements de production","Automatisation des déploiements et CI/CD","Supervision des applications et infrastructures","Sauvegardes, continuité, maintenance et mises à jour","Optimisation des coûts d’hébergement"], use:"Chaîne automatisée de déploiement avec supervision et sauvegardes régulières.", benefit:"Des environnements fiables, évolutifs et adaptés aux besoins des organisations."},
 { slug:"blockchain-web3-cryptomonnaies", title:"Blockchain, Web3 & Cryptomonnaies", image:"/BlockchainWeb3Crypto.jpeg", intro:"ZALATECH conçoit, sécurise et déploie des solutions blockchain pour les entreprises et les institutions. Nous proposons aussi un service d’achat et de vente de cryptomonnaies, avec accompagnement.", problems:"Contrats intelligents mal conçus ou non audités, difficulté à concrétiser une idée Web3, intégration complexe des paiements crypto et accès risqué à l’achat local.", offers:["Développement de smart contracts Solidity","Audit de sécurité : revue de code, détection des vulnérabilités et recommandations","Création de DApps avec interface web et connexion aux portefeuilles","Intégration de paiements crypto, facturation, suivi et conversion","Achat et vente de cryptomonnaies avec accompagnement à la création et à la sécurisation du portefeuille"], use:"DApp connectée à un portefeuille ou intégration de paiement crypto dans un parcours marchand.", benefit:"Des solutions blockchain mieux conçues et sécurisées, avec un accompagnement adapté."},
 { slug:"formation", title:"Formation", image:"/formation.jpeg", intro:"Nous formons professionnels, étudiants et organisations aux métiers de la donnée, de l’IA, du développement et de la sécurité, avec des cas pratiques adaptés au contexte africain.", problems:"Pénurie de compétences techniques, formations trop théoriques et équipes qui ne s’approprient pas les nouveaux outils.", offers:["Analyse de données et Business Intelligence","IA et IA générative","Développement web et mobile","Sensibilisation à la cybersécurité","Initiation aux cryptomonnaies et à la sécurité des portefeuilles","Formations sur mesure en entreprise"], use:"Atelier pratique en équipe autour de données et d’outils réellement utilisés par l’organisation.", benefit:"Des compétences concrètes que les participants peuvent mobiliser dans leurs activités."},
];
export function generateStaticParams(){ return poles.map(({slug})=>({slug})); }
export async function generateMetadata({params}:{params:Promise<{slug:string}>}): Promise<Metadata> {
 const {slug}=await params;
 const pole=poles.find(item=>item.slug===slug);
 if(!pole) return {title:"Service introuvable"};
 return { title: pole.title, description: `${pole.intro} Découvrez les prestations ZALATECH à Brazzaville et contactez notre équipe pour cadrer votre besoin.`, alternates: { canonical: `/services/${pole.slug}` }, openGraph: { title: `${pole.title} | ZALATECH`, description: pole.intro, images: [{url:pole.image,alt:pole.title}] } };
}
export default async function PolePage({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params;
  const pole=poles.find(item=>item.slug===slug);
  if(!pole) notFound();
  const others=poles.filter(item=>item.slug!==slug);
  const whatsapp=`${WHATSAPP_LINK.split("?")[0]}?text=${encodeURIComponent(`Bonjour ZALATECH, je souhaite échanger au sujet du pôle ${pole.title}.`)}`;
  const h2="font-heading text-2xl font-bold tracking-tight text-ink sm:text-3xl";

  return <>
    <Navbar/>
    <main className="bg-page pb-16 pt-28 sm:pt-36 md:pb-24">
      <div className="section-container">
        <Link href="/#services" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand"><ArrowLeft size={16}/> Tous les pôles</Link>

        <header className="mt-4 grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <h1 className="font-heading text-4xl font-extrabold leading-tight tracking-tight text-ink [overflow-wrap:anywhere] sm:text-5xl">{pole.title}</h1>
            <p className="mt-5 text-base leading-8 text-muted-ink sm:text-lg">{pole.intro}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href="/#contact" className="btn btn-brand min-h-12">Parlons de votre projet <ArrowRight size={16}/></Link>
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ghost min-h-12 border border-line bg-surface"><MessageCircle size={16}/> Écrire sur WhatsApp</a>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-[var(--shadow-md)]">
            <Image src={pole.image} alt={`Illustration : ${pole.title}`} fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw"/>
          </div>
        </header>

        <section className="mt-14 grid overflow-hidden rounded-3xl border border-line bg-surface md:grid-cols-2">
          <div className="p-7 sm:p-10">
            <h2 className="font-heading text-xl font-bold text-ink">Votre situation</h2>
            <p className="mt-3 leading-8 text-muted-ink">{pole.problems}</p>
          </div>
          <div className="border-t border-line bg-soft p-7 sm:p-10 md:border-l md:border-t-0">
            <h2 className="font-heading text-xl font-bold text-brand">Ce que nous visons</h2>
            <p className="mt-3 leading-8 text-ink">{pole.benefit}</p>
          </div>
        </section>

        <section className="mt-14">
          <h2 className={h2}>Nos prestations</h2>
          <ul className="mt-6 grid gap-x-10 md:grid-cols-2">
            {pole.offers.map(offer=><li key={offer} className="flex gap-3 border-t border-line py-4 leading-7 text-ink"><Check size={18} aria-hidden="true" className="mt-1 shrink-0 text-brand"/>{offer}</li>)}
          </ul>
        </section>

        <section className="mt-12 rounded-3xl bg-[#0b1033] p-7 text-white sm:p-12">
          <h2 className="text-sm font-semibold text-white/70">Exemple de cas d’usage</h2>
          <p className="mt-3 max-w-3xl font-heading text-2xl font-bold leading-snug sm:text-3xl">{pole.use}</p>
          <Link href="/#contact" className="btn btn-brand mt-7">Discuter d’un besoin similaire <ArrowRight size={16}/></Link>
        </section>

        <nav aria-label="Autres pôles" className="mt-14">
          <h2 className={h2}>Les autres pôles</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {others.map(item=><li key={item.slug}>
              <Link href={`/services/${item.slug}`} className="card card-hover flex h-full items-center gap-4 p-3">
                <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl"><Image src={item.image} alt="" fill className="object-cover" sizes="64px"/></span>
                <span className="flex-1 text-sm font-semibold leading-snug text-ink">{item.title}</span>
                <ArrowRight size={16} aria-hidden="true" className="shrink-0 text-brand"/>
              </Link>
            </li>)}
          </ul>
        </nav>
      </div>
    </main>
    <Footer/>
  </>;
}
