import type {
  Collection,
  NavItem,
  Occasion,
  Product,
  Stat,
  Testimonial,
} from "./types";

/* -------------------------------------------------------------------------- */
/*  Edit content below to change copy, prices, and images.                    */
/*  Images live in /public/flowers — swap the file or change the path.        */
/* -------------------------------------------------------------------------- */

export const BRAND = {
  name: "Flowerist",
  email: "hello@flowerist.com",
  phone: "+84 912 345 678",
  phoneHref: "tel:+84912345678",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Bouquets", href: "#bouquets" },
  { label: "Occasions", href: "#occasions" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export const HERO_BADGES = [
  "Same-day delivery",
  "Handcrafted daily",
  "Fresh from local farms",
];

export const COLLECTIONS: Collection[] = [
  {
    id: "romantic-roses",
    title: "Romantic Roses",
    description: "Velvet blooms wrapped for love letters and slow evenings.",
    priceFrom: 29,
    image: "/flowers/rose-1.jpg",
  },
  {
    id: "birthday-blooms",
    title: "Birthday Blooms",
    description: "Bright, joyful arrangements to make the day unforgettable.",
    priceFrom: 34,
    image: "/flowers/tulip-1.jpg",
  },
  {
    id: "wedding-bouquets",
    title: "Wedding Bouquets",
    description: "Soft, timeless petals styled for your forever moment.",
    priceFrom: 59,
    image: "/flowers/hydrangea-1.jpg",
  },
  {
    id: "grand-opening",
    title: "Grand Opening Flowers",
    description: "Statement arrangements that celebrate new beginnings.",
    priceFrom: 49,
    image: "/flowers/crochet-1.jpg",
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "blush-romance",
    name: "Blush Romance",
    occasion: "Anniversary",
    price: 42,
    image: "/flowers/rose-1.jpg",
    tag: "Best Seller",
  },
  {
    id: "tulip-whisper",
    name: "Tulip Whisper",
    occasion: "Birthday",
    price: 36,
    image: "/flowers/tulip-1.jpg",
    tag: "New",
  },
  {
    id: "azure-dream",
    name: "Azure Dream",
    occasion: "Congratulations",
    price: 45,
    image: "/flowers/hydrangea-1.jpg",
  },
  {
    id: "handmade-keepsake",
    name: "Handmade Keepsake",
    occasion: "Everlasting Gift",
    price: 52,
    image: "/flowers/crochet-1.jpg",
    tag: "Limited",
  },
  {
    id: "garden-soiree",
    name: "Garden Soirée",
    occasion: "Wedding",
    price: 64,
    image: "/flowers/hydrangea-2.jpg",
  },
  {
    id: "petal-confetti",
    name: "Petal Confetti",
    occasion: "Celebration",
    price: 38,
    image: "/flowers/tulip-3.jpg",
    tag: "Best Seller",
  },
];

export const OCCASIONS: Occasion[] = [
  {
    id: "birthday",
    title: "Birthday",
    description: "Cheerful blooms that turn ordinary days into celebrations.",
    icon: "Cake",
  },
  {
    id: "anniversary",
    title: "Anniversary",
    description: "Romantic arrangements for milestones worth remembering.",
    icon: "Heart",
  },
  {
    id: "wedding",
    title: "Wedding",
    description: "Elegant, timeless florals styled for your big day.",
    icon: "Gem",
  },
  {
    id: "sympathy",
    title: "Sympathy",
    description: "Gentle, graceful bouquets to share comfort and care.",
    icon: "Flower2",
  },
  {
    id: "congratulations",
    title: "Congratulations",
    description: "Vibrant flowers to applaud every new achievement.",
    icon: "PartyPopper",
  },
  {
    id: "corporate",
    title: "Corporate Gifts",
    description: "Polished arrangements for clients, offices, and events.",
    icon: "Briefcase",
  },
];

export const STATS: Stat[] = [
  { value: "500+", label: "Bouquets delivered" },
  { value: "4.9", label: "Average rating" },
  { value: "Same-day", label: "Local delivery" },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    quote:
      "The most beautiful bouquet I've ever received. It arrived fresh, perfectly styled, and lasted almost two weeks.",
    name: "Linh Nguyen",
    role: "Anniversary gift",
    rating: 5,
  },
  {
    id: "t2",
    quote:
      "Flowerist handled our entire wedding. Every arrangement was soft, romantic, and exactly what I dreamed of.",
    name: "Sophie Tran",
    role: "Bride",
    rating: 5,
  },
  {
    id: "t3",
    quote:
      "Ordered same-day for my mom's birthday and it still looked like a magazine cover. Will absolutely order again.",
    name: "Daniel Pham",
    role: "Birthday surprise",
    rating: 5,
  },
  {
    id: "t4",
    quote:
      "Our grand opening flowers got endless compliments. Professional, elegant, and delivered right on time.",
    name: "Mai Le",
    role: "Cafe owner",
    rating: 5,
  },
];

export const ABOUT_GALLERY = [
  "/flowers/storefront.jpg",
  "/flowers/rose-2.jpg",
  "/flowers/crochet-2.jpg",
];
