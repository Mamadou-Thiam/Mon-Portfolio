import type { LucideIcon } from 'lucide-react';
import { BarChart3, Cable, Laptop, Network, Presentation } from 'lucide-react';
import abnCover from '../assets/abn.png';
import cmasCover from '../assets/cmas.png';
import jumellesCover from '../assets/jumelles.png';
import lominaCover from '../assets/lomina.png';
import ndiouroulCover from '../assets/ndiouroul.png';
import sentechCover from '../assets/sentech.png';
import type { Lang } from './LanguageContext';

export interface NavLink {
  id: string;
  label: string;
}

export interface CvFile {
  label: string;
  hint: string;
  file: string;
  download: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
  note?: string;
}

export type ProjectCategory = 'Applications web' | 'Gestion métier' | 'Cloud & infrastructure';

export interface Project {
  title: string;
  description: string;
  problem: string;
  tags: string[];
  category: ProjectCategory;
  categoryLabel: string;
  context?: string;
  url?: string;
  image?: string;
  highlight?: boolean;
}

export interface Experience {
  title: string;
  company: string;
  type: string;
  period: string;
  location: string;
  tasks: string[];
  current?: boolean;
}

export interface EducationItem {
  title: string;
  institution: string;
  period: string;
  location: string;
  type: string;
}

export interface Certification {
  title: string;
  issuer: string;
  icon: LucideIcon;
}

export interface Testimonial {
  quote: string;
  clientName: string;
  clientTitle: string;
}

export const profile = {
  name: 'Mamadou THIAM',
  firstName: 'Mamadou',
  lastName: 'THIAM',
  email: 'thiammamadou0020@gmail.com',
  phone: '77 468 66 23',
  phoneHref: 'tel:+221774686623',
  phone2: '76 133 32 09',
  phone2Href: 'tel:+221761333209',
  whatsapp: '221761333209',
  whatsappHref: 'https://wa.me/221761333209',
  location: 'Dakar, Sénégal',
  cv: '/Mamadou_THIAM_CV_DEV.pdf',
  linkedin: 'https://www.linkedin.com/in/mamadou-t-309682255/',
  github: 'https://github.com/Mamadou-Thiam',
  avatar: '/assets/momo.jpeg',
};

