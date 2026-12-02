import type { Category, Product } from '@/types';
import type { Collection, CollectionDetailResponse } from '@/services/collectionService';

export const DEMO_CATEGORIES: Category[] = [
  { id: 1, name: 'Earrings', slug: 'earrings', sort_order: 1, status: 'ACTIVE', image_url: '/images/products/na_elegant_earrings.jpg' },
  { id: 2, name: 'Necklaces', slug: 'necklaces', sort_order: 2, status: 'ACTIVE', image_url: '/images/products/na_kundan_choker.jpg' },
  { id: 3, name: 'Chains', slug: 'chains', sort_order: 3, status: 'ACTIVE', image_url: '/images/products/rel_classic_pearl.jpg' },
  { id: 4, name: 'Rings', slug: 'rings', sort_order: 4, status: 'ACTIVE', image_url: '/images/products/col_pearl_elegance.jpg' },
  { id: 5, name: 'Bracelets', slug: 'bracelets', sort_order: 5, status: 'ACTIVE', image_url: '/images/products/col_beaded_charm.jpg' },
  { id: 6, name: 'Bridal & Temple', slug: 'bridal-temple', sort_order: 6, status: 'ACTIVE', image_url: '/images/products/na_traditional_haram.jpg' },
];

function makeDemoProduct(input: {
  id: number;
  category_id: number;
  categorySlug: string;
  categoryName: string;
  name: string;
  slug: string;
  sku: string;
  price: number;
  mrp: number;
  image: string;
  description: string;
  gender?: 'WOMEN' | 'MEN' | 'UNISEX';
  is_new?: boolean;
  is_best_seller?: boolean;
  is_featured?: boolean;
  color?: string;
}): Product {
  return {
    id: input.id,
    category_id: input.category_id,
    name: input.name,
    slug: input.slug,
    sku: input.sku,
    short_description: input.description,
    description: input.description,
    brand: 'BEADSBLISS',
    gender: input.gender || 'WOMEN',
    status: 'ACTIVE',
    is_featured: input.is_featured ?? true,
    is_new: input.is_new ?? true,
    is_best_seller: input.is_best_seller ?? true,
    price: input.price,
    mrp: input.mrp,
    rating: 4.8,
    review_count: 24,
    category: {
      id: input.category_id,
      name: input.categoryName,
      slug: input.categorySlug,
      sort_order: input.category_id,
      status: 'ACTIVE',
    },
    images: [
      {
        id: input.id * 10 + 1,
        product_id: input.id,
        image_url: input.image,
        alt_text: input.name,
        sort_order: 1,
        is_primary: true,
      },
    ],
    variants: [
      {
        id: input.id * 100 + 1,
        product_id: input.id,
        sku: `${input.sku}-FS`,
        size: 'Free Size',
        color: input.color || 'Royal Gold',
        price: input.price,
        mrp: input.mrp,
        stock: 20,
        low_stock_threshold: 5,
        status: 'ACTIVE',
      },
    ],
  };
}

