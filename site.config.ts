// site.config.ts — THE ONLY FILE THAT SHOULD CHANGE WHEN RESELLING TO A NEW CLIENT
export const siteConfig = {
  name: "Atul Bakery",
  tagline: "House of Freshness",
  logoUrl: "/logo.png",
  colors: {
    primary: "#3A2A22",    // dark brown (from logo bg)
    accent: "#E8A93D",     // gold (CTAs)
    secondary: "#E2703A",  // terracotta
    soft: "#A9D8CF",       // mint (card backgrounds)
    background: "#FBF3EA", // cream
    white: "#FFFFFF",
    dark: "#1A1410",       // very dark brown for overlays
  },
  fonts: {
    heading: "Baloo 2",
    body: "Poppins",
  },
  contact: {
    phone: "+91 98765 43210",
    email: "hello@atulbakery.com",
    address: "123 MG Road, Anand, Gujarat 388001",
    mapUrl: "https://maps.google.com/?q=Anand+Gujarat",
    hours: "Mon–Sat: 8:00 AM – 9:00 PM | Sun: 9:00 AM – 6:00 PM",
  },
  socials: {
    instagram: "https://instagram.com/atulbakery",
    facebook: "https://facebook.com/atulbakery",
    whatsapp: "https://wa.me/919876543210",
  },
  categories: [
    "Wedding Cake",
    "Birthday Cake",
    "Anniversary Cake",
    "Photo Cake",
    "Cookies",
    "Bread & Pastries",
  ],
  weights: ["0.5 kg", "1 kg", "1.5 kg", "2 kg+"],
  flavours: ["Chocolate", "Vanilla", "Red Velvet", "Butterscotch", "Fruit"],
  dietaryOptions: ["Eggless", "Gluten-free", "Vegan"],
};