const fr = {
  navLinks: [
    { id: 'home', label: 'Accueil' },
    { id: 'about', label: 'À propos' },
    { id: 'skills', label: 'Compétences' },
    { id: 'portfolio', label: 'Projets' },
    { id: 'experience', label: 'Expériences' },
    { id: 'blog', label: 'Journal' },
    { id: 'contact', label: 'Contact' },
  ] as NavLink[],
  profileRole: 'Ingénieur Systèmes, Réseaux & Cloud · Développeur Full Stack',
  cvFiles: [
    { label: 'CV Développeur', hint: 'MERN Stack', file: '/Mamadou_THIAM_CV_DEV.pdf', download: 'Mamadou_THIAM_CV_DEV.pdf' },
    { label: 'CV Cloud & DevOps', hint: 'Systèmes, réseaux, infrastructure', file: '/Mamadou_THIAM_CV_DEVOPS.pdf', download: 'Mamadou_THIAM_CV_DEVOPS.pdf' },
  ] as CvFile[],
  skipToContent: 'Aller au contenu',
  nav: {
    ariaLabel: 'Navigation principale',
    homeAria: "Mamadou THIAM — retour à l'accueil",
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    mobileAria: 'Navigation mobile',
    downloadCv: 'Télécharger mon CV',
    lightMode: 'Passer en mode clair',
    darkMode: 'Passer en mode sombre',
    lightModeTitle: 'Mode clair',
    darkModeTitle: 'Mode sombre',
  },
  hero: {
    role1: 'Ingénieur Systèmes, Réseaux & Cloud',
    role2: 'Développeur Full Stack',
    bio: "Je conçois des applications web MERN et je construis l’infrastructure qui les héberge. Instructeur en développement web chez GoMyCode, titulaire d'un Master en Systèmes, Réseaux & Cloud à l’IAM, je mène également des projets freelance à Dakar.",
    ctaProjects: 'Découvrir mes projets',
    ctaCv: 'Télécharger mon CV',
    portraitAlt: 'Portrait de Mamadou THIAM',
    portraitCaption: 'Mamadou Thiam — Dakar',
  },
  about: {
    eyebrow: 'À propos',
    title: ['Trois domaines, ', 'une même exigence', '.'],
    paragraphs: [
      "Je travaille à l’intersection de l’ingénierie systèmes, du développement full stack et de la formation. Trois domaines complémentaires qui me permettent de suivre un projet de l’architecture jusqu’à l’interface utilisateur.",
      "Mon parcours va d’une Licence en Management Informatisé des Organisations à un Master 2 Systèmes, Réseaux et Cloud à l’IAM, en passant par le bootcamp FullStack JavaScript de GoMyCode. J’ai rejoint cet écosystème comme instructeur en développement web en décembre 2024.",
      "Chez Sonatel, j’ai développé le back-office de Wesalo avec React, Redux, Express et MongoDB. En freelance, j’ai livré SenPrix, SUNU DOM, JobSen et plusieurs plateformes métier. J’accorde autant d’attention au code qu’à l’infrastructure qui l’exécute\u00a0: Docker, Proxmox VE, CI/CD et automatisation des déploiements.",
    ],
    domains: [
      { number: '01', title: 'Ingénierie systèmes, réseaux & cloud', text: 'Infrastructure cloud, virtualisation Proxmox VE, Linux et Windows Server, réseaux, sécurité et haute disponibilité.' },
      { number: '02', title: 'Développement Full Stack MERN', text: 'Applications React, Node.js, Express et MongoDB, de la conception de l’interface à la mise en production.' },
      { number: '03', title: 'Formation en développement web', text: 'Instructeur chez GoMyCode : enseignement, encadrement d’apprenants et transmission des bonnes pratiques.' },
    ],
  },
  skills: {
    eyebrow: 'Compétences',
    title: 'Une stack complète, du socle à l’interface',
    subtitle: "Technologies et outils utilisés dans mes projets et missions. Aucune notation arbitraire : ce qui compte, c’est ce que j’ai construit avec.",
    statDomains: 'Domaines',
    statTechnologies: 'Technologies',
    indexLabel: 'Index des domaines',
    domainLabel: 'Domaine',
    skillCount: (n: number) => `${String(n).padStart(2, '0')} technologies`,
    categories: [
      { title: 'Cloud & Infrastructure', note: "Conception d’infrastructures résilientes sur AWS et Azure, du stockage S3 à la haute disponibilité.", skills: ['AWS', 'Azure', 'Amazon S3', 'IAM', 'Haute disponibilité', 'Stockage distribué (Ceph)'] },
      { title: 'Systèmes & Réseaux', note: "Administration Linux et Windows Server, réseaux TCP/IP et supervision avec Zabbix, Nagios et Prometheus.", skills: ['Linux', 'Windows Server', 'TCP/IP', 'Routage & commutation', 'DNS', 'Zabbix', 'Nagios', 'Prometheus'] },
      { title: 'DevOps & Virtualisation', note: 'Conteneurisation, virtualisation et automatisation des déploiements avec Docker, Proxmox VE et la CI/CD.', skills: ['Docker', 'Proxmox VE', 'VMware ESXi', 'Kubernetes', 'Terraform', 'Ansible', 'Jenkins', 'CI/CD'] },
      { title: 'Développement Frontend', note: 'Interfaces React et TypeScript, du composant à l’application complète, avec une attention portée au détail.', skills: ['React.js', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Redux', 'Bootstrap'] },
      { title: 'Développement Backend', note: 'API REST et services Node.js/Express, authentification JWT et persistance MongoDB.', skills: ['Node.js', 'Express.js', 'API REST', 'JWT', 'Python'] },
      { title: 'Bases de données & Outils', note: 'Modélisation SQL et NoSQL, versionnage Git et pilotage des données avec Power BI.', skills: ['MongoDB', 'SQL', 'SQLite', 'Git', 'GitHub', 'GitLab', 'Power BI'] },
    ] as SkillCategory[],
  },
  portfolio: {
    eyebrow: 'Projets',
    title: ['Des réalisations ', 'concrètes'],
    subtitle: "Applications web, outils métier et infrastructures : une sélection de projets menés en freelance, en mission ou en autodidacte.",
    count: (n: number) => `${String(n).padStart(2, '0')} projets référencés`,
    highlightTitle: 'Sélection mise en avant',
    highlightCount: (n: number) => `${String(n).padStart(2, '0')} projets`,
    othersTitle: 'Autres réalisations',
    othersCount: (n: number) => `${String(n).padStart(2, '0')} projets`,
    viewProject: 'Voir le projet',
    viewProjectAria: (title: string) => `Voir ${title} (nouvel onglet)`,
    noDemo: 'Projet sans démonstration publique',
    localProject: 'Projet local',
    coverAlt: (title: string) => `Couverture du projet ${title}`,
    categoryLabels: {
      'Applications web': 'Applications web',
      'Gestion métier': 'Gestion métier',
      'Cloud & infrastructure': 'Cloud & infrastructure',
    } as Record<ProjectCategory, string>,
    highlightedProjectTitles: [
      'ABN Immobilier & Investissement',
      'CMAS — Cabinet Médical Ahmadina Saliou',
      'Ndiouroul Voyage',
      'Jumelles Amar',
      'Lomina Group',
      'SEN TECH',
    ],
    items: [
      { title: 'SenPrix', description: 'Plateforme de surveillance et de comparaison des prix des produits de première nécessité au Sénégal.', problem: 'Comparer les prix et repérer les meilleures offres sur une même place.', tags: ['React.js', 'Node.js', 'MongoDB', 'Docker', 'API REST'], category: 'Applications web' as ProjectCategory, context: 'Projet freelance', url: 'https://senprix-web.onrender.com' },
      { title: 'SUNU DOM', description: "Application de gestion de données d'une pouponnière : suivi des enfants, gestion administrative et rapports.", problem: "Centraliser le suivi des enfants et la gestion administrative d'une pouponnière.", tags: ['React.js', 'Node.js', 'MongoDB'], category: 'Gestion métier' as ProjectCategory, context: 'Projet freelance', url: 'https://sysaccueilmineur-frontend.onrender.com/' },
      { title: 'Wesalo BackOffice', description: 'Back-office de la plateforme Wesalo développé au sein de la DSI/INS/IMOC de Sonatel avec la stack MERN.', problem: "Offrir aux équipes un outil d'administration des contenus, des comptes et des rôles.", tags: ['React.js', 'Redux', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'AWS S3'], category: 'Gestion métier' as ProjectCategory, context: 'Sonatel · Stage 2023 – 2024' },
      { title: 'JobSen', description: "Plateforme de recherche d'emploi connectant candidats et recruteurs au Sénégal.", problem: 'Rapprocher les candidats des offres et simplifier la mise en relation avec les recruteurs.', tags: ['React.js', 'Node.js', 'MongoDB'], category: 'Applications web' as ProjectCategory, context: 'Projet freelance', url: 'https://jobsen-client.onrender.com' },
      { title: 'Jumelles Amar', description: "Site vitrine d'une maison de haute couture à Dakar : créations sur mesure, collections et prise de contact.", problem: "Présenter le savoir-faire de la maison et faciliter la prise de contact en ligne.", tags: ['React.js', 'Web Design', 'SEO'], category: 'Applications web' as ProjectCategory, context: 'Projet freelance', url: 'https://www.jumellesamar.com', image: jumellesCover, highlight: true },
      { title: 'Cluster Proxmox VE, Ceph & Docker', description: 'Infrastructure virtualisée en haute disponibilité : Proxmox VE, stockage distribué Ceph, sauvegardes automatisées et charges conteneurisées avec Docker.', problem: "Éviter le point de défaillance unique et rendre les déploiements reproductibles.", tags: ['Proxmox VE', 'Ceph', 'Docker', 'Terraform', 'Haute disponibilité'], category: 'Cloud & infrastructure' as ProjectCategory, context: 'Projet d’infrastructure' },
      { title: 'CMAS — Cabinet Médical Ahmadina Saliou', description: 'Site vitrine du cabinet : praticiens, consultations, services de santé et prise de rendez-vous.', problem: 'Rendre les informations du cabinet et la prise de contact facilement accessibles.', tags: ['React.js', 'Web Design', 'SEO'], category: 'Applications web' as ProjectCategory, url: 'https://cabinetahmadinasaliou.com', image: cmasCover, highlight: true },
      { title: 'Mounir Digital', description: "Site officiel d'une agence digitale sénégalaise : services, réalisations et prise de contact.", problem: "Donner à l'agence une présence en ligne claire et crédible.", tags: ['React.js', 'Web Design', 'Branding'], category: 'Applications web' as ProjectCategory, url: 'https://www.mounir-digital.com/' },
      { title: 'ABN Immobilier & Investissement', description: "Plateforme immobilière au Sénégal : présentation des biens, investissement et accompagnement à l'achat et à la location.", problem: 'Présenter l’offre immobilière et accompagner les projets d’investissement.', tags: ['React.js', 'Node.js', 'MongoDB'], category: 'Applications web' as ProjectCategory, url: 'https://abn-immo.com/', image: abnCover, highlight: true },
      { title: 'Ndiouroul Voyage', description: "Site d'une agence de voyages et de tourisme : offres, séjours, circuits et réservation en ligne.", problem: 'Présenter les offres et permettre une réservation en ligne.', tags: ['React.js', 'Tourisme', 'Web'], category: 'Applications web' as ProjectCategory, url: 'https://www.ndiouroulvoyage.com/', image: ndiouroulCover, highlight: true },
      { title: 'Lomina Group', description: "Site vitrine de Lomina Group (Lomina International Links) : relations internationales, grands projets d'infrastructure, marinas et développement urbain.", problem: 'Présenter les activités et les projets du groupe avec une navigation claire et un accès direct au contact.', tags: ['React.js', 'Web Design', 'SEO'], category: 'Applications web' as ProjectCategory, context: 'Projet freelance', url: 'https://lomina-group.com/', image: lominaCover, highlight: true },
      { title: 'SEN TECH', description: 'Plateforme éducative pour l’apprentissage en ligne : cours et suivi de progression.', problem: 'Rendre l’apprentissage en ligne accessible et suivre la progression des apprenants.', tags: ['React.js', 'Node.js', 'MongoDB'], category: 'Applications web' as ProjectCategory, url: 'https://sen-tech-frontend.onrender.com/', image: sentechCover, highlight: true },
      { title: 'Portfolio Mame Penda', description: 'Portfolio personnel présentant les compétences et réalisations d’une designer créative.', problem: 'Mettre en valeur un travail créatif dans une interface sobre et lisible.', tags: ['React.js', 'Tailwind CSS', 'Vite'], category: 'Applications web' as ProjectCategory },
      { title: 'Njek', description: 'Logiciel de gestion de stock : inventaires, entrées/sorties et commandes fournisseurs.', problem: 'Suivre les stocks et les mouvements de marchandises sans tableur dispersé.', tags: ['Python', 'SQLite', 'Tkinter'], category: 'Gestion métier' as ProjectCategory },
      { title: 'Serveur FreeNAS', description: "Déploiement d'une solution de stockage réseau (NAS) pour la centralisation et la sécurisation des données.", problem: 'Centraliser les données et mettre en place une sauvegarde réseau fiable.', tags: ['FreeNAS', 'Storage', 'Réseau'], category: 'Cloud & infrastructure' as ProjectCategory },
    ] as Project[],
  },
  experience: {
    eyebrow: 'Parcours',
    title: ['Expériences ', 'professionnelles'],
    subtitle: "Enseignement, développement freelance et mission en entreprise : les contextes dans lesquels je travaille.",
    items: [
      { title: 'Instructeur en développement web', company: 'GoMyCode', type: 'Temps partiel', period: '12/2024 – Présent', location: 'Dakar, Sénégal', current: true, tasks: ['Enseignement des technologies web à travers des cours pratiques et théoriques', 'Encadrement des apprenants et suivi de projets', 'Promotion des bonnes pratiques et des outils modernes'] },
      { title: 'Développeur Full Stack', company: 'Freelance', type: 'Indépendant', period: '01/2024 – Présent', location: 'Dakar, Sénégal', current: true, tasks: ['SenPrix — plateforme de comparaison de prix au Sénégal', 'SUNU DOM — application de gestion de données d’une pouponnière', 'JobSen — plateforme de mise en relation candidats / recruteurs', 'ABN Immobilier & Investissement — plateforme immobilière', 'SEN TECH — plateforme éducative d’apprentissage en ligne', 'Jumelles Amar — site vitrine d’une maison de haute couture', 'API REST avec MongoDB — conception d’APIs robustes et sécurisées', 'Njek — logiciel de gestion de stock'] },
      { title: 'Content Manager & Social Media Manager', company: 'Mamibi Traiteur', type: 'Freelance', period: '2024 – Présent', location: 'Dakar, Sénégal', current: true, tasks: ['Gestion et animation des pages Facebook et TikTok', 'Création de contenus visuels et vidéos promotionnelles', 'Stratégies marketing et interaction avec la communauté'] },
      { title: 'Stagiaire Développeur MERN Stack', company: 'Sonatel (DSI/INS/IMOC)', type: 'Stage', period: '12/2023 – 06/2024', location: 'Dakar, Sénégal', tasks: ['Développement du back-office de la plateforme Wesalo avec la stack MERN', 'Interfaces dynamiques et responsives avec React.js et Redux', 'APIs REST sécurisées avec Express.js et MongoDB', 'Authentification JWT et gestion des rôles utilisateurs', 'Intégration AWS S3 et déploiement via Render'] },
    ] as Experience[],
  },
  education: {
    eyebrow: 'Formation & certifications',
    title: 'Un parcours construit dans la durée',
    subtitle: "Diplômes, bootcamps et certifications qui soutiennent ma pratique de l’infrastructure et du développement.",
    educationTitle: 'Formation',
    certificationsTitle: 'Certifications',
    items: [
      { title: 'Master 2 en Systèmes, Réseaux et Cloud', institution: 'Institut Africain de Management (IAM)', period: '2025', location: 'Dakar, Sénégal', type: 'Master' },
      { title: 'Master 1 en Virtualisation & Cloud Computing', institution: "Institut Supérieur d'Informatique (ISI)", period: '2025', location: 'Dakar, Sénégal', type: 'Master' },
      { title: 'Bootcamp en Analyse de données', institution: 'GoMyCode', period: '2025', location: 'Dakar, Sénégal', type: 'Bootcamp' },
      { title: 'Bootcamp FullStack JavaScript', institution: 'GoMyCode', period: '2023 – 2024', location: 'Dakar, Sénégal', type: 'Bootcamp' },
      { title: 'Licence en Management Informatisé des Organisations', institution: 'Université Iba Der Thiam', period: '2020 – 2023', location: 'Thiès, Sénégal', type: 'Licence' },
      { title: 'Séminaire en Gestion Relation Client', institution: 'Business Communication Center (BCC)', period: '2024', location: 'Dakar, Sénégal', type: 'Séminaire' },
    ] as EducationItem[],
    certifications: [
      { title: 'CCNA : Introduction aux réseaux', issuer: 'Cisco Networking Academy', icon: Network },
      { title: 'CCNA : Commutation, routage et bases du sans-fil', issuer: 'Cisco Networking Academy', icon: Cable },
      { title: 'Formation — Intégration des instructeurs', issuer: 'GoMyCode', icon: Presentation },
      { title: 'Bootcamp Full-Stack JavaScript', issuer: 'GoMyCode', icon: Laptop },
      { title: 'Analyse de données (Power BI)', issuer: 'Microsoft / GoMyCode', icon: BarChart3 },
    ] as Certification[],
  },
  testimonials: {
    eyebrow: 'Retours clients',
    ariaLabel: 'Retours clients',
    title: 'Ce que disent les projets.',
    items: [
      { quote: 'Le nouveau site reflète exactement l’élégance de Jumelles Amar. Mamadou a su mettre en valeur nos créations avec beaucoup de goût, tout en garantissant une expérience rapide et facile à utiliser.', clientName: 'Astou Mbene', clientTitle: 'PDG, Jumelles Amar' },
      { quote: 'Une excellente collaboration. M. THIAM a fait preuve d’une grande rigueur technique et d’une capacité à résoudre les problèmes rapidement.', clientName: 'M. Ndiaye', clientTitle: 'Directeur, SUNU DOM' },
    ] as Testimonial[],
  },
  contact: {
    eyebrow: 'Contact',
    title: ['Parlons de votre ', 'projet'],
    subtitle: 'Un projet, une opportunité ou une question : écrivez-moi, je vous réponds sous 24 à 48 heures.',
    name: 'Nom complet',
    namePlaceholder: 'Votre nom',
    email: 'Email',
    emailPlaceholder: 'vous@email.com',
    subject: 'Sujet',
    subjectPlaceholder: "Ex : développement d'une application web",
    message: 'Message',
    messagePlaceholder: 'Parlez-moi de votre projet...',
    honeypot: 'Ne pas remplir ce champ',
    submit: 'Préparer le message',
    note: "Le formulaire ouvre WhatsApp avec votre message déjà rédigé\u00a0; vous gardez la main sur l’envoi.",
    sent: "Message prêt dans WhatsApp — validez l’envoi dans l’application.",
    signature: ['Mamadou ', 'Thiam'],
    signatureTag: 'Ingénierie système · Développement · Transmission',
  },
  footer: {
    roleSuffix: "Instructeur en développement web et concepteur d’infrastructures cloud basé à Dakar.",
    navTitle: 'Navigation',
    navAria: 'Navigation du pied de page',
    docsTitle: 'Documents',
    rights: (year: number, name: string) => `© ${year} ${name}. Tous droits réservés.`,
    builtWith: 'Conçu et développé avec React, TypeScript et Tailwind CSS.',
    backToTop: 'Retour en haut',
  },
  mobileNav: {
    ariaLabel: 'Navigation par onglets',
  },
  whatsapp: {
    ariaLabel: 'Discuter sur WhatsApp (nouvel onglet)',
    title: 'Discuter sur WhatsApp',
  },
  blog: {
    skipToContent: 'Aller au contenu',
    navAria: 'Navigation du journal',
    homeAria: "Mamadou THIAM — retour à l'accueil",
    home: 'Accueil',
    eyebrow: 'Journal',
    title: ['IA, ', 'développement', ' & DevOps'],
    subtitle: "Articles, retours d'expérience et conseils concrets sur mon métier de développeur full-stack et d'encadrant de projets numériques.",
    all: 'Tous',
    articleCount: (n: number) => `${n} article${n > 1 ? 's' : ''}`,
    readArticle: "Lire l'article",
    readArticleAria: (title: string) => `Lire l'article : ${title}`,
    readTime: (t: string) => `${t} de lecture`,
    footer: (year: number) => `© ${year} Mamadou THIAM — Développeur full-stack`,
    backHome: "Retour à l'accueil",
    lightboxClose: 'Fermer',
    lightboxLabel: 'Photo agrandie',
    lightboxAlt: 'Photo agrandie',
    allArticles: 'Tous les articles',
    video: 'Vidéo du moment',
    gallery: 'Galerie photos',
    zoomPhoto: 'Agrandir la photo',
    eventPhoto: "Photo de l'événement",
    prevArticle: 'Article précédent',
    nextArticle: 'Article suivant',
    readNext: 'À lire ensuite',
  },
  langToggle: {
    label: 'EN',
    ariaLabel: 'Switch to English',
    title: 'English',
  },
};

const en: typeof fr = {
  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'portfolio', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'blog', label: 'Journal' },
    { id: 'contact', label: 'Contact' },
  ],
  profileRole: 'Systems, Networks & Cloud Engineer · Full Stack Developer',
  cvFiles: [
    { label: 'Developer CV', hint: 'MERN Stack', file: '/Mamadou_THIAM_CV_DEV.pdf', download: 'Mamadou_THIAM_CV_DEV.pdf' },
    { label: 'Cloud & DevOps CV', hint: 'Systems, networks, infrastructure', file: '/Mamadou_THIAM_CV_DEVOPS.pdf', download: 'Mamadou_THIAM_CV_DEVOPS.pdf' },
  ],
  skipToContent: 'Skip to content',
  nav: {
    ariaLabel: 'Main navigation',
    homeAria: 'Mamadou THIAM — back to home',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    mobileAria: 'Mobile navigation',
    downloadCv: 'Download my CV',
    lightMode: 'Switch to light mode',
    darkMode: 'Switch to dark mode',
    lightModeTitle: 'Light mode',
    darkModeTitle: 'Dark mode',
  },
  hero: {
    role1: 'Systems, Networks & Cloud Engineer',
    role2: 'Full Stack Developer',
    bio: "I build MERN web applications and the infrastructure that hosts them. A web development instructor at GoMyCode with a Master's degree in Systems, Networks & Cloud from IAM, I also lead freelance projects in Dakar.",
    ctaProjects: 'View my projects',
    ctaCv: 'Download my CV',
    portraitAlt: 'Portrait of Mamadou THIAM',
    portraitCaption: 'Mamadou Thiam — Dakar',
  },
  about: {
    eyebrow: 'About',
    title: ['Three domains, ', 'one standard', '.'],
    paragraphs: [
      "I work at the intersection of systems engineering, full stack development, and training. Three complementary domains that allow me to follow a project from architecture to user interface.",
      "My path goes from a Bachelor's in Computerized Organization Management to a Master's in Systems, Networks & Cloud at IAM, through GoMyCode's FullStack JavaScript bootcamp. I joined that ecosystem as a web development instructor in December 2024.",
      "At Sonatel, I developed the Wesalo back-office with React, Redux, Express, and MongoDB. As a freelancer, I delivered SenPrix, SUNU DOM, JobSen, and several business platforms. I give as much attention to code as to the infrastructure that runs it\u00a0: Docker, Proxmox VE, CI/CD, and deployment automation.",
    ],
    domains: [
      { number: '01', title: 'Systems, Networks & Cloud Engineering', text: 'Cloud infrastructure, Proxmox VE virtualization, Linux and Windows Server, networking, security, and high availability.' },
      { number: '02', title: 'Full Stack MERN Development', text: 'React, Node.js, Express, and MongoDB applications, from interface design to production deployment.' },
      { number: '03', title: 'Web Development Training', text: 'Instructor at GoMyCode: teaching, mentoring learners, and sharing best practices.' },
    ],
  },
  skills: {
    eyebrow: 'Skills',
    title: 'A complete stack, from foundation to interface',
    subtitle: "Technologies and tools used in my projects and assignments. No arbitrary ratings: what matters is what I've built with them.",
    statDomains: 'Domains',
    statTechnologies: 'Technologies',
    indexLabel: 'Domain index',
    domainLabel: 'Domain',
    skillCount: (n: number) => `${String(n).padStart(2, '0')} technologies`,
    categories: [
      { title: 'Cloud & Infrastructure', note: 'Designing resilient infrastructure on AWS and Azure, from S3 storage to high availability.', skills: ['AWS', 'Azure', 'Amazon S3', 'IAM', 'High availability', 'Distributed storage (Ceph)'] },
      { title: 'Systems & Networks', note: 'Linux and Windows Server administration, TCP/IP networking, and monitoring with Zabbix, Nagios, and Prometheus.', skills: ['Linux', 'Windows Server', 'TCP/IP', 'Routing & switching', 'DNS', 'Zabbix', 'Nagios', 'Prometheus'] },
      { title: 'DevOps & Virtualization', note: 'Containerization, virtualization, and deployment automation with Docker, Proxmox VE, and CI/CD.', skills: ['Docker', 'Proxmox VE', 'VMware ESXi', 'Kubernetes', 'Terraform', 'Ansible', 'Jenkins', 'CI/CD'] },
      { title: 'Frontend Development', note: 'React and TypeScript interfaces, from a single component to a complete application, with attention to detail.', skills: ['React.js', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Redux', 'Bootstrap'] },
      { title: 'Backend Development', note: 'REST APIs and Node.js/Express services, JWT authentication, and MongoDB persistence.', skills: ['Node.js', 'Express.js', 'REST API', 'JWT', 'Python'] },
      { title: 'Databases & Tools', note: 'SQL and NoSQL modeling, Git version control, and data reporting with Power BI.', skills: ['MongoDB', 'SQL', 'SQLite', 'Git', 'GitHub', 'GitLab', 'Power BI'] },
    ],
  },
  portfolio: {
    eyebrow: 'Projects',
    title: ['Concrete ', 'achievements'],
    subtitle: 'Web applications, business tools, and infrastructure: a selection of projects delivered as a freelancer, on assignment, or self-driven.',
    count: (n: number) => `${String(n).padStart(2, '0')} referenced projects`,
    highlightTitle: 'Featured selection',
    highlightCount: (n: number) => `${String(n).padStart(2, '0')} projects`,
    othersTitle: 'Other work',
    othersCount: (n: number) => `${String(n).padStart(2, '0')} projects`,
    viewProject: 'View project',
    viewProjectAria: (title: string) => `View ${title} (new tab)`,
    noDemo: 'No public demo available',
    localProject: 'Local project',
    coverAlt: (title: string) => `Cover image for ${title}`,
    categoryLabels: {
      'Applications web': 'Web applications',
      'Gestion métier': 'Business tools',
      'Cloud & infrastructure': 'Cloud & infrastructure',
    } as Record<ProjectCategory, string>,
    highlightedProjectTitles: [
      'ABN Immobilier & Investissement',
      'CMAS — Cabinet Médical Ahmadina Saliou',
      'Ndiouroul Voyage',
      'Jumelles Amar',
      'Lomina Group',
      'SEN TECH',
    ],
    items: [
      { title: 'SenPrix', description: 'A platform for monitoring and comparing prices of essential goods in Senegal.', problem: 'Compare prices and spot the best deals in one place.', tags: ['React.js', 'Node.js', 'MongoDB', 'Docker', 'API REST'], category: 'Applications web' as ProjectCategory, context: 'Freelance project', url: 'https://senprix-web.onrender.com' },
      { title: 'SUNU DOM', description: 'A data management application for a nursery: child tracking, administrative management, and reports.', problem: 'Centralize child tracking and administrative management for a nursery.', tags: ['React.js', 'Node.js', 'MongoDB'], category: 'Gestion métier' as ProjectCategory, context: 'Freelance project', url: 'https://sysaccueilmineur-frontend.onrender.com/' },
      { title: 'Wesalo BackOffice', description: 'Back-office for the Wesalo platform developed within Sonatel DSI/INS/IMOC using the MERN stack.', problem: 'Provide teams with an administration tool for content, accounts, and roles.', tags: ['React.js', 'Redux', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'AWS S3'], category: 'Gestion métier' as ProjectCategory, context: 'Sonatel · Internship 2023 – 2024' },
      { title: 'JobSen', description: 'A job search platform connecting candidates and recruiters in Senegal.', problem: 'Bring candidates closer to job offers and simplify connections with recruiters.', tags: ['React.js', 'Node.js', 'MongoDB'], category: 'Applications web' as ProjectCategory, context: 'Freelance project', url: 'https://jobsen-client.onrender.com' },
      { title: 'Jumelles Amar', description: 'Showcase website for a haute couture house in Dakar: custom creations, collections, and contact.', problem: 'Present the house’s craftsmanship and make online contact easy.', tags: ['React.js', 'Web Design', 'SEO'], category: 'Applications web' as ProjectCategory, context: 'Freelance project', url: 'https://www.jumellesamar.com', image: jumellesCover, highlight: true },
      { title: 'Cluster Proxmox VE, Ceph & Docker', description: 'High-availability virtualized infrastructure: Proxmox VE, Ceph distributed storage, automated backups, and containerized workloads with Docker.', problem: 'Eliminate single points of failure and make deployments reproducible.', tags: ['Proxmox VE', 'Ceph', 'Docker', 'Terraform', 'High availability'], category: 'Cloud & infrastructure' as ProjectCategory, context: 'Infrastructure project' },
      { title: 'CMAS — Cabinet Médical Ahmadina Saliou', description: 'Clinic showcase website: practitioners, consultations, health services, and appointment booking.', problem: 'Make clinic information and contact easily accessible.', tags: ['React.js', 'Web Design', 'SEO'], category: 'Applications web' as ProjectCategory, url: 'https://cabinetahmadinasaliou.com', image: cmasCover, highlight: true },
      { title: 'Mounir Digital', description: 'Official website for a Senegalese digital agency: services, portfolio, and contact.', problem: 'Give the agency a clear and credible online presence.', tags: ['React.js', 'Web Design', 'Branding'], category: 'Applications web' as ProjectCategory, url: 'https://www.mounir-digital.com/' },
      { title: 'ABN Immobilier & Investissement', description: 'Real estate platform in Senegal: property listings, investment, and support for buying and renting.', problem: 'Present real estate offerings and support investment projects.', tags: ['React.js', 'Node.js', 'MongoDB'], category: 'Applications web' as ProjectCategory, url: 'https://abn-immo.com/', image: abnCover, highlight: true },
      { title: 'Ndiouroul Voyage', description: 'Travel and tourism agency website: offers, stays, tours, and online booking.', problem: 'Present offers and enable online booking.', tags: ['React.js', 'Tourism', 'Web'], category: 'Applications web' as ProjectCategory, url: 'https://www.ndiouroulvoyage.com/', image: ndiouroulCover, highlight: true },
      { title: 'Lomina Group', description: 'Showcase website for Lomina Group (Lomina International Links): international relations, major infrastructure projects, marinas, and urban development.', problem: 'Present the group’s activities and projects with clear navigation and direct contact access.', tags: ['React.js', 'Web Design', 'SEO'], category: 'Applications web' as ProjectCategory, context: 'Freelance project', url: 'https://lomina-group.com/', image: lominaCover, highlight: true },
      { title: 'SEN TECH', description: 'Educational platform for online learning: courses and progress tracking.', problem: 'Make online learning accessible and track learner progress.', tags: ['React.js', 'Node.js', 'MongoDB'], category: 'Applications web' as ProjectCategory, url: 'https://sen-tech-frontend.onrender.com/', image: sentechCover, highlight: true },
      { title: 'Portfolio Mame Penda', description: 'Personal portfolio showcasing the skills and work of a creative designer.', problem: 'Highlight creative work in a clean, readable interface.', tags: ['React.js', 'Tailwind CSS', 'Vite'], category: 'Applications web' as ProjectCategory },
      { title: 'Njek', description: 'Inventory management software: stock, inbound/outbound movements, and supplier orders.', problem: 'Track inventory and goods movements without scattered spreadsheets.', tags: ['Python', 'SQLite', 'Tkinter'], category: 'Gestion métier' as ProjectCategory },
      { title: 'Serveur FreeNAS', description: 'Deployment of a network storage (NAS) solution for data centralization and security.', problem: 'Centralize data and set up reliable network backup.', tags: ['FreeNAS', 'Storage', 'Network'], category: 'Cloud & infrastructure' as ProjectCategory },
    ] as Project[],
  },
  experience: {
    eyebrow: 'Career',
    title: ['Professional ', 'experience'],
    subtitle: 'Teaching, freelance development, and corporate assignments: the contexts I work in.',
    items: [
      { title: 'Web Development Instructor', company: 'GoMyCode', type: 'Part-time', period: '12/2024 – Present', location: 'Dakar, Senegal', current: true, tasks: ['Teaching web technologies through practical and theoretical courses', 'Mentoring learners and project follow-up', 'Promoting best practices and modern tools'] },
      { title: 'Full Stack Developer', company: 'Freelance', type: 'Independent', period: '01/2024 – Present', location: 'Dakar, Senegal', current: true, tasks: ['SenPrix — price comparison platform in Senegal', 'SUNU DOM — nursery data management application', 'JobSen — candidate / recruiter matching platform', 'ABN Immobilier & Investissement — real estate platform', 'SEN TECH — online learning educational platform', 'Jumelles Amar — haute couture house showcase website', 'REST APIs with MongoDB — robust and secure API design', 'Njek — inventory management software'] },
      { title: 'Content Manager & Social Media Manager', company: 'Mamibi Traiteur', type: 'Freelance', period: '2024 – Present', location: 'Dakar, Senegal', current: true, tasks: ['Managing and animating Facebook and TikTok pages', 'Creating visual content and promotional videos', 'Marketing strategies and community engagement'] },
      { title: 'MERN Stack Developer Intern', company: 'Sonatel (DSI/INS/IMOC)', type: 'Internship', period: '12/2023 – 06/2024', location: 'Dakar, Senegal', tasks: ['Developed the Wesalo platform back-office using the MERN stack', 'Dynamic and responsive interfaces with React.js and Redux', 'Secure REST APIs with Express.js and MongoDB', 'JWT authentication and user role management', 'AWS S3 integration and deployment via Render'] },
    ] as Experience[],
  },
  education: {
    eyebrow: 'Education & certifications',
    title: 'A path built over time',
    subtitle: 'Degrees, bootcamps, and certifications that support my infrastructure and development practice.',
    educationTitle: 'Education',
    certificationsTitle: 'Certifications',
    items: [
      { title: 'Master 2 in Systems, Networks & Cloud', institution: 'Institut Africain de Management (IAM)', period: '2025', location: 'Dakar, Senegal', type: 'Master' },
      { title: 'Master 1 in Virtualization & Cloud Computing', institution: "Institut Supérieur d'Informatique (ISI)", period: '2025', location: 'Dakar, Senegal', type: 'Master' },
      { title: 'Data Analysis Bootcamp', institution: 'GoMyCode', period: '2025', location: 'Dakar, Senegal', type: 'Bootcamp' },
      { title: 'FullStack JavaScript Bootcamp', institution: 'GoMyCode', period: '2023 – 2024', location: 'Dakar, Senegal', type: 'Bootcamp' },
      { title: "Bachelor's in Computerized Organization Management", institution: 'Université Iba Der Thiam', period: '2020 – 2023', location: 'Thiès, Senegal', type: "Bachelor's" },
      { title: 'Customer Relationship Management Seminar', institution: 'Business Communication Center (BCC)', period: '2024', location: 'Dakar, Senegal', type: 'Seminar' },
    ] as EducationItem[],
    certifications: [
      { title: 'CCNA: Introduction to Networks', issuer: 'Cisco Networking Academy', icon: Network },
      { title: 'CCNA: Switching, Routing, and Wireless Essentials', issuer: 'Cisco Networking Academy', icon: Cable },
      { title: 'Training — Instructor Onboarding', issuer: 'GoMyCode', icon: Presentation },
      { title: 'Full-Stack JavaScript Bootcamp', issuer: 'GoMyCode', icon: Laptop },
      { title: 'Data Analysis (Power BI)', issuer: 'Microsoft / GoMyCode', icon: BarChart3 },
    ] as Certification[],
  },
  testimonials: {
    eyebrow: 'Client feedback',
    ariaLabel: 'Client feedback',
    title: 'What the projects say.',
    items: [
      { quote: 'The new website perfectly reflects the elegance of Jumelles Amar. Mamadou showcased our creations with great taste while ensuring a fast and easy-to-use experience.', clientName: 'Astou Mbene', clientTitle: 'CEO, Jumelles Amar' },
      { quote: 'An excellent collaboration. Mr. THIAM demonstrated great technical rigor and an ability to solve problems quickly.', clientName: 'M. Ndiaye', clientTitle: 'Director, SUNU DOM' },
    ] as Testimonial[],
  },
  contact: {
    eyebrow: 'Contact',
    title: ["Let's talk about your ", 'project'],
    subtitle: "A project, an opportunity, or a question: write to me, I'll get back to you within 24 to 48 hours.",
    name: 'Full name',
    namePlaceholder: 'Your name',
    email: 'Email',
    emailPlaceholder: 'you@email.com',
    subject: 'Subject',
    subjectPlaceholder: 'E.g.: web application development',
    message: 'Message',
    messagePlaceholder: 'Tell me about your project...',
    honeypot: 'Do not fill in this field',
    submit: 'Prepare message',
    note: 'The form opens WhatsApp with your message already drafted; you stay in control of sending it.',
    sent: 'Message ready in WhatsApp — confirm sending in the app.',
    signature: ['Mamadou ', 'Thiam'],
    signatureTag: 'Systems Engineering · Development · Teaching',
  },
  footer: {
    roleSuffix: 'Web development instructor and cloud infrastructure designer based in Dakar.',
    navTitle: 'Navigation',
    navAria: 'Footer navigation',
    docsTitle: 'Documents',
    rights: (year: number, name: string) => `© ${year} ${name}. All rights reserved.`,
    builtWith: 'Designed and built with React, TypeScript, and Tailwind CSS.',
    backToTop: 'Back to top',
  },
  mobileNav: {
    ariaLabel: 'Tab navigation',
  },
  whatsapp: {
    ariaLabel: 'Chat on WhatsApp (new tab)',
    title: 'Chat on WhatsApp',
  },
  blog: {
    skipToContent: 'Skip to content',
    navAria: 'Journal navigation',
    homeAria: 'Mamadou THIAM — back to home',
    home: 'Home',
    eyebrow: 'Journal',
    title: ['AI, ', 'development', ' & DevOps'],
    subtitle: 'Articles, experience reports, and practical advice from my work as a full-stack developer and digital project mentor.',
    all: 'All',
    articleCount: (n: number) => `${n} article${n > 1 ? 's' : ''}`,
    readArticle: 'Read article',
    readArticleAria: (title: string) => `Read article: ${title}`,
    readTime: (t: string) => `${t} read`,
    footer: (year: number) => `© ${year} Mamadou THIAM — Full-stack developer`,
    backHome: 'Back to home',
    lightboxClose: 'Close',
    lightboxLabel: 'Enlarged photo',
    lightboxAlt: 'Enlarged photo',
    allArticles: 'All articles',
    video: 'Video moment',
    gallery: 'Photo gallery',
    zoomPhoto: 'Enlarge photo',
    eventPhoto: 'Event photo',
    prevArticle: 'Previous article',
    nextArticle: 'Next article',
    readNext: 'Read next',
  },
  langToggle: {
    label: 'FR',
    ariaLabel: 'Passer en français',
    title: 'Français',
  },
};

export type Translations = typeof fr;

export function getTranslations(lang: Lang): Translations {
  return lang === 'fr' ? fr : en;
}
