export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'apparel' | 'equipment' | 'accessories';
  sizes?: string[];
  featured?: boolean;
}

export const products: Product[] = [
  {
    id: 'tee-classic',
    name: 'PicklePal Classic Tee',
    description: 'Premium cotton t-shirt with our signature logo. Comfortable, breathable, and perfect for the court or casual wear.',
    price: 29.99,
    image: '/images/shop/tee-classic.jpg',
    category: 'apparel',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    featured: true,
  },
  {
    id: 'cap-performance',
    name: 'Performance Cap',
    description: 'Moisture-wicking cap with embroidered logo. Adjustable strap fits all sizes. UV protection rated.',
    price: 24.99,
    image: '/images/shop/cap-performance.jpg',
    category: 'apparel',
    featured: true,
  },
  {
    id: 'paddle-pro',
    name: 'PicklePal Pro Paddle',
    description: 'Tournament-grade paddle with honeycomb core and carbon fiber face. Approved for all sanctioned play.',
    price: 89.99,
    image: '/images/shop/paddle-pro.jpg',
    category: 'equipment',
    featured: true,
  },
  {
    id: 'hoodie-crew',
    name: 'Crew Hoodie',
    description: 'Soft fleece hoodie with front pocket and embroidered club crest. Perfect for cool evenings at the courts.',
    price: 54.99,
    image: '/images/shop/hoodie-crew.jpg',
    category: 'apparel',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 'wristband-set',
    name: 'Wristband Set (2-Pack)',
    description: 'Absorbent terry wristbands with club colors. Machine washable and built to last.',
    price: 12.99,
    image: '/images/shop/wristband-set.jpg',
    category: 'accessories',
  },
  {
    id: 'water-bottle',
    name: 'Insulated Water Bottle',
    description: 'Double-wall stainless steel bottle. Keeps drinks cold for 24 hours. 750ml capacity with club logo.',
    price: 22.99,
    image: '/images/shop/water-bottle.jpg',
    category: 'accessories',
    featured: true,
  },
  {
    id: 'towel-sports',
    name: 'PicklePal Sports Towel',
    description: 'Microfiber sports towel with carabiner clip. Quick-drying and antimicrobial.',
    price: 16.99,
    image: '/images/shop/towel-sports.jpg',
    category: 'accessories',
  },
  {
    id: 'paddle-bag',
    name: 'Paddle Carry Bag',
    description: 'Padded carry bag holds up to 4 paddles, balls, and accessories. Adjustable shoulder strap.',
    price: 39.99,
    image: '/images/shop/paddle-bag.jpg',
    category: 'equipment',
  },
];

export const cartItems: { productId: string; quantity: number }[] = [];
