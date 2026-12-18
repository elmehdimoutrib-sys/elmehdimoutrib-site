/* =========================================================
   ASSER SPORT — catalogue
   To add a product: copy one block and change the fields.
   image: path to a photo in store/img/products/ (leave "" to show the drawn placeholder)
   price / oldPrice: in DH (oldPrice "" = no promo)
   category: one of the ids in CATEGORIES
   ========================================================= */

const STORE = {
  name: "Asser Sport",
  whatsapp: "212600000000",            // numéro WhatsApp pour les commandes (sans +)
  phone: "+212 6 00 00 00 00",
  email: "contact@assersport.ma",
  address: "Casablanca, Maroc",
  instagram: "#",
  facebook: "#",
  tiktok: "#",
  freeShippingFrom: 500                // livraison gratuite à partir de (DH)
};

/* Big photos of the page (athletes, banners). Put the file in store/img/ and write its path.
   Leave "" to show the drawn neon icon instead. */
const IMAGES = {
  hero1: { image: "img/photos/hero1.jpg", icon: "shoe"   },   // grande photo du slide 1
  hero2: { image: "img/photos/hero2.jpg", icon: "jersey" },   // slide 2
  hero3: { image: "img/photos/hero3.jpg", icon: "ball"   },   // slide 3
  perf1: { image: "img/photos/perf1.jpg", icon: "shirt"  },   // section blanche « Bring your performance »
  perf2: { image: "img/photos/perf2.jpg", icon: "shoe"   }    // section verte
};

/* The 4 green/black blocks under the hero */
const TILES = [
  { title: "Collection Homme",  text: "T-shirts, shorts et survêtements pour t'entraîner à fond.", category: "homme",      image: "img/photos/tile-homme.jpg", icon: "shirt"  },
  { title: "Collection Femme",  text: "Leggings, brassières et vestes, confort et style.",         category: "femme",      image: "img/photos/tile-femme.jpg", icon: "bra"    },
  { title: "Chaussures",        text: "Running, crampons et futsal pour tous les terrains.",        category: "chaussures", image: "img/photos/tile-chaussures.jpg", icon: "shoe"   },
  { title: "Maillots",          text: "Les maillots de tes clubs et de ton équipe nationale.",      category: "maillots",   image: "img/photos/tile-maillots.jpg", icon: "jersey" }
];

const CATEGORIES = [
  { id: "homme",       name: "Homme",        icon: "shirt" },
  { id: "femme",       name: "Femme",        icon: "bra"   },
  { id: "enfant",      name: "Enfant",       icon: "kid"   },
  { id: "chaussures",  name: "Chaussures",   icon: "shoe"  },
  { id: "maillots",    name: "Maillots",     icon: "jersey"},
  { id: "equipement",  name: "Équipement",   icon: "ball"  },
  { id: "accessoires", name: "Accessoires",  icon: "bag"   }
];

