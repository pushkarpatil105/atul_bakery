export interface Product {
  id: string;
  slug: string;
  title: string;
  images: string[];
  price: number;
  category: string;
  weight: string;
  flavour: string;
  dietary: string[];
  description: string;
  featured: boolean;
}

export const products: Product[] = [
  // ─── Wedding Cakes ───────────────────────────────────────
  {
    id: "wc-1",
    slug: "royal-white-wedding-cake",
    title: "Royal White Wedding Cake",
    images: [
      "https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?w=600&h=600&fit=crop",
    ],
    price: 4500,
    category: "Wedding Cake",
    weight: "2 kg+",
    flavour: "Vanilla",
    dietary: ["Eggless"],
    description:
      "An elegant multi-tiered white wedding cake adorned with delicate sugar flowers and pearl accents. Perfect for your dream wedding celebration.",
    featured: true,
  },
  {
    id: "wc-2",
    slug: "golden-anniversary-tier",
    title: "Golden Anniversary Tier",
    images: [
      "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?w=600&h=600&fit=crop",
    ],
    price: 5500,
    category: "Wedding Cake",
    weight: "2 kg+",
    flavour: "Butterscotch",
    dietary: [],
    description:
      "A luxurious three-tier cake with golden fondant accents and handcrafted sugar roses. The butterscotch layers melt in your mouth.",
    featured: false,
  },
  {
    id: "wc-3",
    slug: "floral-garden-wedding",
    title: "Floral Garden Wedding Cake",
    images: [
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600&h=600&fit=crop",
    ],
    price: 6000,
    category: "Wedding Cake",
    weight: "2 kg+",
    flavour: "Red Velvet",
    dietary: [],
    description:
      "A stunning garden-themed wedding cake with cascading fresh flowers and red velvet layers. A showstopper for your reception.",
    featured: true,
  },

  // ─── Birthday Cakes ──────────────────────────────────────
  {
    id: "bc-1",
    slug: "chocolate-dream-birthday",
    title: "Chocolate Dream Birthday Cake",
    images: [
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=600&h=600&fit=crop",
    ],
    price: 1200,
    category: "Birthday Cake",
    weight: "1 kg",
    flavour: "Chocolate",
    dietary: [],
    description:
      "A rich, decadent chocolate cake with layers of ganache and topped with chocolate shavings. Every chocoholic's dream come true.",
    featured: true,
  },
  {
    id: "bc-2",
    slug: "rainbow-sprinkle-celebration",
    title: "Rainbow Sprinkle Celebration",
    images: [
      "https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=600&h=600&fit=crop",
    ],
    price: 999,
    category: "Birthday Cake",
    weight: "1 kg",
    flavour: "Vanilla",
    dietary: ["Eggless"],
    description:
      "A vibrant vanilla cake bursting with rainbow sprinkles inside and out. Kids and adults alike love this joyful creation.",
    featured: true,
  },
  {
    id: "bc-3",
    slug: "red-velvet-birthday-bliss",
    title: "Red Velvet Birthday Bliss",
    images: [
      "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=600&h=600&fit=crop",
    ],
    price: 1400,
    category: "Birthday Cake",
    weight: "1.5 kg",
    flavour: "Red Velvet",
    dietary: [],
    description:
      "Luxurious red velvet layers with cream cheese frosting, decorated with white chocolate curls. A birthday favourite.",
    featured: false,
  },
  {
    id: "bc-4",
    slug: "butterscotch-crunch-cake",
    title: "Butterscotch Crunch Cake",
    images: [
      "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=600&h=600&fit=crop",
    ],
    price: 1100,
    category: "Birthday Cake",
    weight: "1 kg",
    flavour: "Butterscotch",
    dietary: ["Eggless"],
    description:
      "Smooth butterscotch sponge with crunchy caramel praline layers. An eggless delight that doesn't compromise on taste.",
    featured: false,
  },

  // ─── Anniversary Cakes ───────────────────────────────────
  {
    id: "ac-1",
    slug: "heart-shaped-love-cake",
    title: "Heart-Shaped Love Cake",
    images: [
      "https://images.unsplash.com/photo-1562440499-64c9a111f713?w=600&h=600&fit=crop",
    ],
    price: 1800,
    category: "Anniversary Cake",
    weight: "1.5 kg",
    flavour: "Red Velvet",
    dietary: [],
    description:
      "Express your love with this heart-shaped red velvet masterpiece. Finished with rosettes and edible gold dust.",
    featured: true,
  },
  {
    id: "ac-2",
    slug: "elegant-rose-anniversary",
    title: "Elegant Rose Anniversary Cake",
    images: [
      "https://images.unsplash.com/photo-1557979619-445218f326b9?w=600&h=600&fit=crop",
    ],
    price: 2200,
    category: "Anniversary Cake",
    weight: "1.5 kg",
    flavour: "Chocolate",
    dietary: ["Eggless"],
    description:
      "A sophisticated chocolate cake topped with handmade fondant roses and elegant piping. Perfect for milestone anniversaries.",
    featured: false,
  },
  {
    id: "ac-3",
    slug: "fruit-paradise-anniversary",
    title: "Fruit Paradise Anniversary",
    images: [
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&h=600&fit=crop",
    ],
    price: 1600,
    category: "Anniversary Cake",
    weight: "1 kg",
    flavour: "Fruit",
    dietary: ["Eggless", "Vegan"],
    description:
      "A light and refreshing fruit cake loaded with seasonal fresh fruits and a light whipped cream topping. Naturally sweet.",
    featured: false,
  },

  // ─── Photo Cakes ─────────────────────────────────────────
  {
    id: "pc-1",
    slug: "custom-photo-print-cake",
    title: "Custom Photo Print Cake",
    images: [
      "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?w=600&h=600&fit=crop",
    ],
    price: 1500,
    category: "Photo Cake",
    weight: "1 kg",
    flavour: "Vanilla",
    dietary: ["Eggless"],
    description:
      "Upload your favourite photo and we'll print it on a delicious vanilla cake using edible ink. Perfect for personalized celebrations.",
    featured: true,
  },
  {
    id: "pc-2",
    slug: "chocolate-photo-delight",
    title: "Chocolate Photo Delight",
    images: [
      "https://images.unsplash.com/photo-1602351447937-745cb720612f?w=600&h=600&fit=crop",
    ],
    price: 1600,
    category: "Photo Cake",
    weight: "1 kg",
    flavour: "Chocolate",
    dietary: [],
    description:
      "Your cherished memories on a rich chocolate base. The edible photo sits atop layers of chocolate ganache.",
    featured: false,
  },
  {
    id: "pc-3",
    slug: "kids-cartoon-photo-cake",
    title: "Kids Cartoon Photo Cake",
    images: [
      "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=600&h=600&fit=crop",
    ],
    price: 1300,
    category: "Photo Cake",
    weight: "0.5 kg",
    flavour: "Butterscotch",
    dietary: ["Eggless"],
    description:
      "A fun butterscotch cake with cartoon character photo printing. Little ones will be thrilled!",
    featured: false,
  },

  // ─── Cookies ─────────────────────────────────────────────
  {
    id: "ck-1",
    slug: "classic-butter-cookies",
    title: "Classic Butter Cookies Box",
    images: [
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600&h=600&fit=crop",
    ],
    price: 350,
    category: "Cookies",
    weight: "0.5 kg",
    flavour: "Vanilla",
    dietary: [],
    description:
      "Melt-in-your-mouth butter cookies in a premium gift box. Made with pure butter and a hint of vanilla.",
    featured: true,
  },
  {
    id: "ck-2",
    slug: "double-chocolate-chip",
    title: "Double Chocolate Chip Cookies",
    images: [
      "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&h=600&fit=crop",
    ],
    price: 400,
    category: "Cookies",
    weight: "0.5 kg",
    flavour: "Chocolate",
    dietary: ["Eggless"],
    description:
      "Loaded with dark and milk chocolate chips, these cookies are crispy on the outside and chewy inside.",
    featured: false,
  },
  {
    id: "ck-3",
    slug: "oat-raisin-health-cookies",
    title: "Oat & Raisin Health Cookies",
    images: [
      "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?w=600&h=600&fit=crop",
    ],
    price: 320,
    category: "Cookies",
    weight: "0.5 kg",
    flavour: "Fruit",
    dietary: ["Eggless", "Vegan"],
    description:
      "Wholesome oat cookies packed with juicy raisins and a touch of cinnamon. A guilt-free treat.",
    featured: false,
  },

  // ─── Bread & Pastries ────────────────────────────────────
  {
    id: "bp-1",
    slug: "artisan-sourdough-loaf",
    title: "Artisan Sourdough Loaf",
    images: [
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&h=600&fit=crop",
    ],
    price: 250,
    category: "Bread & Pastries",
    weight: "0.5 kg",
    flavour: "Vanilla",
    dietary: ["Vegan"],
    description:
      "Slow-fermented artisan sourdough with a crackling crust and airy, tangy crumb. Baked fresh every morning.",
    featured: true,
  },
  {
    id: "bp-2",
    slug: "chocolate-croissant",
    title: "Chocolate Croissant (Pack of 4)",
    images: [
      "https://images.unsplash.com/photo-1555507036-ab1f4038024a?w=600&h=600&fit=crop",
    ],
    price: 280,
    category: "Bread & Pastries",
    weight: "0.5 kg",
    flavour: "Chocolate",
    dietary: [],
    description:
      "Flaky, buttery croissants filled with rich dark chocolate. Perfect for breakfast or an afternoon treat.",
    featured: false,
  },
  {
    id: "bp-3",
    slug: "whole-wheat-bread",
    title: "Whole Wheat Multigrain Bread",
    images: [
      "https://images.unsplash.com/photo-1549931319-a545753467c8?w=600&h=600&fit=crop",
    ],
    price: 120,
    category: "Bread & Pastries",
    weight: "0.5 kg",
    flavour: "Vanilla",
    dietary: ["Vegan", "Eggless"],
    description:
      "Nutritious whole wheat bread loaded with seeds and grains. A healthy start to every morning.",
    featured: false,
  },
  {
    id: "bp-4",
    slug: "danish-pastry-assortment",
    title: "Danish Pastry Assortment",
    images: [
      "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=600&h=600&fit=crop",
    ],
    price: 450,
    category: "Bread & Pastries",
    weight: "0.5 kg",
    flavour: "Fruit",
    dietary: [],
    description:
      "A delightful assortment of fruit-topped Danish pastries — apple, berry, and apricot. Light, flaky, irresistible.",
    featured: false,
  },
];

export const testimonials = [
  {
    name: "Priya Sharma",
    rating: 5,
    text: "The wedding cake was absolutely stunning! Our guests couldn't stop talking about how beautiful and delicious it was.",
    avatar: "PS",
  },
  {
    name: "Rajesh Patel",
    rating: 5,
    text: "Best birthday cake in town! The chocolate dream cake was moist, rich, and perfectly decorated. Will order again!",
    avatar: "RP",
  },
  {
    name: "Anita Desai",
    rating: 5,
    text: "Their eggless options are amazing. You can't even tell the difference. Perfect for our vegetarian family celebrations.",
    avatar: "AD",
  },
  {
    name: "Vikram Singh",
    rating: 4,
    text: "Ordered cookies for Diwali gifting — everyone loved them! The butter cookies box is premium quality.",
    avatar: "VS",
  },
  {
    name: "Meera Joshi",
    rating: 5,
    text: "Fresh sourdough bread every morning! Atul Bakery has made our breakfasts so much better. Highly recommend!",
    avatar: "MJ",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getCategoryCounts(): Record<string, number> {
  const counts: Record<string, number> = {};
  products.forEach((p) => {
    counts[p.category] = (counts[p.category] || 0) + 1;
  });
  return counts;
}
