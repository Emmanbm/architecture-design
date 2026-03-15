export interface Service {
  id: number;
  title: string;
  description: string;
}

export const services: Service[] = [
  {
    id: 0,
    title: "Conception",
    description:
      "Création de plans et visualisations 3D pour donner vie à votre projet avant sa réalisation.",
  },
  {
    id: 1,
    title: "Aménagement",
    description:
      "Optimisation de l'espace et choix du mobilier pour un intérieur fonctionnel et harmonieux.",
  },
  {
    id: 2,
    title: "Décoration",
    description:
      "Sélection des matériaux, couleurs et accessoires pour un style unique qui vous ressemble.",
  },
  {
    id: 3,
    title: "Suivi de chantier",
    description:
      "Coordination des artisans et supervision des travaux jusqu'à la livraison finale.",
  },
  {
    id: 4,
    title: "Bureau d'étude en rénovation énergétique",
    description: "-",
  },
  {
    id: 5,
    title: "Développement durable",
    description: "-",
  },
];
