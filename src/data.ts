import { MenuItem, RestaurantTable } from './types';

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  // 1. STARTERS
  {
    id: 's1',
    name: 'Veg Gyoza',
    price: 220,
    category: 'starters',
    isVeg: true,
    description: 'Pan-seared Japanese dumplings filled with seasoned mixed vegetables, served with a tangy soy-ginger dipping sauce.',
    image: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=600&auto=format&fit=crop&q=80',
    tags: ['Veg', 'Pan-Seared'],
    isPopular: true
  },
  {
    id: 's2',
    name: 'Chicken Karaage',
    price: 320,
    category: 'starters',
    isVeg: false,
    description: 'Crispy Japanese style double-fried chicken nuggets marinated in soy, garlic and ginger, topped with kewpie mayo.',
    image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=600&auto=format&fit=crop&q=80',
    tags: ['Non-Veg', 'Crispy']
  },
  {
    id: 's3',
    name: 'Tempura Prawns',
    price: 450,
    category: 'starters',
    isVeg: false,
    description: 'Light and airy butter-fried black tiger prawns coated in crispy tempura flakes, served with tentsuyu dipping sauce.',
    image: 'https://images.unsplash.com/photo-1607330289024-1535c6b4e1c1?w=600&auto=format&fit=crop&q=80',
    tags: ['Non-Veg', 'Seafood'],
    isPopular: true
  },
  {
    id: 's4',
    name: 'Edamame',
    price: 180,
    category: 'starters',
    isVeg: true,
    description: 'Steamed young green soybeans in their pods, tossed with sea salt crystals and a touch of roasted sesame oil.',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=600&auto=format&fit=crop&q=80',
    tags: ['Veg', 'Healthy']
  },

  // 2. SUSHI
  {
    id: 'su1',
    name: 'California Roll',
    price: 420,
    category: 'sushi',
    isVeg: false,
    description: 'Classic inside-out sushi roll stuffed with premium crab stick, creamy avocado, cucumber, and rolled in toasted sesame seeds.',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&auto=format&fit=crop&q=80',
    tags: ['Non-Veg', 'Classic']
  },
  {
    id: 'su2',
    name: 'Avocado Maki',
    price: 350,
    category: 'sushi',
    isVeg: true,
    description: 'Traditional thin-rolled nori sushi loaded with perfectly ripe slices of creamy Hass avocado and sushi rice.',
    image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=600&auto=format&fit=crop&q=80',
    tags: ['Veg', 'Gluten-Free']
  },
  {
    id: 'su3',
    name: 'Salmon Nigiri',
    price: 520,
    category: 'sushi',
    isVeg: false,
    description: 'Delicate hand-pressed sushi rice pads draped with premium slices of raw, melt-in-your-mouth Atlantic salmon.',
    image: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=600&auto=format&fit=crop&q=80',
    tags: ['Non-Veg', 'Raw'],
    isPopular: true
  },

  // 3. RAMEN
  {
    id: 'r1',
    name: 'Miso Ramen',
    price: 420,
    category: 'ramen',
    isVeg: true,
    description: 'Rich and earthy vegetarian miso broth loaded with wheat noodles, wood ear mushrooms, sweet corn, bamboo shoots, and green onions.',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&auto=format&fit=crop&q=80',
    tags: ['Veg', 'Rich Broth']
  },
  {
    id: 'r2',
    name: 'Spicy Chicken Ramen',
    price: 480,
    category: 'ramen',
    isVeg: false,
    description: 'Fiery chicken dashi broth topped with tender grilled chicken slices, seasoned soft-boiled egg, fresh scallions, and nori sheets.',
    image: 'https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=600&auto=format&fit=crop&q=80',
    tags: ['Non-Veg', 'Spicy'],
    isPopular: true
  },
  {
    id: 'r3',
    name: 'Tonkotsu Ramen',
    price: 560,
    category: 'ramen',
    isVeg: false,
    description: 'Ultra-rich and creamy 16-hour pork bone broth served with tender chashu pork slices, soft egg, bamboo shoots, and black garlic oil.',
    image: 'https://images.unsplash.com/photo-1591814468924-caf88d1232e1?w=600&auto=format&fit=crop&q=80',
    tags: ['Non-Veg', 'Chef Special']
  },

  // 4. RICE BOWLS
  {
    id: 'rb1',
    name: 'Teriyaki Tofu Bowl',
    price: 340,
    category: 'rice bowls',
    isVeg: true,
    description: 'Crispy golden organic tofu chunks glazed in house-made sweet teriyaki sauce, served over steaming Koshihikari rice with broccoli.',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80',
    tags: ['Veg', 'Healthy']
  },
  {
    id: 'rb2',
    name: 'Chicken Katsu Don',
    price: 380,
    category: 'rice bowls',
    isVeg: false,
    description: 'Crispy fried panko-crusted chicken cutlet simmered in sweet dashi broth with onions and eggs, layered over steamed white rice.',
    image: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?w=600&auto=format&fit=crop&q=80',
    tags: ['Non-Veg', 'Comfort Food']
  },

  // 5. MAINS
  {
    id: 'm1',
    name: 'Thai Green Curry',
    price: 420,
    category: 'mains',
    isVeg: true,
    description: 'Rich coconut milk green curry infused with aromatic herbs, loaded with bell peppers, baby corn, bamboo, and served with Jasmine rice.',
    image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=600&auto=format&fit=crop&q=80',
    tags: ['Veg', 'Spicy']
  },
  {
    id: 'm2',
    name: 'Black Pepper Beef',
    price: 580,
    category: 'mains',
    isVeg: false,
    description: 'Tender wok-tossed beef slices sautéed with red onion, green bell peppers, garlic and crushed black peppercorn sauce.',
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&auto=format&fit=crop&q=80',
    tags: ['Non-Veg', 'Wok-Tossed']
  },

  // 6. DESSERTS
  {
    id: 'd1',
    name: 'Chocolate Mochi',
    price: 220,
    category: 'desserts',
    isVeg: true,
    description: 'Traditional chewy glutinous Japanese rice cake loaded with a luxurious and creamy dark chocolate ganache filling.',
    image: 'https://images.unsplash.com/photo-1536680465769-2365207b035e?w=600&auto=format&fit=crop&q=80',
    tags: ['Veg', 'Sweet'],
    isPopular: true
  },
  {
    id: 'd2',
    name: 'Matcha Tiramisu',
    price: 280,
    category: 'desserts',
    isVeg: true,
    description: 'Decadent green tea twist on the Italian classic. Ladyfingers soaked in premium Kyoto matcha, layered with rich whipped cream.',
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=600&auto=format&fit=crop&q=80',
    tags: ['Veg', 'Matcha']
  },

  // 7. BEVERAGES
  {
    id: 'b1',
    name: 'Iced Latte',
    price: 180,
    category: 'beverages',
    isVeg: true,
    description: 'Double shot of organic Arabica espresso poured over iced farm-fresh milk, lightly sweetened with vanilla bean pod syrup.',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600&auto=format&fit=crop&q=80',
    tags: ['Veg', 'Caffeine']
  },
  {
    id: 'b2',
    name: 'Peach Green Tea',
    price: 160,
    category: 'beverages',
    isVeg: true,
    description: 'Freshly-brewed chilled Japanese green tea infused with sweet white peach purée and a squeeze of fresh Key lime juice.',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600&auto=format&fit=crop&q=80',
    tags: ['Veg', 'Fruit Tea']
  },

  // 8. MOCKTAILS
  {
    id: 'mo1',
    name: 'Yuzu Lemonade',
    price: 210,
    category: 'mocktails',
    isVeg: true,
    description: 'Zesty sparkling lemonade sweetened with pure organic cane sugar and spiked with aromatic juice of real Japanese Yuzu fruit.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&auto=format&fit=crop&q=80',
    tags: ['Veg', 'Citrus']
  },
  {
    id: 'mo2',
    name: 'Hibiscus Rose Cooler',
    price: 190,
    category: 'mocktails',
    isVeg: true,
    description: 'Exotic mocktail made of steeped organic hibiscus petals, wild rosewater extract, soda, and decorated with a spray of mint leaf.',
    image: 'https://images.unsplash.com/photo-1497534446932-c925b458314e?w=600&auto=format&fit=crop&q=80',
    tags: ['Veg', 'Floral']
  },

  // 9. KIDS MENU
  {
    id: 'k1',
    name: 'Mini Cheese Burger',
    price: 220,
    category: 'kids menu',
    isVeg: false,
    description: 'Perfect kid-sized flame-grilled chicken slider burger with premium melted cheddar cheese, served in a butter-toasted brioche bun.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80',
    tags: ['Non-Veg', 'Kid Friendly']
  },
  {
    id: 'k2',
    name: 'Smile Fries & Nuggets',
    price: 180,
    category: 'kids menu',
    isVeg: false,
    description: 'Crispy fried smiling potato shapes and mini breaded breast-meat chicken nuggets, served with fresh tomato ketchup.',
    image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=600&auto=format&fit=crop&q=80',
    tags: ['Non-Veg', 'Fun Food']
  },

  // 10. SPECIALS
  {
    id: 'sp1',
    name: 'Chef Sushi Platter',
    price: 980,
    category: 'specials',
    isVeg: false,
    description: 'Curated premium sushi assortment featuring 4 pieces of Salmon Nigiri, 4 California Rolls, and 4 Avocado Maki rolls.',
    image: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=600&auto=format&fit=crop&q=80',
    tags: ['Non-Veg', 'Signature Platter'],
    isPopular: true
  },
  {
    id: 'sp2',
    name: 'Lobster Ramen',
    price: 1280,
    category: 'specials',
    isVeg: false,
    description: 'Exquisite ramen containing a whole butter-poached fresh lobster tail, thick noodles, in a golden lobster-infused dashi broth.',
    image: 'https://images.unsplash.com/photo-1547928576-a4a33237eceb?w=600&auto=format&fit=crop&q=80',
    tags: ['Non-Veg', 'Premium Catch']
  }
];

