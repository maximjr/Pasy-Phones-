export interface ProductReview {
  id: string;
  userName: string;
  rating: number;
  date: string;
  comment: string;
  helpful: number;
}

export interface ProductSpec {
  name: string;
  value: string;
}

export interface ProductFAQ {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  oldPrice?: number;
  image: string;
  hoverImage?: string;
  gallery?: string[];
  category: string;
  isNew?: boolean;
  isTrending?: boolean;
  rating: number;
  reviews: number;
  colors?: string[];
  storage?: string[];
  ram?: string[];
  stock?: number;
  sku?: string;
  barcode?: string;
  warranty?: string;
  accessories?: string[]; // IDs of accessory products
  specs?: ProductSpec[];
  availability?: 'In Stock' | 'Out of Stock' | 'Pre-order';
  tradeInEligible?: boolean;
  installmentAvailable?: boolean;
  productReviews?: ProductReview[];
  faqs?: ProductFAQ[];
  videos?: string[];
  documents?: { name: string; url: string }[];
  description?: string;
  features?: string[];
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'customer' | 'admin';
}

export interface CartItem extends Product {
  quantity: number;
  selectedColor?: string;
  selectedStorage?: string;
  selectedRam?: string;
}
