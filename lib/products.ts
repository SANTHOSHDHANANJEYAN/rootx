import { Product } from './store';

export const products: Product[] = [
  {
    id: '1',
    name: 'RootX Pro Snack Vending Machine',
    price: 4299,
    image: 'https://images.pexels.com/photos/4386321/pexels-photo-4386321.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Professional-grade snack vending machine with advanced payment systems and inventory management.',
    features: [
      'Cashless payment systems (Card, Mobile, Contactless)',
      'Real-time inventory tracking',
      'Energy-efficient LED lighting',
      'Remote monitoring capabilities',
      'Anti-theft security features',
      '40+ product selections'
    ],
    specifications: {
      'Dimensions': '72" H x 39" W x 35" D',
      'Weight': '850 lbs',
      'Power': '115V/60Hz, 5.5 Amps',
      'Capacity': '40+ selections',
      'Payment': 'Cash, Card, Mobile, Contactless',
      'Warranty': '2 years parts & labor'
    },
    category: 'snack'
  },
  {
    id: '2',
    name: 'RootX Fresh Food Refrigerated Unit',
    price: 6899,
    image: 'https://images.pexels.com/photos/4389678/pexels-photo-4389678.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Temperature-controlled vending machine perfect for fresh foods, beverages, and healthy options.',
    features: [
      'Dual-zone temperature control',
      'Glass-front display with LED lighting',
      'Health-focused product dispensing',
      'Nutritional information display',
      'Eco-friendly refrigeration system',
      'Smart inventory alerts'
    ],
    specifications: {
      'Dimensions': '76" H x 42" W x 38" D',
      'Weight': '1200 lbs',
      'Power': '115V/60Hz, 8.2 Amps',
      'Temperature Range': '34°F - 42°F',
      'Capacity': '32 selections',
      'Payment': 'Cash, Card, Mobile, Contactless',
      'Warranty': '3 years parts & labor'
    },
    category: 'fresh'
  },
  {
    id: '3',
    name: 'RootX Beverage Cooler Deluxe',
    price: 3599,
    image: 'https://images.pexels.com/photos/1267697/pexels-photo-1267697.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'High-capacity beverage vending machine with superior cooling technology and modern design.',
    features: [
      'Rapid cooling system',
      'Large capacity bottle/can dispensing',
      'Energy Star certified',
      'Vandal-resistant design',
      'Multiple payment options',
      'LED product lighting'
    ],
    specifications: {
      'Dimensions': '70" H x 36" W x 32" D',
      'Weight': '750 lbs',
      'Power': '115V/60Hz, 6.8 Amps',
      'Temperature': '35°F - 40°F',
      'Capacity': '368 bottles/cans',
      'Payment': 'Cash, Card, Mobile',
      'Warranty': '2 years parts & labor'
    },
    category: 'beverage'
  },
  {
    id: '4',
    name: 'RootX Coffee & Hot Beverage Station',
    price: 8999,
    image: 'https://images.pexels.com/photos/4386370/pexels-photo-4386370.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Premium coffee vending machine with bean-to-cup technology and customizable drink options.',
    features: [
      'Fresh bean grinding system',
      'Multiple coffee varieties',
      'Customizable strength & size',
      'Hot water for tea/cocoa',
      'Self-cleaning function',
      'Touch screen interface'
    ],
    specifications: {
      'Dimensions': '68" H x 34" W x 30" D',
      'Weight': '650 lbs',
      'Power': '115V/60Hz, 15 Amps',
      'Bean Capacity': '2.2 lbs per hopper',
      'Cup Capacity': '300 cups',
      'Payment': 'Cash, Card, Mobile, Contactless',
      'Warranty': '3 years parts & labor'
    },
    category: 'coffee'
  },
  {
    id: '5',
    name: 'RootX Compact Office Unit',
    price: 2799,
    image: 'https://images.pexels.com/photos/4386321/pexels-photo-4386321.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Space-efficient vending solution perfect for offices and small locations.',
    features: [
      'Compact footprint design',
      'Quiet operation',
      'Office-friendly aesthetics',
      'Easy maintenance access',
      'Flexible product configurations',
      'Mobile payment ready'
    ],
    specifications: {
      'Dimensions': '54" H x 30" W x 28" D',
      'Weight': '450 lbs',
      'Power': '115V/60Hz, 3.5 Amps',
      'Capacity': '24 selections',
      'Payment': 'Card, Mobile, Contactless',
      'Warranty': '2 years parts & labor'
    },
    category: 'compact'
  },
  {
    id: '6',
    name: 'RootX Smart Interactive Display',
    price: 12999,
    image: 'https://images.pexels.com/photos/4389678/pexels-photo-4389678.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Next-generation vending machine with large touchscreen, AI-powered recommendations, and premium user experience.',
    features: [
      '32-inch interactive touchscreen',
      'AI-powered product recommendations',
      'Video advertising capabilities',
      'Voice-activated ordering',
      'Biometric payment options',
      'Advanced analytics dashboard'
    ],
    specifications: {
      'Dimensions': '78" H x 48" W x 36" D',
      'Weight': '1100 lbs',
      'Power': '115V/60Hz, 12 Amps',
      'Display': '32" 4K touchscreen',
      'Capacity': '50+ selections',
      'Payment': 'All modern payment methods',
      'Warranty': '5 years comprehensive'
    },
    category: 'premium'
  }
];

export const getProductById = (id: string): Product | undefined => {
  return products.find(product => product.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  return products.filter(product => product.category === category);
};

export const getFeaturedProducts = (): Product[] => {
  return products.slice(0, 3);
};