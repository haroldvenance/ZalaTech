export type Lang = "fr" | "en";
export type Theme = "dark" | "light";

export const STORAGE_KEYS = { theme: "zala-theme", lang: "zala-lang" } as const;

const fr = {
  nav: {
    home: "Accueil",
    expertise: "Expertise",
    services: "Services",
    about: "À propos",
    team: "Équipe",
    vision: "Projection",
    contact: "Contact",
    work: "Réalisations",
    cta: "Démarrer un projet",
  },
  hero: {
    badge: "Partenaire technologique · Brazzaville, Congo",
    title: "Des solutions numériques au service de votre croissance.",
    subtitle: "ZALATECH accompagne entreprises et institutions de l’idée au déploiement : logiciels métier, intelligence artificielle, données, cybersécurité et infrastructures. Des solutions conçues pour vos priorités, vos équipes et votre réalité opérationnelle.",
    cta: "Découvrir nos services",
    tags: ["Logiciels métier", "Data & IA", "Cybersécurité", "Cloud", "Formation"],
    eyebrow: "Data · IA · Logiciels · Cybersécurité · Cloud · Web3 · Formation",
    titleLead: "Faites du numérique",
    titleAccentA: "un moteur",
    titleAccentB: "de croissance",
    ctaPrimary: "Voir nos réalisations",
    ctaSecondary: "Notre méthode",
    floatBadge: "De l’idée à la mise en production",
  },
  services: {
    eyebrow: "Nos services",
    title: "Sept expertises. Des solutions pensées pour vos enjeux.",
    subtitle: "De la donnée à la formation, nous concevons, sécurisons et déployons des outils adaptés aux réalités des entreprises et institutions africaines.",
    items: [
      { title: "Données & Intelligence décisionnelle", description: "Collecte, centralisation et fiabilisation des données, tableaux de bord, reporting et analyses pour éclairer les décisions.", tag: "Décision" },
      { title: "Intelligence artificielle", description: "Prévisions, détection d'anomalies, assistants documentaires et automatisation intelligente adaptés à vos métiers.", tag: "IA" },
      { title: "Développement logiciel", description: "Applications web et mobiles, logiciels métier, plateformes numériques et évolution de vos outils existants.", tag: "Logiciel" },
      { title: "Cybersécurité", description: "Audits, tests d'intrusion autorisés, sécurisation des API et intégration de la sécurité au développement.", tag: "Protection" },
      { title: "Ingénierie des systèmes", description: "Architectures backend, API et systèmes transactionnels robustes, performants et évolutifs.", tag: "Architecture" },
      { title: "Infrastructures & Cloud", description: "Déploiement, hébergement, CI/CD, supervision, sauvegardes et continuité des services numériques.", tag: "Cloud" },
      { title: "Blockchain, Web3 & Cryptomonnaies", description: "Smart contracts conçus et audités, DApps, paiements crypto et accompagnement à l'achat et la vente de cryptomonnaies.", tag: "Web3" },
      { title: "Formation", description: "Formations pratiques en data, IA, développement et cybersécurité pour les professionnels, étudiants et organisations.", tag: "Compétences" },
    ]
  },
  expertise: {
    eyebrow: "Notre périmètre technique",
    title: "Nos domaines d'expertise",
    subtitle: "Sept pôles complémentaires, de la donnée à la formation, pour concevoir, sécuriser et faire évoluer vos solutions numériques.",
    items: [
      { number: "01", title: "Données & Intelligence décisionnelle", subtitle: "Data · BI · Tableaux de bord", tagline: "Transformer des données dispersées en décisions claires", features: ["Collecte, centralisation et intégration multi-sources", "Bases de données, nettoyage et pipelines automatisés", "Entrepôts de données et Business Intelligence", "Tableaux de bord, reporting et analyses prévisionnelles"], impact: "Des données fiables et accessibles pour mieux piloter vos activités." },
      { number: "02", title: "Intelligence artificielle", subtitle: "Machine Learning · IA générative", tagline: "Automatiser les tâches et rendre l’information plus accessible", features: ["Prévision des ventes et analyse des comportements clients", "Détection d’anomalies, de fraudes et de risques", "Assistants conversationnels et recherche documentaire", "Traitement automatique de documents et intégration de modèles"], impact: "Des opérations plus efficaces et des équipes mieux outillées." },
      { number: "03", title: "Développement logiciel & ingénierie des systèmes", subtitle: "Applications · Backend · API", tagline: "Des logiciels métier bâtis sur des fondations robustes", features: ["Applications web, mobiles et plateformes numériques", "Logiciels métier, gestion commerciale et outils administratifs", "Backend, API et systèmes transactionnels", "Architecture, performance, résilience et maintenance"], impact: "Des outils adaptés qui simplifient les processus et évoluent avec l’activité." },
      { number: "04", title: "Cybersécurité", subtitle: "Audit · Protection · DevSecOps", tagline: "Réduire les risques et protéger vos actifs numériques", features: ["Évaluation de sécurité et identification des vulnérabilités", "Audits applicatifs et tests d’intrusion autorisés", "Protection des API, applications et authentifications", "Revue de code sécurisée et accompagnement DevSecOps"], impact: "Des données mieux protégées et une confiance renforcée dans vos systèmes." },
      { number: "05", title: "Infrastructures & Cloud", subtitle: "Déploiement · CI/CD · Supervision", tagline: "Des environnements fiables, disponibles et maîtrisés", features: ["Configuration et administration de serveurs", "Déploiement et automatisation CI/CD", "Supervision des applications et infrastructures", "Sauvegardes, continuité et optimisation des coûts"], impact: "Des services numériques disponibles et prêts à évoluer." },
      { number: "06", title: "Blockchain, Web3 & Cryptomonnaies", subtitle: "Smart contracts · DApps · Crypto", tagline: "Concevoir des usages blockchain avec sécurité et accompagnement", features: ["Développement et audit de smart contracts Solidity", "DApps avec interface web et connexion de portefeuilles", "Intégration de paiements crypto et suivi des transactions", "Achat et vente de cryptomonnaies avec accompagnement portefeuille"], impact: "Des projets Web3 mieux conçus, sécurisés et accessibles." },
      { number: "07", title: "Formation", subtitle: "Ateliers · Parcours pratiques", tagline: "Développer des compétences directement mobilisables", features: ["Analyse de données et Business Intelligence", "Intelligence artificielle et IA générative", "Développement web et mobile", "Cybersécurité, cryptomonnaies et formations sur mesure"], impact: "Des équipes qui comprennent et s’approprient les outils numériques." }
    ]
  },
  process: {
    eyebrow: "Méthodologie",
    title: "Un accompagnement clair, de l’idée à la mise en production",
    subtitle: "Chaque projet avance par étapes : nous cadrons le besoin, construisons une solution adaptée, puis préparons son déploiement et son évolution avec vos équipes.",
    items: [
      { title: "Audit", description: "Analyse de vos besoins et de votre architecture." },
      { title: "Conception", description: "Architecture logicielle et choix de la stack." },
      { title: "Développement", description: "Code robuste, tests et intégration continue." },
      { title: "Sécurité", description: "Audit, chiffrement et tests d'intrusion." },
      { title: "Déploiement", description: "Mise en production sur des serveurs sécurisés." },
      { title: "Évolution", description: "Monitoring, maintenance et itérations." }
    ]
  },
  projects: {
    eyebrow: "Portfolio",
    title: "Des cas d’usage métier, de l’enjeu à la solution",
    subtitle: "Découvrez comment la data, l’IA, le logiciel et la cybersécurité peuvent répondre à des besoins concrets d’entreprises et d’institutions.",
    seeMore: "Voir tous les cas d’usage",
    seeLess: "Voir moins",
    all: "Tous",
    explore: "Explorer l'étude de cas",
    modalIndex: "CAS D’USAGE ILLUSTRATIF",
    close: "Fermer",
    stackTitle: "Stack Technique",
    items: [
      { title: "Recherche documentaire interne", domain: "IA / DATA", desc: "Problème : les équipes perdent du temps à retrouver procédures et dossiers. Solution : un assistant qui recherche dans les documents autorisés et cite ses sources. Valeur : accès plus rapide à l’information, avec contrôle des accès.", stack: ["Python", "RAG", "Gestion des accès"] },
      { title: "Suivi des ventes multi-sites", domain: "DATA", desc: "Problème : les chiffres arrivent de fichiers et outils différents. Solution : centraliser les données et fournir un tableau de bord par période, point de vente et produit. Valeur : repérer les écarts et piloter l’activité sur une base commune.", stack: ["SQL", "ETL", "Business Intelligence"] },
      { title: "Sécurisation d’un portail client", domain: "SÉCURITÉ", desc: "Problème : comptes et données exposés à des accès non autorisés. Solution : évaluer les risques, renforcer l’authentification et corriger les vulnérabilités prioritaires. Valeur : réduire l’exposition et clarifier les actions de remédiation.", stack: ["Audit applicatif", "OWASP", "Contrôle d’accès"] },
      { title: "Gestion des dossiers et demandes", domain: "BACKEND", desc: "Problème : demandes suivies par e-mail et feuilles séparées. Solution : une application avec dépôt de dossier, attribution, statuts et historique. Valeur : suivi plus transparent et moins de ressaisie.", stack: ["Application web", "API", "Base de données"] },
      { title: "Prévision des besoins en stock", domain: "IA / DATA", desc: "Problème : ruptures et surstocks difficiles à anticiper. Solution : analyser l’historique des ventes et la saisonnalité pour produire des estimations vérifiables. Valeur : aider les équipes à mieux préparer leurs approvisionnements.", stack: ["Analyse de données", "Machine Learning", "Tableau de bord"] },
      { title: "Paiement numérique intégré", domain: "BACKEND", desc: "Problème : rapprochement manuel des paiements et commandes. Solution : intégrer un prestataire de paiement compatible, tracer les statuts et gérer les notifications. Valeur : suivi opérationnel plus clair, selon le cadre réglementaire et les partenaires disponibles.", stack: ["API", "Système transactionnel", "Journalisation"] },
      { title: "Scanner de Vulnérabilités Web", domain: "SÉCURITÉ", desc: "Outil autonome d'audit de sécurité détectant les failles OWASP Top 10.", stack: ["Python", "Nmap", "Docker"] },
      { title: "Pipeline ETL Multi-Sources", domain: "DATA", desc: "Collecte et nettoyage automatisés de données massives (réseaux sociaux, CRM).", stack: ["Airflow", "Spark", "AWS"] },
      { title: "Passerelle de Paiement Crypto", domain: "BLOCKCHAIN", desc: "Intégration de paiements en cryptomonnaies pour des sites e-commerce.", stack: ["Web3.js", "Node.js", "Solidity"] },
      { title: "Chatbot Support LLM", domain: "IA / DATA", desc: "Agent conversationnel basé sur un modèle fine-tuné pour le support client.", stack: ["OpenAI API", "FastAPI", "Redis"] },
      { title: "Service d'Authentification", domain: "BACKEND", desc: "Microservice centralisé pour OAuth2, JWT et gestion des sessions.", stack: ["Node.js", "Docker", "Redis"] },
      { title: "Messagerie Chiffrée E2E", domain: "SÉCURITÉ", desc: "Protocole de communication chiffré de bout en bout avec gestion des clés.", stack: ["Rust", "AES-GCM", "X25519"] },
      { title: "Dashboard Financier Temps Réel", domain: "DATA", desc: "Visualisation interactive de données boursières via WebSockets.", stack: ["React", "D3.js", "WebSockets"] },
      { title: "Plateforme de Crowdfunding", domain: "BLOCKCHAIN", desc: "Système de levée de fonds avec tokens ERC-20 et gouvernance.", stack: ["Solidity", "React", "The Graph"] },
      { title: "Moteur de Recommandation", domain: "IA / DATA", desc: "Système basé sur les embeddings vectoriels pour suggérer du contenu.", stack: ["PyTorch", "FAISS", "FastAPI"] },
      { title: "Message Broker Custom", domain: "BACKEND", desc: "Gestionnaire de files d'attente asynchrone ultra-rapide pour microservices.", stack: ["Rust", "ZeroMQ", "Docker"] },
      { title: "Audit de Sécurité Applicative", domain: "SÉCURITÉ", desc: "Analyse approfondie d'une API legacy et mise en conformité.", stack: ["Burp Suite", "Python", "OWASP"] },
      { title: "Prédiction de Maintenance", domain: "DATA", desc: "Modèle ML pour anticiper les pannes d'équipements industriels (IoT).", stack: ["TensorFlow", "MQTT", "Python"] },
      { title: "Smart Contract d'Assurance", domain: "BLOCKCHAIN", desc: "Contrat autonome déclenchant des paiements suite à des événements vérifiés.", stack: ["Solidity", "Chainlink", "Hardhat"] },
      { title: "Générateur de Code IA", domain: "IA / DATA", desc: "Outil générant des squelettes de code (boilerplate) à partir de prompts.", stack: ["GPT-4 API", "LangChain", "Streamlit"] }
    ]
  },
  whyUs: {
    eyebrow: "Pourquoi Zala Tech",
    title: "Une équipe engagée sur l’ensemble du projet",
    subtitle: "Nous relions vos objectifs métier aux choix techniques, de la première analyse jusqu’à la mise en service et aux évolutions.",
    items: [
      { title: "Partir du besoin réel", description: "Nous clarifions vos objectifs, vos utilisateurs et vos contraintes avant de définir la solution." },
      { title: "Choisir une architecture adaptée", description: "Les technologies et le niveau de complexité sont proportionnés à votre contexte." },
      { title: "Intégrer la sécurité", description: "Les accès, les données et les risques sont considérés dès la conception." },
      { title: "Construire pour durer", description: "Nous privilégions des solutions compréhensibles, maintenables et prêtes à évoluer." },
      { title: "Accompagner la mise en service", description: "Déploiement, transfert de connaissances et évolutions s’inscrivent dans le projet." }
    ]
  },
  team: {
    eyebrow: "Notre équipe",
    title: "Des experts derrière chaque ligne de code",
    subtitle: "Une équipe d'ingénieurs passionnés, engagés à construire des systèmes robustes et sécurisés.",
    items: [
      { name: "Ingénieur Logiciel", role: "Développement Logiciel", initials: "SE" },
      { name: "Ingénieur Data & IA", role: "Lead Data / Machine Learning", initials: "DA" },
      { name: "Expert Cybersécurité", role: "Audit & Sécurité Applicative", initials: "CY" },
      { name: "Développeur Blockchain", role: "Smart Contracts / Web3", initials: "BC" },
      { name: "Ingénieur DevOps", role: "Cloud & Infrastructure", initials: "DO" },
      { name: "Product Designer", role: "UI/UX & Expérience Utilisateur", initials: "UX" }
    ]
  },
  futureProducts: {
    eyebrow: "Notre vision",
    title: "Ce que nous construisons pour demain",
    subtitle: "Zala Tech évolue vers une suite d'outils d'ingénierie avancés.",
    badge: "En développement",
    items: [
      { name: "Zala AI Engine", description: "Une plateforme interne pour déployer des assistants RAG sur mesure." },
      { name: "Zala Secure Cloud", description: "Une infrastructure cloud souveraine et chiffrée pour les entreprises." },
      { name: "Zala Audit", description: "Un outil d'analyse automatisée de vulnérabilités applicatives." },
      { name: "Zala Core", description: "Un micro-framework backend ultra-rapide basé sur Rust." },
      { name: "Zala DataFlow", description: "Solution ETL clé en main pour connecter et analyser vos données." },
      { name: "Zala DevKit", description: "Une suite d'outils pour accélérer le développement d'applications Web3." }
    ]
  },
  idealClients: {
    eyebrow: "Notre cible",
    title: "À qui s'adressent nos services ?",
    items: [
      "Une startup qui a besoin de scaler son infrastructure et d'intégrer de l'IA dans son produit.",
      "Une PME qui souhaite moderniser ses systèmes legacy et sécuriser ses données.",
      "Une entreprise victime d'incidents de sécurité cherchant un audit et une refonte robuste.",
      "Une institution financière nécessitant des solutions de paiement ou de traçabilité (Web3).",
      "Une organisation qui veut automatiser la gestion de ses connaissances via des LLMs."
    ]
  },
  testimonials: {
    eyebrow: "Témoignages",
    title: "Ils nous font confiance",
    items: [
      { quote: "L'audit de sécurité de notre API a révélé des failles critiques. Zala Tech a non seulement corrigé le code, mais a aussi formé notre équipe aux bonnes pratiques.", author: "Directeur Technique", business: "Fintech locale" },
      { quote: "Nous avions besoin d'un assistant IA capable d'analyser nos contrats confidentiels. L'architecture RAG déployée par Zala Tech est rapide, précise et sécurisée.", author: "Responsable Juridique", business: "Cabinet d'avocats" },
      { quote: "Leur maîtrise de Rust et de l'architecture microservices nous a permis de diviser par trois le temps de réponse de notre plateforme.", author: "Lead Developer", business: "Startup E-commerce" },
      { quote: "Les smart contracts développés pour notre système de certification sont robustes et ont passé tous les tests d'audit.", author: "Directeur des Systèmes d'Information", business: "Institution académique" }
    ]
  },
  features: {
    items: [
      { title: "Comprendre vos enjeux", description: "Nous partons de vos objectifs, de vos processus et des contraintes de vos équipes." },
      { title: "Concevoir la bonne solution", description: "Nous choisissons l’approche et les technologies adaptées à votre besoin." },
      { title: "Sécuriser dès la conception", description: "La protection des applications, des accès et des données guide nos choix." },
      { title: "Vous accompagner jusqu’au déploiement", description: "De la conception à la mise en production, puis dans l’évolution de la solution." }
    ]
  },
  stats: {
    items: [
      { value: 7, suffix: "", label: "Pôles d’activité" },
      { value: 1, suffix: "", label: "Parcours de l’analyse au déploiement" },
      { value: 4, suffix: "", label: "Engagements de conception" },
      { value: 3, suffix: "", label: "Publics accompagnés" }
    ]
  },
  techStack: {
    eyebrow: "Technologies",
    title: "Les technologies au service de vos projets",
    subtitle: "Nous sélectionnons chaque outil selon son rôle : construire vos applications, structurer vos données, sécuriser vos systèmes et assurer leur mise en production."
  },
  faq: {
    eyebrow: "FAQ",
    title: "Questions fréquentes",
    subtitle: "Les informations utiles pour cadrer votre demande, comprendre notre accompagnement et préparer la suite.",
    cta: "Parler de votre besoin",
    items: [
      { q: "Quels besoins pouvez-vous prendre en charge ?", a: "Nos sept pôles couvrent la donnée et la BI, l’IA, le développement logiciel et l’ingénierie des systèmes, la cybersécurité, le Cloud, la blockchain et la formation. Nous définissons le périmètre avec vous selon votre besoin." },
      { q: "Comment démarrer un projet avec ZALATECH ?", a: "Présentez-nous votre objectif, vos contraintes et les personnes concernées. Nous échangeons avec vous pour préciser le besoin, puis convenons du périmètre, des étapes et d’une proposition adaptée." },
      { q: "Comment sont établis les tarifs ?", a: "Chaque projet est unique : nous établissons un devis sur mesure selon le périmètre, la complexité et les délais, après analyse de votre besoin." },
      { q: "Comment sont établis le budget et le calendrier ?", a: "Ils dépendent du périmètre, des intégrations, des exigences de sécurité et des échéances. Après clarification du besoin, nous vous soumettons une proposition détaillée ; aucun délai ni tarif standard ne s’applique à tous les projets." },
      { q: "Comment la sécurité est-elle intégrée ?", a: "Nous l’abordons selon le contexte du projet : données concernées, profils d’accès, architecture et risques. Les mesures et vérifications sont définies avec le périmètre, et les tests d’intrusion sont réalisés avec autorisation." },
      { q: "Que comprend l’accompagnement après livraison ?", a: "Le suivi peut inclure déploiement, transfert de connaissances, maintenance, supervision ou évolutions. Nous précisons les modalités dans la proposition selon vos besoins." },
      { q: "Proposez-vous des formations pour les équipes ?", a: "Oui. Nous proposons des formations pratiques en data et BI, IA, développement, cybersécurité et initiation aux cryptomonnaies, ainsi que des formats sur mesure en entreprise." }
    ]
  },
  ctaBanner: {
    title: "Prêt à bâtir votre prochain système ?",
    subtitle: "Discutons de vos défis techniques. Que ce soit pour une architecture Cloud, une intégration IA ou une sécurisation d'API, nous avons l'expertise requise.",
    cta: "Démarrer la discussion",
    lineA: "Votre vision. Notre expertise.",
    lineB: "Des possibilités infinies.",
    lineC: "Construisons ensemble quelque chose d'extraordinaire.",
    talk: "Parlons-en"
  },
  contact: {
    eyebrow: "Contact",
    formEyebrow: "Par e-mail",
    formTitle: "Présentez votre besoin",
    formSubtitle: "Quelques éléments suffisent pour préparer notre premier échange.",
    title: "Discutons de votre architecture",
    subtitle: "Vous avez un problème technique complexe à résoudre ou un projet d'envergure ? Écrivez-nous ou contactez-nous directement sur WhatsApp.",
    nameLabel: "NOM COMPLET",
    namePlaceholder: "Votre nom",
    nameError: "Merci d'indiquer votre nom.",
    phoneLabel: "TÉLÉPHONE",
    phonePlaceholder: "+242 06 000 00 00",
    phoneError: "Merci d'indiquer un numéro.",
    messageLabel: "VOTRE PROJET",
    messagePlaceholder: "Décrivez votre besoin technique...",
    messageError: "Merci de décrire votre projet.",
    submit: "Envoyer le message",
    submitting: "Traitement...",
    success: "Message prêt à être envoyé",
    whatsapp: "WHATSAPP DIRECT",
    phone: "TÉLÉPHONE",
    email: "E-MAIL"
  },
  footer: {
    desc: "Basée à Brazzaville, ZALATECH conçoit et sécurise des solutions numériques pour les entreprises et les institutions : data, IA, logiciels, cybersécurité, Cloud, blockchain et formation.",
    navTitle: "Navigation",
    contactTitle: "Contact",
    rights: "Tous droits réservés.",
    tagline: "Conçu avec intention. Construit avec curiosité."
  }
};

