export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  category: 'performance' | 'wellness' | 'recovery';
  image: string;
  highlights: string[];
  benefits: string[];
  description: string;
  servingSize: string;
  servingsPerContainer: number;
  dosageValue: string;
  nutritionFacts: {
    label: string;
    value: string;
    dailyValue?: string;
  }[];
  ingredients: string[];
  howToUse: string;
  accentColor: string;
  /** Supply / product details */
  certifications?: string[];
  shelfLife?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
  helpfulCount: number;
}

export type CheckoutStep = 'shipping' | 'payment' | 'confirmation';

export interface ShippingDetails {
  fullName: string;
  email: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
}

export interface PaymentDetails {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardName: string;
}