const PRODUCTS = [
  { id: 1,  name: "T-shirt Training Dry-Fit",   category: "homme",       price: 149, oldPrice: 199, sizes: ["S","M","L","XL","XXL"], colors: ["#111","#1f8a4c","#2b7bc0"], image: "", badge: "Promo",   featured: true },
  { id: 2,  name: "Survêtement Complet Pro",    category: "homme",       price: 449, oldPrice: "",  sizes: ["M","L","XL"],           colors: ["#111","#1d2b4f"],          image: "", badge: "Nouveau", featured: true },
  { id: 3,  name: "Short Running Léger",        category: "homme",       price: 119, oldPrice: "",  sizes: ["S","M","L","XL"],       colors: ["#111","#7a7a7a"],          image: "", badge: "",        featured: false },
  { id: 4,  name: "Legging Sport Taille Haute", category: "femme",       price: 179, oldPrice: 229, sizes: ["XS","S","M","L"],       colors: ["#111","#5b3a6b"],          image: "", badge: "Promo",   featured: true },
  { id: 5,  name: "Brassière Fitness",          category: "femme",       price: 129, oldPrice: "",  sizes: ["XS","S","M","L"],       colors: ["#111","#e46f8b","#1f8a4c"],image: "", badge: "Nouveau", featured: false },
  { id: 6,  name: "Veste Coupe-Vent Femme",     category: "femme",       price: 299, oldPrice: "",  sizes: ["S","M","L"],            colors: ["#2b7bc0","#111"],          image: "", badge: "",        featured: false },
  { id: 7,  name: "Ensemble Foot Enfant",       category: "enfant",      price: 159, oldPrice: 189, sizes: ["6A","8A","10A","12A","14A"], colors: ["#1f8a4c","#2b7bc0"], image: "", badge: "Promo",   featured: true },
  { id: 8,  name: "Survêtement Enfant",         category: "enfant",      price: 229, oldPrice: "",  sizes: ["6A","8A","10A","12A"],  colors: ["#111","#c0392b"],          image: "", badge: "",        featured: false },
  { id: 9,  name: "Chaussures Running Air",     category: "chaussures",  price: 599, oldPrice: 749, sizes: ["39","40","41","42","43","44"], colors: ["#fff","#111"],   image: "", badge: "Promo",   featured: true },
  { id: 10, name: "Crampons Football FG",       category: "chaussures",  price: 499, oldPrice: "",  sizes: ["38","39","40","41","42","43","44"], colors: ["#1f8a4c","#111"], image: "", badge: "Nouveau", featured: true },
  { id: 11, name: "Baskets Futsal Indoor",      category: "chaussures",  price: 389, oldPrice: "",  sizes: ["39","40","41","42","43"], colors: ["#2b7bc0","#fff"],       image: "", badge: "",        featured: false },
  { id: 12, name: "Maillot Club Domicile",      category: "maillots",    price: 249, oldPrice: "",  sizes: ["S","M","L","XL"],       colors: ["#c0392b","#fff"],          image: "", badge: "Nouveau", featured: true },
  { id: 13, name: "Maillot Équipe Nationale",   category: "maillots",    price: 299, oldPrice: 349, sizes: ["S","M","L","XL","XXL"], colors: ["#c0392b","#1f8a4c"],      image: "", badge: "Promo",   featured: true },
  { id: 14, name: "Ballon Match Taille 5",      category: "equipement",  price: 199, oldPrice: "",  sizes: ["5"],                    colors: ["#fff","#2b5fc0"],          image: "img/photos/ball-match.jpg",    badge: "Nouveau", featured: true },
  { id: 21, name: "Ballon Football Classique",  category: "equipement",  price: 129, oldPrice: 159, sizes: ["4","5"],                colors: ["#fff","#111"],             image: "img/photos/ball-classic.jpg",  badge: "Promo",   featured: true },
  { id: 22, name: "Ballon Entraînement Pro",    category: "equipement",  price: 169, oldPrice: "",  sizes: ["5"],                    colors: ["#fff"],                    image: "img/photos/ball-training.jpg", badge: "",        featured: false },
  { id: 23, name: "Ballon Basketball T7",       category: "equipement",  price: 249, oldPrice: "",  sizes: ["7"],                    colors: ["#d86a2b"],                 image: "img/photos/ball-basket.jpg",   badge: "Nouveau", featured: true },
  { id: 15, name: "Gants de Gardien",           category: "equipement",  price: 179, oldPrice: "",  sizes: ["8","9","10"],           colors: ["#111","#1f8a4c"],          image: "", badge: "",        featured: false },
  { id: 16, name: "Haltères Réglables 2×10kg",  category: "equipement",  price: 549, oldPrice: 649, sizes: [],                       colors: ["#111"],                    image: "", badge: "Promo",   featured: false },
  { id: 17, name: "Sac de Sport 40L",           category: "accessoires", price: 189, oldPrice: "",  sizes: [],                       colors: ["#111","#1d2b4f"],          image: "", badge: "",        featured: true },
  { id: 18, name: "Gourde Inox 750ml",          category: "accessoires", price: 89,  oldPrice: "",  sizes: [],                       colors: ["#1f8a4c","#111","#fff"],   image: "", badge: "",        featured: false },
  { id: 19, name: "Casquette Sport",            category: "accessoires", price: 79,  oldPrice: 99,  sizes: [],                       colors: ["#111","#fff"],             image: "", badge: "Promo",   featured: false },
  { id: 20, name: "Chaussettes Pack x3",        category: "accessoires", price: 59,  oldPrice: "",  sizes: ["39-42","43-46"],        colors: ["#fff","#111"],             image: "", badge: "",        featured: false }
];
