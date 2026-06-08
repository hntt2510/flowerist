export interface NavItem {
  label: string;
  href: string;
}

export interface Collection {
  id: string;
  title: string;
  description: string;
  priceFrom: number;
  image: string;
}

export type ProductTag = "Best Seller" | "New" | "Limited";

export interface Product {
  id: string;
  name: string;
  occasion: string;
  price: number;
  image: string;
  tag?: ProductTag;
}

export interface Occasion {
  id: string;
  title: string;
  description: string;
  /** Lucide icon name resolved in the Occasions component */
  icon:
    | "Cake"
    | "Heart"
    | "Gem"
    | "Flower2"
    | "PartyPopper"
    | "Briefcase";
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  rating: number;
}

export interface Stat {
  value: string;
  label: string;
}
