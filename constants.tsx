
import { Category, Product, Fabric } from './types';

export const FABRICS: Fabric[] = [
  {
    id: 'f1',
    name: 'Italian Wool Blend',
    description: 'Ultra-fine breathable wool from Biella region.',
    origin: 'Italy',
    image: 'https://picsum.photos/seed/wool/400/400',
    priceModifier: 50
  },
  {
    id: 'f2',
    name: 'Egyptian Cotton Twill',
    description: 'Soft yet durable cotton with a subtle sheen.',
    origin: 'Egypt',
    image: 'https://picsum.photos/seed/cotton/400/400',
    priceModifier: 20
  },
  {
    id: 'f3',
    name: 'Linen Silk Mix',
    description: 'Perfect for tropical climates and summer events.',
    origin: 'France',
    image: 'https://picsum.photos/seed/linen/400/400',
    priceModifier: 40
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'The Midnight Taper',
    price: 185,
    category: Category.FORMAL,
    description: 'Signature formal trousers with a clean taper and hidden waist adjustment.',
    mainImage: 'https://picsum.photos/seed/pants1/800/1000',
    gallery: ['https://picsum.photos/seed/pants1-2/800/1000'],
    fabrics: ['f1', 'f2'],
    fit: 'Slim'
  },
  {
    id: 'p2',
    name: 'Classic Chino 2.0',
    price: 125,
    category: Category.CASUAL,
    description: 'Everyday reliability meets sartorial elegance.',
    mainImage: 'https://picsum.photos/seed/pants2/800/1000',
    gallery: ['https://picsum.photos/seed/pants2-2/800/1000'],
    fabrics: ['f2'],
    fit: 'Straight'
  },
  {
    id: 'p3',
    name: 'The Gurkha Artisan',
    price: 245,
    category: Category.CUSTOM,
    description: 'High-waist double-buckle closure for the modern gentleman.',
    mainImage: 'https://picsum.photos/seed/pants3/800/1000',
    gallery: ['https://picsum.photos/seed/pants3-2/800/1000'],
    fabrics: ['f1', 'f3'],
    fit: 'Relaxed'
  },
  {
    id: 'p4',
    name: 'Estate Linen Trouser',
    price: 195,
    category: Category.NEW,
    description: 'Breathable luxury for garden parties and coastal getaways.',
    mainImage: 'https://picsum.photos/seed/pants4/800/1000',
    gallery: ['https://picsum.photos/seed/pants4-2/800/1000'],
    fabrics: ['f3'],
    fit: 'Straight'
  }
];
