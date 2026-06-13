export interface Listing {
  id: number;
  title: string;
  price: number;
  location: string;
  distance: string;
  rating: number;
  reviews: number;
  image: string;
  category: string;
  seller: string;
  verified: boolean;
  featured: boolean;
}

export interface Category {
  id: number;
  name: string;
  count: number;
  image: string;
  color: string;
}

export interface Review {
  id: number;
  author: string;
  avatar: string;
  rating: number;
  text: string;
  listing: string;
  date: string;
}

export interface Stat {
  label: string;
  value: string;
  suffix: string;
}

export const stats: Stat[] = [
  { label: "Annonces actives", value: "128", suffix: "K+" },
  { label: "Utilisateurs", value: "2.4", suffix: "M" },
  { label: "Transactions", value: "890", suffix: "K" },
  { label: "Villes couvertes", value: "350", suffix: "+" },
];

export const categories: Category[] = [
  {
    id: 1,
    name: "Électronique",
    count: 12400,
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600&q=80",
    color: "#E60023",
  },
  {
    id: 2,
    name: "Mode",
    count: 8900,
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&q=80",
    color: "#FF6F00",
  },
  {
    id: 3,
    name: "Maison",
    count: 6700,
    image: "https://images.unsplash.com/photo-1555041469-a586c36ea9bc?w=600&q=80",
    color: "#4CAF50",
  },
  {
    id: 4,
    name: "Véhicules",
    count: 3200,
    image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600&q=80",
    color: "#000000",
  },
  {
    id: 5,
    name: "Loisirs",
    count: 5400,
    image: "https://images.unsplash.com/photo-1511379938549-c1f69419868d?w=600&q=80",
    color: "#FFC0CB",
  },
  {
    id: 6,
    name: "Immobilier",
    count: 2100,
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&q=80",
    color: "#E60023",
  },
];

export const listings: Listing[] = [
  {
    id: 1,
    title: "iPhone 15 Pro Max 256 Go",
    price: 1099,
    location: "Paris 11e",
    distance: "1.2 km",
    rating: 4.9,
    reviews: 47,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80",
    category: "Électronique",
    seller: "Marie L.",
    verified: true,
    featured: true,
  },
  {
    id: 2,
    title: "Vélo électrique Cowboy 4",
    price: 1890,
    location: "Lyon 3e",
    distance: "3.5 km",
    rating: 4.7,
    reviews: 23,
    image: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=800&q=80",
    category: "Véhicules",
    seller: "Thomas B.",
    verified: true,
    featured: true,
  },
  {
    id: 3,
    title: "Canapé scandinave 3 places",
    price: 650,
    location: "Bordeaux",
    distance: "0.8 km",
    rating: 4.8,
    reviews: 31,
    image: "https://images.unsplash.com/photo-1555041469-a586c36ea9bc?w=800&q=80",
    category: "Maison",
    seller: "Sophie M.",
    verified: true,
    featured: false,
  },
  {
    id: 4,
    title: "Montre automatique Seiko",
    price: 320,
    location: "Marseille",
    distance: "5.1 km",
    rating: 5.0,
    reviews: 18,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
    category: "Mode",
    seller: "Lucas D.",
    verified: true,
    featured: true,
  },
  {
    id: 5,
    title: "Studio lumineux centre-ville",
    price: 145000,
    location: "Nantes",
    distance: "2.3 km",
    rating: 4.6,
    reviews: 12,
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
    category: "Immobilier",
    seller: "Agence Horizon",
    verified: true,
    featured: false,
  },
  {
    id: 6,
    title: "Guitare Fender Stratocaster",
    price: 780,
    location: "Toulouse",
    distance: "4.7 km",
    rating: 4.9,
    reviews: 29,
    image: "https://images.unsplash.com/photo-1511379938549-c1f69419868d?w=800&q=80",
    category: "Loisirs",
    seller: "Antoine R.",
    verified: false,
    featured: true,
  },
];

export const reviews: Review[] = [
  {
    id: 1,
    author: "Camille P.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
    rating: 5,
    text: "Transaction ultra fluide, paiement sécurisé et vendeur réactif. La géolocalisation m'a permis de trouver un article à deux pas de chez moi.",
    listing: "iPhone 15 Pro Max",
    date: "Il y a 3 jours",
  },
  {
    id: 2,
    author: "Julien M.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
    rating: 5,
    text: "MarketPlace a révolutionné ma façon de vendre. Les avis et la messagerie intégrée inspirent confiance aux acheteurs.",
    listing: "Vélo électrique",
    date: "Il y a 1 semaine",
  },
  {
    id: 3,
    author: "Émilie S.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80",
    rating: 4,
    text: "Interface magnifique et intuitive. J'ai publié mon annonce en moins de 2 minutes. Le système de commission est transparent.",
    listing: "Canapé scandinave",
    date: "Il y a 2 semaines",
  },
];

export const navLinks = [
  { label: "Accueil", href: "#accueil" },
  { label: "Catégories", href: "#categories" },
  { label: "Annonces", href: "#annonces" },
  { label: "Paiement", href: "#paiement" },
  { label: "Avis", href: "#avis" },
];

export const howItWorks = [
  {
    step: 1,
    title: "Publiez votre annonce",
    description: "Créez votre compte et mettez en ligne votre article en quelques clics avec photos et description.",
  },
  {
    step: 2,
    title: "Trouvez des acheteurs",
    description: "La géolocalisation et la recherche avancée connectent votre annonce aux bonnes personnes, près de chez vous.",
  },
  {
    step: 3,
    title: "Payez en toute sécurité",
    description: "Transactions protégées via Stripe ou PayPal avec gestion automatique des commissions.",
  },
  {
    step: 4,
    title: "Échangez et évaluez",
    description: "Messagerie interne sécurisée et système d'avis pour bâtir une communauté de confiance.",
  },
];
