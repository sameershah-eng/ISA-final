
export enum Category {
  FORMAL = 'Formal',
  CASUAL = 'Casual',
  CUSTOM = 'Custom',
  NEW = 'New Arrivals',
  BEST_SELLER = 'Best Sellers'
}

export interface Fabric {
  id: string;
  name: string;
  description: string;
  origin: string;
  image: string;
  priceModifier: number;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  description: string;
  mainImage: string;
  gallery: string[];
  fabrics: string[]; // IDs
  fit: 'Slim' | 'Straight' | 'Relaxed';
}

export interface Measurement {
  waist: number;
  length: number;
  rise: number;
  thigh: number;
  ankle: number;
}

export interface CartItem {
  id: string;
  productId: string;
  quantity: number;
  customData?: {
    measurements: Measurement;
    fabricId: string;
    notes?: string;
  };
}

export interface User {
  id: string;
  email: string;
  fullName: string;
  isB2B: boolean;
  measurements?: Measurement;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  createdAt: string;
}
