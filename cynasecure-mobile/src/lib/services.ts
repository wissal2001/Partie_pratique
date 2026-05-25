// src/lib/services.ts - Données mockées des 7 services CYNA

export interface Service {
  id: string;
  name: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  price: number;
  priceYearly: number;
  badge?: 'Populaire' | 'Best-seller' | 'Enterprise';
  features: string[];
}

export interface Category {
  id: string;
  name: string;
  description: string;
  serviceCount: number;
  icon: string; // Nom de l'icône Lucide
}

export const CATEGORIES: Category[] = [
  {
    id: 'soc',
    name: 'SOC Managé',
    description: 'Centre opérationnel de sécurité 24/7 avec surveillance proactive.',
    serviceCount: 4,
    icon: 'Shield',
  },
  {
    id: 'edr',
    name: 'EDR / Endpoint',
    description: 'Détection et réponse sur les endpoints avec analyse comportementale.',
    serviceCount: 5,
    icon: 'Monitor',
  },
  {
    id: 'xdr',
    name: 'XDR Étendu',
    description: "Détection et réponse étendues sur l'ensemble de votre infrastructure.",
    serviceCount: 3,
    icon: 'Network',
  },
  {
    id: 'cloud',
    name: 'Cloud Security',
    description: 'Protection complète de vos environnements cloud (AWS, Azure, GCP).',
    serviceCount: 4,
    icon: 'Cloud',
  },
  {
    id: 'iam',
    name: 'Identity & Access',
    description: 'Gestion des identités et des accès avec authentification multi-facteurs.',
    serviceCount: 3,
    icon: 'Fingerprint',
  },
];

export const SERVICES: Service[] = [
  {
    id: '1',
    name: 'CynaSOC Essential',
    category: 'SOC Managé',
    shortDescription: 'Surveillance 24/7 et détection des menaces pour les PME.',
    fullDescription:
      "Notre solution SOC d'entrée de gamme offre une surveillance continue de votre infrastructure avec détection automatisée des menaces, alertes en temps réel et rapports mensuels de sécurité. Idéal pour les PME souhaitant un premier niveau de protection managée.",
    price: 890,
    priceYearly: 8900,
    features: [
      'Surveillance 24/7',
      'Détection automatique',
      'Rapports mensuels',
      'Support email',
      "Jusqu'à 100 endpoints",
    ],
  },
  {
    id: '2',
    name: 'CynaSOC Professional',
    category: 'SOC Managé',
    shortDescription: 'SOC complet avec réponse aux incidents et threat hunting.',
    fullDescription:
      "Solution SOC professionnelle combinant surveillance continue, threat hunting avancé et réponse rapide aux incidents. Notre équipe d'experts intervient en moins de 15 minutes en cas d'attaque détectée.",
    price: 2490,
    priceYearly: 24900,
    badge: 'Populaire',
    features: [
      'Surveillance 24/7',
      'Threat hunting',
      'Réponse aux incidents',
      'Support téléphonique prioritaire',
      "Jusqu'à 500 endpoints",
      'Rapports hebdomadaires',
    ],
  },
  {
    id: '3',
    name: 'CynaEDR Protect',
    category: 'EDR / Endpoint',
    shortDescription: 'Protection endpoint nouvelle génération avec IA.',
    fullDescription:
      "EDR de nouvelle génération utilisant l'intelligence artificielle pour détecter les menaces avancées sur vos postes de travail. Protection en temps réel contre les ransomwares et malwares zero-day.",
    price: 12,
    priceYearly: 120,
    features: [
      'Protection IA',
      'Anti-ransomware',
      'Détection comportementale',
      'Console centralisée',
      'Tarif par endpoint',
    ],
  },
  {
    id: '4',
    name: 'CynaEDR Advanced',
    category: 'EDR / Endpoint',
    shortDescription: 'EDR avancé avec investigation et remédiation automatique.',
    fullDescription:
      "Solution EDR avancée combinant détection, investigation forensique et remédiation automatique. Inclut un module d'analyse comportementale poussée et de threat intelligence.",
    price: 24,
    priceYearly: 240,
    badge: 'Best-seller',
    features: [
      'EDR + EPP',
      'Investigation forensique',
      'Remédiation automatique',
      'Threat intelligence',
      'Rollback ransomware',
      'Tarif par endpoint',
    ],
  },
  {
    id: '5',
    name: 'CynaXDR Unified',
    category: 'XDR Étendu',
    shortDescription: 'Plateforme XDR unifiée pour une visibilité totale.',
    fullDescription:
      'Plateforme XDR (Extended Detection and Response) unifiant la sécurité de votre endpoint, réseau, cloud et identité dans une seule console. Visibilité totale et corrélation automatique des événements.',
    price: 4990,
    priceYearly: 49900,
    badge: 'Enterprise',
    features: [
      'Détection multi-vecteurs',
      'Corrélation automatique',
      'Tableau de bord unifié',
      'Réponse automatisée',
      'Intégration SIEM/SOAR',
      'Support 24/7 dédié',
    ],
  },
  {
    id: '6',
    name: 'CynaCloud Guard',
    category: 'Cloud Security',
    shortDescription: 'CSPM et protection des workloads cloud.',
    fullDescription:
      'Solution complète de Cloud Security Posture Management (CSPM) et de protection des workloads cloud. Détecte les misconfigurations et protège vos environnements AWS, Azure et GCP.',
    price: 1290,
    priceYearly: 12900,
    features: [
      'CSPM multi-cloud',
      'Protection workloads',
      'Détection misconfigurations',
      'Compliance automatisée',
      'Support AWS/Azure/GCP',
    ],
  },
  {
    id: '7',
    name: 'CynaID Shield',
    category: 'Identity & Access',
    shortDescription: 'IAM moderne avec MFA et SSO pour entreprises.',
    fullDescription:
      "Solution de gestion des identités et des accès (IAM) moderne incluant l'authentification multi-facteurs (MFA), le Single Sign-On (SSO) et la gestion des privilèges. Compatible avec tous vos SaaS.",
    price: 8,
    priceYearly: 80,
    features: [
      'MFA / 2FA',
      'SSO universel',
      'Gestion des privilèges',
      'Audit des accès',
      'Tarif par utilisateur',
    ],
  },
];

export const STATS = [
  { value: '500+', label: 'Entreprises protégées' },
  { value: '99.9%', label: 'Disponibilité SLA' },
  { value: '24/7', label: 'SOC opérationnel' },
  { value: '<15min', label: 'Temps de réponse' },
];

export const POPULAR_SERVICES_IDS = ['2', '4', '5']; // Professional, Advanced, Unified
