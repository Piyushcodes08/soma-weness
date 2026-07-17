export interface Product {
  id: string;
  name: string;
  benefitStatement: string;
  keyIngredient: string;
  concernId: string;
  concernName: string;
  routineId: string;
  category: string;
  sellingPrice: number;
  mrp: number;
  discountPercentage: number;
  rating: number;
  reviewCount: number;
  primaryImage: string;
  alternateImage: string;
  badge: string; // "Best Seller" | "New" | "Trending" | "Sale" | ""
  sizes: string[];
  isSoldOut: boolean;
  ingredients: string[];
  description: string;
  howToUse: string[];
  features: string[];
  whySuitable: string;
}

export interface Category {
  id: string;
  name: string;
  benefit: string;
  image: string;
}

export interface Concern {
  id: string;
  name: string;
  description: string;
  productCount: number;
  image: string;
}

export interface Routine {
  id: string;
  name: string;
  description: string;
  timeOfDay: string;
  startingPrice: number;
  image: string;
  associatedProductIds: string[];
}

export interface Ingredient {
  id: string;
  name: string;
  primaryBenefit: string;
  suitableRoutine: string;
  image: string;
}

export interface Bundle {
  id: string;
  name: string;
  benefit: string;
  productIds: string[];
  individualTotal: number;
  bundlePrice: number;
  savings: number;
  image: string;
}

export interface Review {
  id: string;
  customerName: string;
  city: string;
  rating: number;
  title: string;
  testimonial: string;
  concern: string;
  productUsedId: string;
  productUsedName: string;
  usageDuration: string;
  avatar: string;
  image?: string;
}

export interface Article {
  id: string;
  title: string;
  expertName: string;
  expertQualification: string;
  readingTime: string;
  thumbnail: string;
  excerpt: string;
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  quantity: number;
}
