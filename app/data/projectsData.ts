import uuid from "react-uuid";

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  location: string;
  year: number;
  area: string;
  image: string;
  images: string[];
  details: string;
  client: string;
  style: string;
}

export const projects: Project[] = [
  {
    id: "223424c0-bb34-4945-8188-fd3b12c9c6e1",
    title: "Loft Contemporain",
    category: "Résidentiel",
    description:
      "Un loft moderne et lumineux dans le centre de Paris, alliant design contemporain et confort.",
    location: "Paris 11ème",
    year: 2024,
    area: "120 m²",
    image:
      "https://images.unsplash.com/photo-1705321963943-de94bb3f0dd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBpbnRlcmlvciUyMGRlc2lnbiUyMGxpdmluZyUyMHJvb218ZW58MXx8fHwxNzY5NzkwNTgxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    images: [
      "https://images.unsplash.com/photo-1705321963943-de94bb3f0dd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBpbnRlcmlvciUyMGRlc2lnbiUyMGxpdmluZyUyMHJvb218ZW58MXx8fHwxNzY5NzkwNTgxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1620086464194-5127366b51ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBraXRjaGVuJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzY5ODc1MDYwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1535049752-3baf525dd015?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwYmVkcm9vbSUyMGludGVyaW9yfGVufDF8fHx8MTc2OTgzOTA3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    details:
      "Ce projet de rénovation complète a transformé un ancien entrepôt en un espace de vie moderne et fonctionnel. L'utilisation de matériaux nobles comme le bois et le béton ciré crée une atmosphère chaleureuse et contemporaine. Les grandes baies vitrées apportent une luminosité naturelle exceptionnelle.",
    client: "Privé",
    style: "Minimaliste",
  },
  {
    id: "3416fee2-1c5e-4615-9531-9a5a3e82f33b",
    title: "Suite Minimaliste",
    category: "Résidentiel",
    description:
      "Une chambre épurée où la simplicité rencontre l'élégance dans un espace zen et apaisant.",
    location: "Lyon 6ème",
    year: 2024,
    area: "45 m²",
    image:
      "https://images.unsplash.com/photo-1535049752-3baf525dd015?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwYmVkcm9vbSUyMGludGVyaW9yfGVufDF8fHx8MTc2OTgzOTA3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    images: [
      "https://images.unsplash.com/photo-1535049752-3baf525dd015?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwYmVkcm9vbSUyMGludGVyaW9yfGVufDF8fHx8MTc2OTgzOTA3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1758548157466-7c454382035a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwYmF0aHJvb20lMjBkZXNpZ258ZW58MXx8fHwxNzY5ODYxNTE0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    details:
      "Un design minimaliste qui privilégie les lignes pures et les matériaux naturels. Chaque élément a été soigneusement sélectionné pour créer un environnement propice à la détente et au repos.",
    client: "Privé",
    style: "Moderne",
  },
  {
    id: "031bca4b-743b-4156-a265-20e737554bbe",
    title: "Cuisine Luxe",
    category: "Résidentiel",
    description:
      "Une cuisine haut de gamme alliant esthétique raffinée et fonctionnalité optimale.",
    location: "Bordeaux",
    year: 2023,
    area: "35 m²",
    image:
      "https://images.unsplash.com/photo-1620086464194-5127366b51ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBraXRjaGVuJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzY5ODc1MDYwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    images: [
      "https://images.unsplash.com/photo-1620086464194-5127366b51ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBraXRjaGVuJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzY5ODc1MDYwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    details:
      "Des matériaux nobles comme le marbre et l'acier inoxydable créent une ambiance luxueuse. L'îlot central devient le point focal de cette cuisine moderne.",
    client: "Privé",
    style: "Contemporain",
  },
  {
    id: "d916c1b9-4b28-452e-ad20-257053ad1eae",
    title: "Bureau Moderne",
    category: "Commercial",
    description:
      "Un espace de travail contemporain favorisant la créativité et la collaboration.",
    location: "La Défense",
    year: 2023,
    area: "200 m²",
    image:
      "https://images.unsplash.com/photo-1703355685639-d558d1b0f63e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBvZmZpY2UlMjBpbnRlcmlvcnxlbnwxfHx8fDE3Njk4NzUwNjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    images: [
      "https://images.unsplash.com/photo-1703355685639-d558d1b0f63e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBvZmZpY2UlMjBpbnRlcmlvcnxlbnwxfHx8fDE3Njk4NzUwNjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1747992021633-762a63985d01?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnRlcmlvciUyMGRlc2lnbmVyJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2OTg2OTU2OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    details:
      "Un design ouvert qui encourage les échanges tout en offrant des espaces de concentration. L'utilisation de plantes et de lumière naturelle crée un environnement de travail agréable.",
    client: "Startup Tech",
    style: "Moderne",
  },
  {
    id: "d1f03c94-ffbf-4e40-9d1b-dc5ad46c393d",
    title: "Salle de Bain Élégante",
    category: "Résidentiel",
    description: "Un spa privé où sophistication et relaxation se rencontrent.",
    location: "Marseille",
    year: 2024,
    area: "25 m²",
    image:
      "https://images.unsplash.com/photo-1758548157466-7c454382035a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwYmF0aHJvb20lMjBkZXNpZ258ZW58MXx8fHwxNzY5ODYxNTE0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    images: [
      "https://images.unsplash.com/photo-1758548157466-7c454382035a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwYmF0aHJvb20lMjBkZXNpZ258ZW58MXx8fHwxNzY5ODYxNTE0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    details:
      "Un espace qui transforme la routine quotidienne en moment de détente. Les matériaux haut de gamme et l'éclairage ambiant créent une atmosphère apaisante.",
    client: "Privé",
    style: "Minimaliste",
  },
  {
    id: "0d32e9ef-bc8a-41d6-ac78-7eaa8b72bd38",
    title: "Restaurant Cosy",
    category: "Commercial",
    description:
      "Un restaurant chaleureux qui invite à la convivialité et au plaisir gastronomique.",
    location: "Nice",
    year: 2023,
    area: "150 m²",
    image:
      "https://images.unsplash.com/photo-1567600175325-3573c56bee05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwcmVzdGF1cmFudCUyMGludGVyaW9yfGVufDF8fHx8MTc2OTc5NzY2MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    images: [
      "https://images.unsplash.com/photo-1567600175325-3573c56bee05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwcmVzdGF1cmFudCUyMGludGVyaW9yfGVufDF8fHx8MTc2OTc5NzY2MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ],
    details:
      "Un design qui allie chaleur du bois et élégance contemporaine. L'éclairage tamisé et les matériaux naturels créent une ambiance intime et accueillante.",
    client: "Restaurant Le Gourmet",
    style: "Moderne",
  },
  {
    id: "b05bef5e-4489-414f-8b9c-063b948c1bf3",
    title: "Cuisine Traditionnelle",
    category: "Public",
    description: "Cuisine traditionnelle avec belles couleurs.",
    location: "Nice",
    year: 2026,
    area: "18 m²",
    image:
      "https://cdn.consobrico.com/wp-content/uploads/2016/08/cuisine-traditionnelle-style-campagnard-2.jpg",
    images: [
      "https://cdn.consobrico.com/wp-content/uploads/2016/08/cuisine-traditionnelle-style-campagnard-2.jpg",
    ],
    details:
      "Un design qui allie chaleur du bois et élégance contemporaine. L'éclairage tamisé et les matériaux naturels créent une ambiance intime et accueillante.",
    client: "Privé",
    style: "Traditionnel",
  },
  {
    id: "9f1c3d7a-6b52-4e8a-9f41-2c6d8b7a5e13",
    title: "Restaurant Atelier",
    category: "Restaurant",
    description:
      "Restaurant au style industriel mêlant métal brut, briques apparentes et éclairages suspendus.",
    location: "Paris",
    year: 2025,
    area: "120 m²",
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9",
    images: [
      "https://images.unsplash.com/photo-1552566626-52f8b828add9",
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
      "https://images.unsplash.com/photo-1559339352-11d035aa65de",
    ],
    details:
      "Ce restaurant s’inspire de l’esthétique des anciens ateliers urbains. Les murs en briques apparentes, les structures métalliques noires et les luminaires industriels créent une atmosphère chaleureuse et authentique. Les grandes tables en bois massif favorisent la convivialité tandis que les suspensions en acier rythment l’espace.",
    client: "Privé",
    style: "Industriel",
  },
  {
    id: "4b2d9e6f-8a31-4c7f-b5a2-1e9d6c3f7b84",
    title: "Salon Classique",
    category: "Résidentiel",
    description:
      "Salon élégant au style classique avec moulures, tons neutres et mobilier intemporel.",
    location: "Bordeaux",
    year: 2024,
    area: "32 m²",
    image: "https://images.unsplash.com/photo-1618220179428-22790b461013",
    images: [
      "https://images.unsplash.com/photo-1618220179428-22790b461013",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d",
    ],
    details:
      "Ce salon s’inspire des intérieurs classiques revisités avec subtilité. Les moulures murales, les teintes douces et les matières nobles comme le bois et le velours créent une atmosphère raffinée. Le mobilier aux lignes intemporelles et l’éclairage chaleureux apportent équilibre et élégance à l’espace.",
    client: "Privé",
    style: "Classique",
  },
];
