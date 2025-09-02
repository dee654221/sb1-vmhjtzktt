import { Product } from '../types/Product';

export const categories = [
  'BEAUTY & PERSONAL CARE',
  'SNACKS & TREATS',
  'DRINKS & BEVERAGES',
  'HOUSEHOLD ITEMS',
  'CONDIMENTS & SEASONINGS',
  'COOKING OILS',
  'VEGETABLES',
  'GRAINS & FLOURS',
];

export const products: Product[] = [
  // BEAUTY & PERSONAL CARE
  {
    id: '1',
    name: 'Premium Shampoo',
    price: 12.99,
    originalPrice: 15.99,
    image: 'https://images.pexels.com/photos/3993212/pexels-photo-3993212.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'BEAUTY & PERSONAL CARE',
    description: 'Nourishing shampoo for all hair types with natural ingredients',
    inStock: true,
    rating: 4.5,
    weight: '250ml',
    brand: 'NatureCare'
  },
  {
    id: '2',
    name: 'Organic Body Lotion',
    price: 8.99,
    image: 'https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'BEAUTY & PERSONAL CARE',
    description: 'Moisturizing body lotion with organic extracts',
    inStock: true,
    rating: 4.3,
    weight: '200ml',
    brand: 'OrganicBliss'
  },
  
  // SNACKS & TREATS
  {
    id: '3',
    name: 'Mixed Nuts Premium',
    price: 6.99,
    image: 'https://images.pexels.com/photos/1295572/pexels-photo-1295572.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'SNACKS & TREATS',
    description: 'Delicious mix of roasted almonds, cashews, and walnuts',
    inStock: true,
    rating: 4.7,
    weight: '250g',
    brand: 'NutHarvest'
  },
  {
    id: '4',
    name: 'Dark Chocolate Bar',
    price: 4.49,
    originalPrice: 5.99,
    image: 'https://images.pexels.com/photos/918327/pexels-photo-918327.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'SNACKS & TREATS',
    description: '70% dark chocolate with sea salt',
    inStock: true,
    rating: 4.6,
    weight: '100g',
    brand: 'ChocoCraft'
  },
  
  // DRINKS & BEVERAGES
  {
    id: '5',
    name: 'Fresh Orange Juice',
    price: 3.99,
    image: 'https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'DRINKS & BEVERAGES',
    description: '100% pure fresh orange juice',
    inStock: true,
    rating: 4.4,
    weight: '1L',
    brand: 'FreshFruit'
  },
  {
    id: '6',
    name: 'Green Tea',
    price: 7.99,
    image: 'https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'DRINKS & BEVERAGES',
    description: 'Premium green tea leaves',
    inStock: true,
    rating: 4.5,
    weight: '100g',
    brand: 'TeaGarden'
  },
  
  // HOUSEHOLD ITEMS
  {
    id: '7',
    name: 'Multi-Surface Cleaner',
    price: 5.99,
    image: 'https://images.pexels.com/photos/4239119/pexels-photo-4239119.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'HOUSEHOLD ITEMS',
    description: 'Effective cleaner for all surfaces',
    inStock: true,
    rating: 4.2,
    weight: '500ml',
    brand: 'CleanHome'
  },
  {
    id: '8',
    name: 'Kitchen Towels',
    price: 3.49,
    image: 'https://images.pexels.com/photos/6069112/pexels-photo-6069112.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'HOUSEHOLD ITEMS',
    description: 'Absorbent kitchen paper towels',
    inStock: true,
    rating: 4.1,
    weight: '6 rolls',
    brand: 'SoftClean'
  },
  
  // CONDIMENTS & SEASONINGS
  {
    id: '9',
    name: 'Himalayan Pink Salt',
    price: 4.99,
    image: 'https://images.pexels.com/photos/1340116/pexels-photo-1340116.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'CONDIMENTS & SEASONINGS',
    description: 'Pure Himalayan pink salt crystals',
    inStock: true,
    rating: 4.8,
    weight: '500g',
    brand: 'MountainSalt'
  },
  {
    id: '10',
    name: 'Organic Honey',
    price: 9.99,
    image: 'https://images.pexels.com/photos/87049/pexels-photo-87049.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'CONDIMENTS & SEASONINGS',
    description: 'Raw organic wildflower honey',
    inStock: true,
    rating: 4.9,
    weight: '400g',
    brand: 'BeeHive'
  },
  
  // COOKING OILS
  {
    id: '11',
    name: 'Extra Virgin Olive Oil',
    price: 14.99,
    image: 'https://images.pexels.com/photos/33783/olive-oil-salad-dressing-cooking-olive.jpg?auto=compress&cs=tinysrgb&w=400',
    category: 'COOKING OILS',
    description: 'Cold-pressed extra virgin olive oil',
    inStock: true,
    rating: 4.7,
    weight: '500ml',
    brand: 'MediterraneanGold'
  },
  {
    id: '12',
    name: 'Coconut Oil',
    price: 8.99,
    image: 'https://images.pexels.com/photos/2528118/pexels-photo-2528118.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'COOKING OILS',
    description: 'Organic virgin coconut oil',
    inStock: true,
    rating: 4.5,
    weight: '400ml',
    brand: 'TropicalPure'
  },
  
  // VEGETABLES
  {
    id: '13',
    name: 'Fresh Tomatoes',
    price: 2.99,
    image: 'https://images.pexels.com/photos/533280/pexels-photo-533280.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'VEGETABLES',
    description: 'Fresh, ripe tomatoes perfect for salads and cooking',
    inStock: true,
    rating: 4.3,
    weight: '1kg',
    brand: 'FarmFresh'
  },
  {
    id: '14',
    name: 'Organic Carrots',
    price: 1.99,
    image: 'https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'VEGETABLES',
    description: 'Organic carrots, sweet and crunchy',
    inStock: true,
    rating: 4.6,
    weight: '500g',
    brand: 'OrganicFarm'
  },
  
  // GRAINS & FLOURS
  {
    id: '15',
    name: 'Basmati Rice',
    price: 7.99,
    image: 'https://images.pexels.com/photos/723198/pexels-photo-723198.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'GRAINS & FLOURS',
    description: 'Premium quality basmati rice',
    inStock: true,
    rating: 4.8,
    weight: '2kg',
    brand: 'GrainMaster'
  },
  {
    id: '16',
    name: 'Whole Wheat Flour',
    price: 3.99,
    image: 'https://images.pexels.com/photos/4198019/pexels-photo-4198019.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'GRAINS & FLOURS',
    description: 'Stone ground whole wheat flour',
    inStock: true,
    rating: 4.4,
    weight: '1kg',
    brand: 'MillStone'
  },
];

export const featuredProducts = products.slice(0, 6);

export const carouselItems = [
  {
    id: '1',
    title: 'Fresh Groceries Delivered',
    subtitle: 'Shop from the comfort of your home',
    image: 'https://images.pexels.com/photos/264636/pexels-photo-264636.jpeg?auto=compress&cs=tinysrgb&w=800',
    cta: 'Shop Now'
  },
  {
    id: '2',
    title: 'Organic & Natural Products',
    subtitle: 'Healthy choices for your family',
    image: 'https://images.pexels.com/photos/1458671/pexels-photo-1458671.jpeg?auto=compress&cs=tinysrgb&w=800',
    cta: 'Explore'
  },
  {
    id: '3',
    title: 'Special Offers',
    subtitle: 'Save up to 30% on selected items',
    image: 'https://images.pexels.com/photos/2292837/pexels-photo-2292837.jpeg?auto=compress&cs=tinysrgb&w=800',
    cta: 'View Deals'
  },
];