export const DEMO_PRODUCTS: Product[] = [
  makeDemoProduct({
    id: 1,
    category_id: 2,
    categorySlug: 'necklaces',
    categoryName: 'Necklaces',
    name: 'Royal Kundan Choker Necklace Set',
    slug: 'royal-kundan-choker-necklace-set',
    sku: 'BB-KUN-CHK-001',
    price: 3499,
    mrp: 4999,
    image: '/images/products/na_kundan_choker.jpg',
    description: 'Handcrafted Kundan choker set with matching drop earrings and pearl accents.',
  }),
  makeDemoProduct({
    id: 2,
    category_id: 1,
    categorySlug: 'earrings',
    categoryName: 'Earrings',
    name: 'Handcrafted Pearl Drop Jhumkas',
    slug: 'handcrafted-pearl-drop-jhumkas',
    sku: 'BB-EAR-JHM-002',
    price: 1599,
    mrp: 2299,
    image: '/images/products/rel_pearl_jhumkas.jpg',
    description: 'Traditional 18k gold-plated jhumkas finished with lightweight pearl drop fringe.',
  }),
  makeDemoProduct({
    id: 3,
    category_id: 6,
    categorySlug: 'bridal-temple',
    categoryName: 'Bridal & Temple',
    name: 'Maharani Kundan Bridal Haram',
    slug: 'maharani-kundan-bridal-haram',
    sku: 'BB-KUN-HRM-003',
    price: 5999,
    mrp: 7999,
    image: '/images/products/na_traditional_haram.jpg',
    description: 'Regal long Kundan & pearl bridal haram with antique gold finish.',
  }),
  makeDemoProduct({
    id: 4,
    category_id: 2,
    categorySlug: 'necklaces',
    categoryName: 'Necklaces',
    name: 'Emerald Kundan Heritage Necklace',
    slug: 'emerald-kundan-heritage-necklace',
    sku: 'BB-KUN-EMR-004',
    price: 4499,
    mrp: 6499,
    image: '/images/products/na_green_stone.jpg',
    description: 'Emerald green cabochon stone & Kundan festive collar necklace.',
    color: 'Emerald Gold',
  }),
  makeDemoProduct({
    id: 5,
    category_id: 3,
    categorySlug: 'chains',
    categoryName: 'Chains',
    name: 'Classic Pearl Layered Chain Necklace',
    slug: 'festive-pearl-layered-kundan-set',
    sku: 'BB-CHN-PRL-005',
    price: 3899,
    mrp: 5499,
    image: '/images/products/na_pearl_layered.jpg',
    description: 'Multi-layered pearl & gold-plated chain necklace for festive and evening wear.',
    color: 'Pearl Gold',
  }),
  makeDemoProduct({
    id: 6,
    category_id: 1,
    categorySlug: 'earrings',
    categoryName: 'Earrings',
    name: 'Rajwadi Kundan Chandbali Earrings',
    slug: 'rajwadi-kundan-chandbali-earrings',
    sku: 'BB-EAR-CHB-006',
    price: 1999,
    mrp: 2799,
    image: '/images/products/na_elegant_earrings.jpg',
    description: 'Lightweight crescent Kundan chandbalis with delicate pearl drops.',
  }),
  makeDemoProduct({
    id: 7,
    category_id: 5,
    categorySlug: 'bracelets',
    categoryName: 'Bracelets',
    name: 'Beaded Charm & Pearl Bracelet',
    slug: 'beaded-charm-pearl-bracelet',
    sku: 'BB-BRC-CHM-007',
    price: 899,
    mrp: 1299,
    image: '/images/products/col_beaded_charm.jpg',
    description: 'Anti-tarnish everyday beaded charm bracelet crafted for effortless layering.',
    gender: 'UNISEX',
  }),
  makeDemoProduct({
    id: 8,
    category_id: 3,
    categorySlug: 'chains',
    categoryName: 'Chains',
    name: 'Dainty Pearl Pendant Gold Chain',
    slug: 'dainty-pearl-pendant-gold-chain',
    sku: 'BB-CHN-GDL-008',
    price: 949,
    mrp: 1499,
    image: '/images/products/rel_classic_pearl.jpg',
    description: 'Waterproof anti-tarnish 18k gold-plated chain with a luminous freshwater pearl drop.',
    gender: 'UNISEX',
  }),
  makeDemoProduct({
    id: 9,
    category_id: 4,
    categorySlug: 'rings',
    categoryName: 'Rings',
    name: 'Celestial Pearl Statement Ring',
    slug: 'celestial-pearl-statement-ring',
    sku: 'BB-RNG-PRL-009',
    price: 799,
    mrp: 1199,
    image: '/images/products/col_pearl_elegance.jpg',
    description: 'Adjustable gold-plated statement ring set with luminous pearls.',
  }),
  makeDemoProduct({
    id: 10,
    category_id: 6,
    categorySlug: 'bridal-temple',
    categoryName: 'Bridal & Temple',
    name: 'Temple Heritage Lakshmi Necklace Set',
    slug: 'temple-heritage-lakshmi-necklace-set',
    sku: 'BB-TMP-LKS-010',
    price: 5499,
    mrp: 7499,
    image: '/images/products/col_temple_necklace.jpg',
    description: 'Traditional South Indian temple necklace set with antique gold detailing.',
  }),
];