const en: typeof fr = {
  nav: {
    home: "Home",
    expertise: "Expertise",
    services: "Services",
    about: "About",
    team: "Team",
    vision: "Vision",
    contact: "Contact",
    work: "Work",
    cta: "Start a project",
  },
  hero: {
    badge: "Technology partner · Brazzaville, Congo",
    title: "Digital solutions built to move your business forward.",
    subtitle: "ZALATECH supports businesses and institutions from idea to deployment: business software, artificial intelligence, data, cybersecurity, and infrastructure. Solutions shaped around your priorities, teams, and operating context.",
    cta: "Explore our services",
    tags: ["Business software", "Data & AI", "Cybersecurity", "Cloud", "Training"],
    eyebrow: "Data · AI · Software · Cybersecurity · Cloud · Web3 · Training",
    titleLead: "Make digital work",
    titleAccentA: "harder",
    titleAccentB: "for growth",
    ctaPrimary: "View our work",
    ctaSecondary: "Our method",
    floatBadge: "From first idea to production",
  },
  services: {
    eyebrow: "Our services",
    title: "Seven capabilities. Solutions built around your priorities.",
    subtitle: "From data to training, we design, secure, and deploy tools suited to the realities of African businesses and institutions.",
    items: [
      { title: "Data & Decision Intelligence", description: "Collect, organize, and analyze data with dashboards and reporting that support better decisions.", tag: "Data" },
      { title: "Artificial Intelligence", description: "Forecasting, anomaly detection, document assistants, and intelligent automation for your teams.", tag: "AI" },
      { title: "Software Development & Systems Engineering", description: "Web and mobile applications, business software, APIs, and reliable digital platforms.", tag: "Software" },
      { title: "Cybersecurity", description: "Application audits, authorized penetration testing, API protection, and secure development support.", tag: "Security" },
      { title: "Infrastructure & Cloud", description: "Deployment, hosting, CI/CD, monitoring, backups, and service continuity.", tag: "Cloud" },
      { title: "Blockchain, Web3 & Cryptocurrency", description: "Smart contracts, DApps, crypto payment integration, and supported cryptocurrency buying and selling.", tag: "Web3" },
      { title: "Training", description: "Practical training in data, AI, development, cybersecurity, and cryptocurrency for teams and learners.", tag: "Skills" }
    ]
  },
  expertise: {
    eyebrow: "Our technical scope",
    title: "Our areas of expertise",
    subtitle: "Seven connected areas, from data to training, to design, secure, and evolve your digital solutions.",
    items: [
      { number: "01", title: "Data & Decision Intelligence", subtitle: "Data · BI · Dashboards", tagline: "Turn scattered data into clear decisions", features: ["Multi-source data collection, centralization, and integration", "Databases, data cleaning, and automated pipelines", "Data warehouses and Business Intelligence", "Dashboards, reporting, and forecasting"], impact: "Reliable, accessible data to help manage your business." },
      { number: "02", title: "Artificial Intelligence", subtitle: "Machine Learning · Generative AI", tagline: "Automate tasks and make information easier to access", features: ["Sales forecasting and customer behavior analysis", "Anomaly, fraud, and risk detection", "Conversational assistants and document search", "Automated document processing and model integration"], impact: "More efficient operations and better equipped teams." },
      { number: "03", title: "Software Development & Systems Engineering", subtitle: "Applications · Backend · APIs", tagline: "Business software built on robust foundations", features: ["Web and mobile apps and digital platforms", "Business software, sales management, and administrative tools", "Backend, APIs, and transactional systems", "Architecture, performance, resilience, and maintenance"], impact: "Tools that simplify processes and grow with your organization." },
      { number: "04", title: "Cybersecurity", subtitle: "Audit · Protection · DevSecOps", tagline: "Reduce risks and protect your digital assets", features: ["Security assessments and vulnerability identification", "Application audits and authorized penetration testing", "API, application, and authentication protection", "Secure code review and DevSecOps support"], impact: "Better protected data and stronger trust in your systems." },
      { number: "05", title: "Infrastructure & Cloud", subtitle: "Deployment · CI/CD · Monitoring", tagline: "Reliable, available, and controlled environments", features: ["Server configuration and administration", "Deployment and CI/CD automation", "Application and infrastructure monitoring", "Backups, continuity, and cost optimization"], impact: "Digital services that stay available and are ready to scale." },
      { number: "06", title: "Blockchain, Web3 & Cryptocurrency", subtitle: "Smart contracts · DApps · Crypto", tagline: "Build blockchain use cases with security and support", features: ["Solidity smart contract development and audits", "DApps with web interfaces and wallet connections", "Crypto payment integration and transaction tracking", "Cryptocurrency buying and selling with wallet support"], impact: "Web3 projects that are better designed, secure, and accessible." },
      { number: "07", title: "Training", subtitle: "Workshops · Practical learning", tagline: "Build skills teams can apply right away", features: ["Data analysis and Business Intelligence", "Artificial intelligence and generative AI", "Web and mobile development", "Cybersecurity, cryptocurrency, and tailored training"], impact: "Teams that understand and adopt digital tools." }
    ]
  },
  process: {
    eyebrow: "Methodology",
    title: "A clear path from first idea to production",
    subtitle: "Every project moves through clear stages: we define the need, build the right solution, and prepare its deployment and continued evolution with your team.",
    items: [
      { title: "Audit", description: "Analysis of your needs and architecture." },
      { title: "Design", description: "Software architecture and stack selection." },
      { title: "Development", description: "Robust code, testing, and continuous integration." },
      { title: "Security", description: "Audit, encryption, and penetration testing." },
      { title: "Deployment", description: "Production release on secure servers." },
      { title: "Evolution", description: "Monitoring, maintenance, and iterations." }
    ]
  },
  projects: {
    eyebrow: "Portfolio",
    title: "Business use cases, from challenge to solution",
    subtitle: "See how data, AI, software, and cybersecurity can address practical needs across businesses and institutions.",
    seeMore: "View all use cases",
    seeLess: "See less",
    all: "All",
    explore: "Explore case study",
    modalIndex: "ILLUSTRATIVE USE CASE",
    close: "Close",
    stackTitle: "Tech Stack",
    items: [
      { title: "Internal document search", domain: "AI / DATA", desc: "Challenge: teams lose time searching procedures and records. Solution: an assistant that searches approved documents and cites its sources. Value: faster access to information with access controls.", stack: ["Python", "RAG", "Access control"] },
      { title: "Multi-site sales tracking", domain: "DATA", desc: "Challenge: figures come from separate files and tools. Solution: centralize data in a dashboard by period, location, and product. Value: identify gaps and manage from a shared view.", stack: ["SQL", "ETL", "Business Intelligence"] },
      { title: "Customer portal security", domain: "SECURITY", desc: "Challenge: accounts and data may be exposed to unauthorized access. Solution: assess risks, strengthen authentication, and fix priority vulnerabilities. Value: reduce exposure and clarify remediation steps.", stack: ["Application audit", "OWASP", "Access control"] },
      { title: "Request and case management", domain: "BACKEND", desc: "Challenge: requests are tracked through email and separate spreadsheets. Solution: an app for submissions, assignment, status, and history. Value: clearer tracking and less duplicate entry.", stack: ["Web application", "API", "Database"] },
      { title: "Stock demand forecasting", domain: "AI / DATA", desc: "Challenge: shortages and excess stock are difficult to anticipate. Solution: analyze sales history and seasonality to produce reviewable estimates. Value: help teams plan procurement better.", stack: ["Data analysis", "Machine Learning", "Dashboard"] },
      { title: "Integrated digital payments", domain: "BACKEND", desc: "Challenge: payments and orders are reconciled manually. Solution: connect a compatible provider, track statuses, and manage notifications. Value: clearer operations, subject to regulatory requirements and available partners.", stack: ["API", "Transactional system", "Logging"] },
      { title: "Web Vulnerability Scanner", domain: "SECURITY", desc: "Autonomous security audit tool detecting OWASP Top 10 flaws.", stack: ["Python", "Nmap", "Docker"] },
      { title: "Multi-Source ETL Pipeline", domain: "DATA", desc: "Automated collection and cleaning of massive data (social media, CRM).", stack: ["Airflow", "Spark", "AWS"] },
      { title: "Crypto Payment Gateway", domain: "BLOCKCHAIN", desc: "Integration of cryptocurrency payments for e-commerce sites.", stack: ["Web3.js", "Node.js", "Solidity"] },
      { title: "LLM Support Chatbot", domain: "AI / DATA", desc: "Conversational agent based on a fine-tuned model for customer support.", stack: ["OpenAI API", "FastAPI", "Redis"] },
      { title: "Authentication Service", domain: "BACKEND", desc: "Centralized microservice for OAuth2, JWT, and session management.", stack: ["Node.js", "Docker", "Redis"] },
      { title: "E2E Encrypted Messaging", domain: "SECURITY", desc: "End-to-end encrypted communication protocol with key management.", stack: ["Rust", "AES-GCM", "X25519"] },
      { title: "Real-Time Financial Dashboard", domain: "DATA", desc: "Interactive visualization of stock market data via WebSockets.", stack: ["React", "D3.js", "WebSockets"] },
      { title: "Crowdfunding Platform", domain: "BLOCKCHAIN", desc: "Fundraising system with ERC-20 tokens and governance.", stack: ["Solidity", "React", "The Graph"] },
      { title: "Recommendation Engine", domain: "AI / DATA", desc: "System based on vector embeddings to suggest content.", stack: ["PyTorch", "FAISS", "FastAPI"] },
      { title: "Custom Message Broker", domain: "BACKEND", desc: "Ultra-fast asynchronous message queue manager for microservices.", stack: ["Rust", "ZeroMQ", "Docker"] },
      { title: "Application Security Audit", domain: "SECURITY", desc: "In-depth analysis of a legacy API and compliance implementation.", stack: ["Burp Suite", "Python", "OWASP"] },
      { title: "Maintenance Prediction", domain: "DATA", desc: "ML model to anticipate industrial equipment failures (IoT).", stack: ["TensorFlow", "MQTT", "Python"] },
      { title: "Insurance Smart Contract", domain: "BLOCKCHAIN", desc: "Autonomous contract triggering payments upon verified events.", stack: ["Solidity", "Chainlink", "Hardhat"] },
      { title: "AI Code Generator", domain: "AI / DATA", desc: "Tool generating code boilerplate from prompts.", stack: ["GPT-4 API", "LangChain", "Streamlit"] }
    ]
  },
  whyUs: {
    eyebrow: "Why Zala Tech",
    title: "A team committed throughout your project",
    subtitle: "We connect your business goals with technical decisions, from initial analysis through launch and future improvements.",
    items: [
      { title: "Start with the real need", description: "We clarify your goals, users, and constraints before shaping the solution." },
      { title: "Fit the architecture", description: "Technology choices and complexity are matched to your context." },
      { title: "Build in security", description: "Access, data, and risk are considered from the design stage." },
      { title: "Build for the long term", description: "We favor solutions that are understandable, maintainable, and ready to evolve." },
      { title: "Support the launch", description: "Deployment, knowledge transfer, and future improvements are part of the work." }
    ]
  },
  team: {
    eyebrow: "Our team",
    title: "Experts behind every line of code",
    subtitle: "A team of passionate engineers committed to building robust and secure systems.",
    items: [
      { name: "Software Engineer", role: "Software Development", initials: "SE" },
      { name: "Data & AI Engineer", role: "Lead Data / Machine Learning", initials: "DA" },
      { name: "Cybersecurity Expert", role: "Audit & Application Security", initials: "CY" },
      { name: "Blockchain Developer", role: "Smart Contracts / Web3", initials: "BC" },
      { name: "DevOps Engineer", role: "Cloud & Infrastructure", initials: "DO" },
      { name: "Product Designer", role: "UI/UX & User Experience", initials: "UX" }
    ]
  },
  futureProducts: {
    eyebrow: "Our vision",
    title: "What we are building for tomorrow",
    subtitle: "Zala Tech is evolving towards a suite of advanced engineering tools.",
    badge: "In development",
    items: [
      { name: "Zala AI Engine", description: "An internal platform to deploy custom RAG assistants." },
      { name: "Zala Secure Cloud", description: "Sovereign and encrypted cloud infrastructure for businesses." },
      { name: "Zala Audit", description: "An automated application vulnerability analysis tool." },
      { name: "Zala Core", description: "An ultra-fast Rust-based backend micro-framework." },
      { name: "Zala DataFlow", description: "Turnkey ETL solution to connect and analyze your data." },
      { name: "Zala DevKit", description: "A suite of tools to accelerate Web3 application development." }
    ]
  },
  idealClients: {
    eyebrow: "Our target",
    title: "Who are our services for?",
    items: [
      "A startup that needs to scale its infrastructure and integrate AI into its product.",
      "An SME looking to modernize its legacy systems and secure its data.",
      "A company that has experienced security incidents and is seeking a robust audit and overhaul.",
      "A financial institution requiring payment or traceability solutions (Web3).",
      "An organization looking to automate knowledge management via LLMs."
    ]
  },
  testimonials: {
    eyebrow: "Testimonials",
    title: "They trust us",
    items: [
      { quote: "The security audit of our API revealed critical flaws. Zala Tech not only fixed the code but also trained our team on best practices.", author: "CTO", business: "Local Fintech" },
      { quote: "We needed an AI assistant capable of analyzing our confidential contracts. The RAG architecture deployed by Zala Tech is fast, accurate, and secure.", author: "Legal Manager", business: "Law Firm" },
      { quote: "Their mastery of Rust and microservices architecture allowed us to divide our platform's response time by three.", author: "Lead Developer", business: "E-commerce Startup" },
      { quote: "The smart contracts developed for our certification system are robust and passed all audit tests.", author: "Chief Information Officer", business: "Academic Institution" }
    ]
  },
  features: {
    items: [
      { title: "Understand your needs", description: "We start with your goals, processes, and the constraints your teams face." },
      { title: "Design the right solution", description: "We choose an approach and technologies suited to your needs." },
      { title: "Build in security", description: "Application, access, and data protection guide our design choices." },
      { title: "Support through deployment", description: "From design to production, and through the solution’s evolution." }
    ]
  },
  stats: {
    items: [
      { value: 7, suffix: "", label: "Business areas" },
      { value: 1, suffix: "", label: "From analysis to deployment" },
      { value: 4, suffix: "", label: "Design commitments" },
      { value: 3, suffix: "", label: "Audiences supported" }
    ]
  },
  techStack: {
    eyebrow: "Technologies",
    title: "The technologies behind your solutions",
    subtitle: "We select each tool for its role: building applications, organizing data, securing systems, and bringing them into production."
  },
  faq: {
    eyebrow: "FAQ",
    title: "Frequently asked questions",
    subtitle: "Useful information to scope your request, understand our support, and plan next steps.",
    cta: "Discuss your needs",
    items: [
      { q: "What needs can you support?", a: "Our seven areas cover data and BI, AI, software and systems engineering, cybersecurity, Cloud, blockchain, and training. We define the scope together based on your needs." },
      { q: "How do we start a project with ZALATECH?", a: "Tell us your goal, constraints, and stakeholders. We discuss the need, then agree on scope, steps, and a tailored proposal." },
      { q: "How is pricing determined?", a: "Every project is unique: we provide a tailored quote based on scope, complexity and timeline, after analysing your needs." },
      { q: "How are budget and timelines determined?", a: "They depend on scope, integrations, security requirements, and deadlines. After clarifying the need, we provide a detailed proposal; no single price or timeline fits every project." },
      { q: "How is security addressed?", a: "We assess the project context, including data, access profiles, architecture, and risks. Measures and checks are scoped with the project; penetration tests require authorization." },
      { q: "What support is available after delivery?", a: "Support may include deployment, knowledge transfer, maintenance, monitoring, or improvements. We define the arrangements in the proposal to match your needs." },
      { q: "Do you train teams?", a: "Yes. We offer practical training in data and BI, AI, development, cybersecurity, and cryptocurrency basics, including tailored company formats." }
    ]
  },
  ctaBanner: {
    title: "Ready to build your next system?",
    subtitle: "Let's discuss your technical challenges. Whether it's Cloud architecture, AI integration, or API security, we have the expertise.",
    cta: "Start the discussion",
    lineA: "Your vision. Our expertise.",
    lineB: "Endless possibilities.",
    lineC: "Let's build something extraordinary together.",
    talk: "Let's talk"
  },
  contact: {
    eyebrow: "Contact",
    formEyebrow: "By email",
    formTitle: "Tell us what you need",
    formSubtitle: "A few details will help us prepare for our first conversation.",
    title: "Let's discuss your architecture",
    subtitle: "Do you have a complex technical problem to solve or a large-scale project? Write to us or contact us directly on WhatsApp.",
    nameLabel: "FULL NAME",
    namePlaceholder: "Your name",
    nameError: "Please enter your name.",
    phoneLabel: "PHONE",
    phonePlaceholder: "+242 06 000 00 00",
    phoneError: "Please enter a phone number.",
    messageLabel: "YOUR PROJECT",
    messagePlaceholder: "Describe your technical needs...",
    messageError: "Please describe your project.",
    submit: "Send message",
    submitting: "Processing...",
    success: "Message ready to be sent",
    whatsapp: "DIRECT WHATSAPP",
    phone: "PHONE",
    email: "EMAIL"
  },
  footer: {
    desc: "Based in Brazzaville, ZALATECH designs and secures digital solutions for businesses and institutions across data, AI, software, cybersecurity, Cloud, blockchain, and training.",
    navTitle: "Navigation",
    contactTitle: "Contact",
    rights: "All rights reserved.",
    tagline: "Designed with intent. Built with curiosity."
  }
};

export const dictionaries: Record<Lang, typeof fr> = { fr, en };
export type Dict = typeof fr;
