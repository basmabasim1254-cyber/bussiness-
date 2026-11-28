export type CategoryId = 'all' | 'laundry' | 'floor' | 'kitchen-bath';

export interface ProductVariant {
  id: string;
  label: string;
  volume: string;
  price: number;
  note?: string;
  swatchHex?: string;
}

export interface Product {
  id: string;
  name: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  image: string;
  variants: ProductVariant[];
}

export interface CartItem {
  productId: string;
  productName: string;
  categoryLabel: string;
  variantId: string;
  variantLabel: string;
  volume: string;
  unitPrice: number;
  image: string;
  quantity: number;
}

export const BUSINESS_INFO = {
  name: 'B & B Enterprises',
  phone: '7418259881',
  phoneFormatted: '+91 74182 59881',
  whatsappDigits: '917418259881',
  addressLine: 'Perumanadu, Pudukkottai',
  fullAddress: 'Perumanadu, Pudukkottai, Tamil Nadu',
  deliveryArea: 'Free Home Delivery inside Pudukkottai',
  paymentMethods: 'Cash on Delivery & Online Payment Available',
  heroImage: '/src/assets/images/hero_cleaning_collection_1795765232602.jpg',
};

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'All Products' },
  { id: 'laundry', label: 'Laundry Care' },
  { id: 'floor', label: 'Floor & Surface' },
  { id: 'kitchen-bath', label: 'Kitchen & Bath' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'liquid-detergent',
    name: 'Liquid Detergent',
    category: 'laundry',
    categoryLabel: 'Laundry Care',
    shortDescription: 'Low-foam high-efficiency wash formula for top-load, front-load, and bucket washing.',
    fullDescription:
      'Deep-cleaning liquid laundry detergent engineered to lift tough grease and collar stains while keeping fabric colors bright and soft. Rinses cleanly without chalky residue.',
    highlights: [
      'Safe for both washing machines and hand wash',
      '5 Litre value can saves ₹100 over single bottles',
      'Fresh clean scent with gentle fabric care',
    ],
    image: '/src/assets/images/product_liquid_detergent_1795765231748.jpg',
    variants: [
      {
        id: 'detergent-1l',
        label: '1 Litre',
        volume: '1 Litre Bottle',
        price: 120,
      },
      {
        id: 'detergent-5l',
        label: '5 Litre Can',
        volume: '5 Litre Handle Can',
        price: 500,
        note: 'Save ₹100',
      },
    ],
  },
  {
    id: 'floor-cleaner',
    name: 'Fragrant Floor Cleaner',
    category: 'floor',
    categoryLabel: 'Floor & Surface',
    shortDescription: 'Streak-free hygienic floor wash in Jasmine, Lemon, and Rose botanical blends.',
    fullDescription:
      'Formulated for granite, marble, ceramic tiles, and mosaic floors. Leaves surfaces sparkling clean with long-lasting botanical fragrance and rapid drying.',
    highlights: [
      'Available in Jasmine, Lemon, and Rose scents',
      'Non-sticky shine safe for bare feet',
      'Concentrated 1 Litre bottle for daily mopping',
    ],
    image: '/src/assets/images/product_floor_cleaner_1795765231842.jpg',
    variants: [
      {
        id: 'floor-jasmine-1l',
        label: 'Jasmine',
        volume: '1 Litre Bottle',
        price: 130,
        swatchHex: '#F3EFE0',
      },
      {
        id: 'floor-lemon-1l',
        label: 'Lemon',
        volume: '1 Litre Bottle',
        price: 125,
        swatchHex: '#EAB308',
      },
      {
        id: 'floor-rose-1l',
        label: 'Rose',
        volume: '1 Litre Bottle',
        price: 125,
        swatchHex: '#F472B6',
      },
    ],
  },
  {
    id: 'comfort-conditioner',
    name: 'Comfort Fabric Conditioner',
    category: 'laundry',
    categoryLabel: 'Laundry Care',
    shortDescription: 'After-wash fabric softener for plush softness and lasting freshness in Pink or Blue.',
    fullDescription:
      'Nourishes cotton, linen, and everyday wear during the final rinse cycle. Reduces static cling, eases ironing, and leaves clothes delicately perfumed all day.',
    highlights: [
      'Choice of Pink floral or Blue fresh breeze',
      'Keeps towels and cotton garments soft',
      'Just one capful per full wash load',
    ],
    image: '/src/assets/images/product_fabric_conditioner_1795765233158.jpg',
    variants: [
      {
        id: 'comfort-pink-1l',
        label: 'Pink Colour',
        volume: '1 Litre Bottle',
        price: 150,
        swatchHex: '#F9A8D4',
      },
      {
        id: 'comfort-blue-1l',
        label: 'Blue Colour',
        volume: '1 Litre Bottle',
        price: 150,
        swatchHex: '#7DD3FC',
      },
    ],
  },
  {
    id: 'toilet-cleaner',
    name: 'Thick Liquid Toilet Cleaner',
    category: 'kitchen-bath',
    categoryLabel: 'Kitchen & Bath',
    shortDescription: 'High-viscosity angled-neck formula for hard-water stains and deep bathroom hygiene.',
    fullDescription:
      'Thick clinging liquid coats ceramic surfaces evenly to dissolve limescale, rust marks, and stubborn mineral deposits while neutralizing bathroom odors.',
    highlights: [
      'Angled nozzle reaches cleanly under the rim',
      'Removes tough hard-water yellowing',
      'Rich thick gel formula for thorough coverage',
    ],
    image: '/src/assets/images/product_toilet_cleaner_1795765233365.jpg',
    variants: [
      {
        id: 'toilet-1l',
        label: '1 Litre',
        volume: '1 Litre Bottle',
        price: 125,
      },
    ],
  },
  {
    id: 'dishwash-liquid',
    name: 'Concentrated Dishwash Liquid',
    category: 'kitchen-bath',
    categoryLabel: 'Kitchen & Bath',
    shortDescription: 'Grease-cutting citrus gel gentle on hands, available in 1 Litre and 5 Litre packs.',
    fullDescription:
      'Cuts through burnt-on oil and masala residue from stainless steel, brass, ceramic, and non-stick cookware with minimal foam waste and zero lingering taste.',
    highlights: [
      'Tough on cooking grease, gentle on skin',
      '5 Litre bulk can ideal for homes & kitchens',
      'Saves ₹100 when choosing the 5 Litre can',
    ],
    image: '/src/assets/images/product_dishwash_liquid_1795765232875.jpg',
    variants: [
      {
        id: 'dishwash-1l',
        label: '1 Litre',
        volume: '1 Litre Bottle',
        price: 120,
      },
      {
        id: 'dishwash-5l',
        label: '5 Litre Can',
        volume: '5 Litre Bulk Can',
        price: 500,
        note: 'Save ₹100',
      },
    ],
  },
  {
    id: 'phenol-cleaner',
    name: 'Disinfectant Phenol',
    category: 'floor',
    categoryLabel: 'Floor & Surface',
    shortDescription: 'Everyday surface disinfectant in Yellow and Pink options for homes and commercial floors.',
    fullDescription:
      'Economical and effective pine-fresh disinfectant phenol designed for daily mopping of verandas, bathrooms, hostels, shops, and institutional corridors.',
    highlights: [
      'Available in Yellow and Pink colour variants',
      'Effective odor control and surface sanitation',
      'High-value ₹70 per 1 Litre bottle',
    ],
    image: '/src/assets/images/product_phenol_cleaner_1795765236012.jpg',
    variants: [
      {
        id: 'phenol-yellow-1l',
        label: 'Yellow',
        volume: '1 Litre Bottle',
        price: 70,
        swatchHex: '#FACC15',
      },
      {
        id: 'phenol-pink-1l',
        label: 'Pink',
        volume: '1 Litre Bottle',
        price: 70,
        swatchHex: '#F472B6',
      },
    ],
  },
];