export const DEMO_COLLECTIONS: Collection[] = [
  {
    id: 1,
    name: 'Earrings',
    slug: 'earrings',
    description: 'Handcrafted Kundan jhumkas, chandbalis, and anti-tarnish hoops.',
    image_url: '/images/products/na_elegant_earrings.jpg',
    banner_url: '/images/products/na_elegant_earrings.jpg',
    status: 'ACTIVE',
    sort_order: 1,
    products_count: 2,
  },
  {
    id: 2,
    name: 'Chains',
    slug: 'chains',
    description: 'Sleek layered chains, dainty pearl pendants, and everyday neckpieces.',
    image_url: '/images/products/rel_classic_pearl.jpg',
    banner_url: '/images/products/rel_classic_pearl.jpg',
    status: 'ACTIVE',
    sort_order: 2,
    products_count: 2,
  },
  {
    id: 3,
    name: 'Rings',
    slug: 'rings',
    description: 'Minimal stacking rings, crystal bands, and pearl statement rings.',
    image_url: '/images/products/col_pearl_elegance.jpg',
    banner_url: '/images/products/col_pearl_elegance.jpg',
    status: 'ACTIVE',
    sort_order: 3,
    products_count: 2,
  },
  {
    id: 4,
    name: 'Bracelets',
    slug: 'bracelets',
    description: 'Modern anti-tarnish cuffs, beaded charms, and everyday wristwear.',
    image_url: '/images/products/col_beaded_charm.jpg',
    banner_url: '/images/products/col_beaded_charm.jpg',
    status: 'ACTIVE',
    sort_order: 4,
    products_count: 2,
  },
  {
    id: 5,
    name: 'Necklaces',
    slug: 'necklaces',
    description: 'Royal Kundan chokers, layered pearl sets, and temple necklaces.',
    image_url: '/images/products/na_kundan_choker.jpg',
    banner_url: '/images/products/na_kundan_choker.jpg',
    status: 'ACTIVE',
    sort_order: 5,
    products_count: 4,
  },
  {
    id: 11,
    name: 'BeadsBliss Curated Favourites',
    slug: 'beadsbliss-favourite',
    description: 'Our most-loved signature pieces handpicked by BeadsBliss.',
    image_url: '/images/products/col_pearl_elegance.jpg',
    banner_url: '/images/products/col_pearl_elegance.jpg',
    status: 'ACTIVE',
    sort_order: 6,
    products_count: 6,
  },
  {
    id: 16,
    name: 'Royal Kundan & Festive',
    slug: 'kundan-festive',
    description: 'Heirloom-inspired Kundan chokers, bridal harams, and festive earrings.',
    image_url: '/images/products/na_kundan_choker.jpg',
    banner_url: '/images/products/na_kundan_choker.jpg',
    status: 'ACTIVE',
    sort_order: 7,
    products_count: 6,
  },
  {
    id: 10,
    name: 'Exclusive 999 Collection',
    slug: 'exclusive-999',
    description: 'Anti-tarnish everyday luxury jewellery under ₹999.',
    image_url: '/images/products/col_beaded_charm.jpg',
    banner_url: '/images/products/col_beaded_charm.jpg',
    status: 'ACTIVE',
    sort_order: 8,
    products_count: 3,
  },
  {
    id: 17,
    name: 'Beaded Charm Collection',
    slug: 'beaded-charm-collection',
    description: 'Playful beaded bracelets, layered chains, and everyday charms.',
    image_url: '/images/products/col_beaded_charm.jpg',
    banner_url: '/images/products/col_beaded_charm.jpg',
    status: 'ACTIVE',
    sort_order: 9,
    products_count: 3,
  },
];

