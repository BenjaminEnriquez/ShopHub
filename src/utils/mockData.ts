import { Product, Category } from '../types';
import { PLACEHOLDER_IMAGES } from './productImages';

export const mockCategories: Category[] = [
  {
    id: '1',
    name: 'Electronics',
    slug: 'electronics',
    description: 'Latest electronic devices and gadgets',
    image: '/images/categories/electronics.jpg',
    productCount: 45,
  },
  {
    id: '2',
    name: 'Clothing',
    slug: 'clothing',
    description: 'Fashion and apparel for all occasions',
    image: '/images/categories/clothing.jpg',
    productCount: 120,
  },
  {
    id: '3',
    name: 'Home & Garden',
    slug: 'home-garden',
    description: 'Everything for your home and garden',
    image: '/images/categories/home-garden.jpg',
    productCount: 78,
  },
  {
    id: '4',
    name: 'Sports & Outdoors',
    slug: 'sports-outdoors',
    description: 'Sports equipment and outdoor gear',
    image: '/images/categories/sports.jpg',
    productCount: 92,
  },
];

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Premium Wireless Headphones',
    description: 'High-quality wireless headphones with active noise cancellation and premium sound quality. Perfect for music lovers and professionals.',
    price: 299.99,
    originalPrice: 399.99,
    category: 'Electronics',
    images: PLACEHOLDER_IMAGES.headphones,
    rating: 4.8,
    reviewCount: 324,
    inStock: true,
    stockQuantity: 25,
    features: [
      'Active Noise Cancellation',
      '30-hour battery life',
      'Premium audio drivers',
      'Comfortable over-ear design',
      'Quick charge technology',
    ],
    specifications: {
      'Battery Life': '30 hours',
      'Charging Time': '2 hours',
      'Weight': '250g',
      'Connectivity': 'Bluetooth 5.0',
      'Frequency Response': '20Hz - 20kHz',
    },
    tags: ['wireless', 'headphones', 'noise-cancelling', 'premium'],
  },
  {
    id: '2',
    name: 'Smart Fitness Watch',
    description: 'Advanced fitness tracker with heart rate monitoring, GPS, and comprehensive health tracking features.',
    price: 249.99,
    category: 'Electronics',
    images: PLACEHOLDER_IMAGES.smartwatch,
    rating: 4.6,
    reviewCount: 189,
    inStock: true,
    stockQuantity: 40,
    features: [
      'Heart rate monitoring',
      'Built-in GPS',
      'Water resistant',
      '7-day battery life',
      'Sleep tracking',
    ],
    specifications: {
      'Display': '1.4" AMOLED',
      'Battery Life': '7 days',
      'Water Resistance': '5ATM',
      'Weight': '45g',
      'Compatibility': 'iOS & Android',
    },
    tags: ['fitness', 'smartwatch', 'health', 'gps'],
  },
  {
    id: '3',
    name: 'Organic Cotton T-Shirt',
    description: 'Comfortable and sustainable organic cotton t-shirt. Available in multiple colors and sizes.',
    price: 29.99,
    originalPrice: 39.99,
    category: 'Clothing',
    images: PLACEHOLDER_IMAGES.tshirt,
    rating: 4.4,
    reviewCount: 95,
    inStock: true,
    stockQuantity: 150,
    features: [
      '100% Organic Cotton',
      'Pre-shrunk fabric',
      'Comfortable fit',
      'Machine washable',
      'Available in 8 colors',
    ],
    specifications: {
      'Material': '100% Organic Cotton',
      'Fit': 'Regular',
      'Care': 'Machine wash cold',
      'Origin': 'Ethically sourced',
    },
    tags: ['organic', 'cotton', 'sustainable', 'basic'],
  },
  {
    id: '4',
    name: 'Professional Coffee Maker',
    description: 'Premium coffee maker with precise temperature control and multiple brewing options for the perfect cup.',
    price: 199.99,
    category: 'Home & Garden',
    images: PLACEHOLDER_IMAGES.coffeemaker,
    rating: 4.7,
    reviewCount: 156,
    inStock: true,
    stockQuantity: 30,
    features: [
      'Precise temperature control',
      'Multiple brew sizes',
      'Auto shut-off',
      'Removable water reservoir',
      'Programmable timer',
    ],
    specifications: {
      'Capacity': '12 cups',
      'Power': '1200W',
      'Material': 'Stainless steel',
      'Dimensions': '12" x 8" x 14"',
      'Warranty': '2 years',
    },
    tags: ['coffee', 'kitchen', 'appliance', 'premium'],
  },
  {
    id: '5',
    name: 'Running Shoes',
    description: 'Professional running shoes with advanced cushioning technology and breathable mesh upper.',
    price: 129.99,
    originalPrice: 159.99,
    category: 'Sports & Outdoors',
    images: PLACEHOLDER_IMAGES.shoes,
    rating: 4.5,
    reviewCount: 78,
    inStock: true,
    stockQuantity: 60,
    features: [
      'Advanced cushioning',
      'Breathable mesh upper',
      'Durable rubber outsole',
      'Lightweight design',
      'Available in multiple sizes',
    ],
    specifications: {
      'Weight': '280g (size 9)',
      'Drop': '10mm',
      'Upper': 'Engineered mesh',
      'Midsole': 'EVA foam',
      'Outsole': 'Rubber',
    },
    tags: ['running', 'shoes', 'athletic', 'comfort'],
  },
  {
    id: '6',
    name: 'Wireless Bluetooth Speaker',
    description: 'Portable Bluetooth speaker with powerful sound, waterproof design, and long-lasting battery.',
    price: 79.99,
    category: 'Electronics',
    images: PLACEHOLDER_IMAGES.speaker,
    rating: 4.3,
    reviewCount: 201,
    inStock: true,
    stockQuantity: 85,
    features: [
      'Waterproof IPX7',
      '360-degree sound',
      '12-hour battery life',
      'Portable design',
      'Voice assistant compatible',
    ],
    specifications: {
      'Battery Life': '12 hours',
      'Range': '30 feet',
      'Weight': '500g',
      'Waterproof': 'IPX7',
      'Connectivity': 'Bluetooth 5.0',
    },
    tags: ['speaker', 'bluetooth', 'waterproof', 'portable'],
  },
];

export const getFeaturedProducts = (): Product[] => {
  return mockProducts.filter(product => product.originalPrice);
};

export const getProductsByCategory = (category: string): Product[] => {
  return mockProducts.filter(product => 
    product.category.toLowerCase() === category.toLowerCase()
  );
};

export const searchProducts = (query: string): Product[] => {
  const searchTerm = query.toLowerCase();
  return mockProducts.filter(product =>
    product.name.toLowerCase().includes(searchTerm) ||
    product.description.toLowerCase().includes(searchTerm) ||
    product.tags.some(tag => tag.toLowerCase().includes(searchTerm))
  );
};