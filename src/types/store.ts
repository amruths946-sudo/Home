export type CategoryId =
  | 'all'
  | 'living'
  | 'dining'
  | 'bedroom'
  | 'lighting'
  | 'office';

export interface FinishOption {
  id: string;
  name: string;
  material: string;
  swatchHex: string;
  priceDelta?: number;
}

export interface Product {
  id: string;
  name: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  materialLabel: string;
  price: number;
  image?: string;
  svgVariant?: 'writing-desk';
  dimensions: string;
  leadTime: string;
  availability: string;
  description: string;
  careNote: string;
  finishes: FinishOption[];
  featuredOrder: number;
}

export interface CartItem {
  productId: string;
  finishId: string;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  date: string;
  items: Array<{
    productId: string;
    name: string;
    finishName: string;
    quantity: number;
    unitPrice: number;
  }>;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  paymentMethod: 'card' | 'cod';
  customerName: string;
  shippingAddress: string;
  status: string;
}

export interface UserProfile {
  name: string;
  email: string;
  signedUpAt: string;
  welcomeOfferClaimed: boolean;
}

export interface JournalArticle {
  id: string;
  category: string;
  readTime: string;
  publishedAt: string;
  title: string;
  excerpt: string;
  author: string;
  authorRole: string;
  paragraphs: string[];
  accentPalette: [string, string, string];
}