const COLLECTION_PRODUCT_SLUGS: Record<string, string[]> = {
  earrings: ['handcrafted-pearl-drop-jhumkas', 'rajwadi-kundan-chandbali-earrings'],
  chains: ['dainty-pearl-pendant-gold-chain', 'festive-pearl-layered-kundan-set'],
  rings: ['celestial-pearl-statement-ring', 'beaded-charm-pearl-bracelet'],
  bracelets: ['beaded-charm-pearl-bracelet', 'dainty-pearl-pendant-gold-chain'],
  necklaces: [
    'royal-kundan-choker-necklace-set',
    'maharani-kundan-bridal-haram',
    'emerald-kundan-heritage-necklace',
    'temple-heritage-lakshmi-necklace-set',
  ],
  'kundan-festive': [
    'maharani-kundan-bridal-haram',
    'emerald-kundan-heritage-necklace',
    'festive-pearl-layered-kundan-set',
    'rajwadi-kundan-chandbali-earrings',
    'royal-kundan-choker-necklace-set',
    'handcrafted-pearl-drop-jhumkas',
  ],
  'exclusive-999': [
    'beaded-charm-pearl-bracelet',
    'dainty-pearl-pendant-gold-chain',
    'celestial-pearl-statement-ring',
  ],
  'beaded-charm-collection': [
    'beaded-charm-pearl-bracelet',
    'dainty-pearl-pendant-gold-chain',
    'celestial-pearl-statement-ring',
  ],
};

function applyProductFilters(
  items: Product[],
  params?: {
    search?: string;
    category_slug?: string;
    gender?: string;
    min_price?: number;
    max_price?: number;
    sort?: string;
    is_featured?: boolean;
  }
): Product[] {
  let result = [...items];

  if (params?.search?.trim()) {
    const q = params.search.trim().toLowerCase();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (p.description || '').toLowerCase().includes(q) ||
        (p.category?.name || '').toLowerCase().includes(q)
    );
  }

  if (params?.category_slug) {
    result = result.filter((p) => p.category?.slug === params.category_slug);
  }

  if (params?.gender && params.gender !== 'ALL') {
    result = result.filter(
      (p) => p.gender.toUpperCase() === params.gender!.toUpperCase() || p.gender === 'UNISEX'
    );
  }

  if (typeof params?.min_price === 'number') {
    result = result.filter((p) => (p.price || 0) >= params.min_price!);
  }

  if (typeof params?.max_price === 'number') {
    result = result.filter((p) => (p.price || 0) <= params.max_price!);
  }

  if (params?.is_featured) {
    result = result.filter((p) => p.is_featured);
  }

  switch (params?.sort) {
    case 'price_asc':
      result.sort((a, b) => (a.price || 0) - (b.price || 0));
      break;
    case 'price_desc':
      result.sort((a, b) => (b.price || 0) - (a.price || 0));
      break;
    default:
      break;
  }

  return result;
}

export function getDemoProducts(params?: {
  search?: string;
  category_slug?: string;
  gender?: string;
  min_price?: number;
  max_price?: number;
  sort?: string;
  is_featured?: boolean;
}): Product[] {
  return applyProductFilters(DEMO_PRODUCTS, params);
}

export function getDemoProductBySlug(slug: string): Product | undefined {
  return (
    DEMO_PRODUCTS.find((p) => p.slug === slug) ||
    DEMO_PRODUCTS.find((p) => p.slug.includes(slug) || slug.includes(p.slug)) ||
    DEMO_PRODUCTS[0]
  );
}

export function getDemoCollectionBySlug(
  slug: string,
  params?: {
    search?: string;
    gender?: string;
    min_price?: number;
    max_price?: number;
    sort?: string;
  }
): CollectionDetailResponse {
  const normalizedSlug = slug.toLowerCase();
  const collection =
    DEMO_COLLECTIONS.find((c) => c.slug === normalizedSlug) || {
      id: 99,
      name: normalizedSlug
        .split('-')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' '),
      slug: normalizedSlug,
      description: 'Handcrafted anti-tarnish and gold-plated jewellery curated by BeadsBliss.',
      image_url: '/images/products/na_kundan_choker.jpg',
      banner_url: '/images/products/na_kundan_choker.jpg',
      status: 'ACTIVE' as const,
      sort_order: 99,
    };

  const mappedSlugs = COLLECTION_PRODUCT_SLUGS[normalizedSlug];
  const baseProducts = mappedSlugs
    ? DEMO_PRODUCTS.filter((p) => mappedSlugs.includes(p.slug))
    : DEMO_PRODUCTS.slice(0, 6);

  const products = applyProductFilters(
    baseProducts.length > 0 ? baseProducts : DEMO_PRODUCTS.slice(0, 6),
    params
  );

  return {
    collection: { ...collection, products_count: products.length },
    products,
  };
}