export const INITIAL_TABLES: RestaurantTable[] = [
  { id: 1, name: 'Table 1', status: 'free', capacity: 2 },
  { id: 2, name: 'Table 2', status: 'occupied', capacity: 4 },
  { id: 3, name: 'Table 3', status: 'reserved', capacity: 6 },
  { id: 4, name: 'Table 4', status: 'occupied', capacity: 2 },
  { id: 5, name: 'Table 5', status: 'occupied', capacity: 4 },
  { id: 6, name: 'Table 6', status: 'cleaning', capacity: 2 },
  { id: 7, name: 'Table 7', status: 'occupied', capacity: 4 },
  { id: 8, name: 'Table 8', status: 'free', capacity: 2 },
  { id: 9, name: 'Table 9', status: 'occupied', capacity: 4 },
  { id: 10, name: 'Table 10', status: 'reserved', capacity: 2 },
  { id: 11, name: 'Table 11', status: 'free', capacity: 6 },
  { id: 12, name: 'Table 12', status: 'free', capacity: 4 }, // Target Table
  { id: 13, name: 'Table 13', status: 'free', capacity: 2 },
  { id: 14, name: 'Table 14', status: 'free', capacity: 4 },
  { id: 15, name: 'Table 15', status: 'cleaning', capacity: 4 },
  { id: 16, name: 'Table 16', status: 'reserved', capacity: 8 },
  { id: 17, name: 'Table 17', status: 'free', capacity: 2 },
  { id: 18, name: 'Table 18', status: 'occupied', capacity: 4 },
  { id: 19, name: 'Table 19', status: 'free', capacity: 4 },
  { id: 20, name: 'Table 20', status: 'occupied', capacity: 2 },
  { id: 21, name: 'Table 21', status: 'free', capacity: 6 },
  { id: 22, name: 'Table 22', status: 'free', capacity: 2 },
  { id: 23, name: 'Table 23', status: 'reserved', capacity: 4 },
  { id: 24, name: 'Table 24', status: 'free', capacity: 4 }
];

export const MONTHLY_TRENDS = [
  { name: 'Jan', revenue: 324000, bookings: 1430 },
  { name: 'Feb', revenue: 388000, bookings: 1512 },
  { name: 'Mar', revenue: 421000, bookings: 1790 },
  { name: 'Apr', revenue: 495000, bookings: 2104 },
  { name: 'May', revenue: 454000, bookings: 1940 },
  { name: 'Jun', revenue: 487500, bookings: 2050 }
];

export const HOURLY_HEAT_MAP = [
  { hour: '11 AM', orders: 15, value: 4500 },
  { hour: '12 PM', orders: 38, value: 12400 },
  { hour: '1 PM', orders: 48, value: 16800 },
  { hour: '2 PM', orders: 32, value: 9200 },
  { hour: '5 PM', orders: 12, value: 3100 },
  { hour: '6 PM', orders: 28, value: 8500 },
  { hour: '7 PM', orders: 55, value: 21400 },
  { hour: '8 PM', orders: 64, value: 24800 },
  { hour: '9 PM', orders: 42, value: 15600 },
  { hour: '10 PM', orders: 18, value: 5200 }
];
