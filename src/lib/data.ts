export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  price: number;
  origin: string;
  materials: string;
  craftMethod: string;
  culturalContext: string;
  story: string;
  headline: string;
  image: string;
  stock: number;
  artisanId?: string;
  isRare?: boolean;
  isLimited?: boolean;
}

export interface Artisan {
  id: string;
  name: string;
  role: string;
  location: string;
  bio: string;
  heritage: string;
  image: string;
  specialty: string;
  yearsOfCraft: number;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  image: string;
  category: string;
  relatedProducts: string[];
}

export const CATEGORIES = [
  'Jewellery',
  'Bags',
  'Accessories',
  'Global Finds',
  'Rare Finds',
  'Limited Editions'
];

export const ARTISANS: Artisan[] = [
  {
    id: 'artisan-1',
    name: 'Rajesh Kumar',
    role: 'Master Silversmith',
    location: 'Pushkar, Rajasthan',
    bio: 'Rajesh is a third-generation silversmith whose family has maintained a workshop in the winding alleys of Pushkar for over eighty years. He specializes in ancestral sand-casting techniques that are unique to the Thar region.',
    heritage: 'The Kumar lineage traces its craft back to the royal courts of Rajputana, where they were commissioned to create ceremonial jewelry for the nobility.',
    image: 'https://picsum.photos/seed/artisan_rajesh/800/1000',
    specialty: 'Traditional Sand Casting & Hammered Silver',
    yearsOfCraft: 35
  },
  {
    id: 'artisan-2',
    name: 'Fatima Zahra',
    role: 'Leathersmith',
    location: 'Fes, Morocco',
    bio: 'Working from one of the oldest tanneries in Fes, Fatima combines traditional vegetable tanning with contemporary geometric weaving patterns.',
    heritage: 'Fatima learned the art of leatherwork from her grandmother, who was one of the few women in her community to master the difficult art of natural pigment dyeing.',
    image: 'https://picsum.photos/seed/artisan_fatima/800/1000',
    specialty: 'Vegetable-Tanned Leather & Intricate Weaving',
    yearsOfCraft: 22
  }
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Desert Moon Ring',
    slug: 'desert-moon-ring',
    category: 'Jewellery',
    price: 185,
    origin: 'Pushkar, Rajasthan',
    materials: 'Hammered Recycled Silver',
    craftMethod: 'Traditional Sand Casting',
    culturalContext: 'Inspired by the lunar patterns observed by nomadic tribes in the Thar Desert.',
    headline: 'Silversmithing of the Infinite Horizon',
    story: 'In the heart of the Thar Desert, the silversmiths of Pushkar have long translated the celestial movements into tangible beauty. This piece is a testament to that legacy, hand-casted using ancestral techniques where each ring bears the unique mark of the sand it was formed in.',
    image: 'https://picsum.photos/seed/ring1/800/1000',
    stock: 12,
    artisanId: 'artisan-1'
  },
  {
    id: '2',
    name: 'Atlas Woven Tote',
    slug: 'atlas-woven-tote',
    category: 'Bags',
    price: 340,
    origin: 'Fes, Morocco',
    materials: 'Vegetable-Tanned Goat Leather',
    craftMethod: 'Hand-dyed & Intricate Weaving',
    culturalContext: 'A modern evolution of the traditional Berber carry-alls used for mountain trade.',
    headline: 'The Carry of a Thousand Journeys',
    story: 'Crafted in the ancient tanneries of Fes, this tote embodies the patience of Moroccan craftsmanship. The leather is treated only with natural plant dyes, resulting in a rich, earthy patina that matures beautifully over time, telling its own story of discovery.',
    image: 'https://picsum.photos/seed/bag1/800/1000',
    stock: 5,
    isLimited: true,
    artisanId: 'artisan-2'
  },
  {
    id: '3',
    name: 'Silk Horizon Scarf',
    slug: 'silk-horizon-scarf',
    category: 'Accessories',
    price: 120,
    origin: 'Varanasi, India',
    materials: 'Hand-loomed Mulberry Silk',
    craftMethod: 'Block Printed with Natural Pigments',
    culturalContext: 'Patterns derived from the architectural geometry of the Ganges ghats.',
    headline: 'Woven Light from the Eternal City',
    story: 'Each scarf is a canvas of cultural memory. Loomed by master weavers in Varanasi, the silk reflects the changing light of the sunrise over the Ganges. The block prints are applied by hand using hand-carved teak blocks, a craft that has sustained families for generations.',
    image: 'https://picsum.photos/seed/scarf1/800/1000',
    stock: 20
  },
  {
    id: '4',
    name: 'Ancestral Brass Vessel',
    slug: 'ancestral-brass-vessel',
    category: 'Rare Finds',
    price: 450,
    origin: 'Kathmandu Valley, Nepal',
    materials: 'Aged Solid Brass',
    craftMethod: 'Lost Wax Casting',
    culturalContext: 'Ceremonial vessels used in Newari rituals, now preserved as decorative history.',
    headline: 'The Weight of Sacred History',
    story: 'Discovered in a small artisan workshop in the Kathmandu Valley, this vessel is a rare example of traditional Newari metalwork. It was once part of a limited collection made for a local temple, and its weight and texture evoke a deep sense of permanence.',
    image: 'https://picsum.photos/seed/rare1/800/1000',
    stock: 1,
    isRare: true
  },
  {
    id: '5',
    name: 'Terra Cotta Bead Necklace',
    slug: 'terra-cotta-bead-necklace',
    category: 'Jewellery',
    price: 95,
    origin: 'Oaxaca, Mexico',
    materials: 'Earthy Clay Beads, Hemp Cord',
    craftMethod: 'Hand-rolled & Pit Fired',
    culturalContext: 'Reflecting the volcanic soil and ancient pottery traditions of the Oaxacan highlands.',
    headline: 'Gifts from the Volcanic Earth',
    story: 'The beads of this necklace are hand-rolled from the red clay found in the Oaxacan valleys. Fired in open pits at sunset, each bead carries a slight smoke-infused variation in color, connecting the wearer directly to the Mexican earth.',
    image: 'https://picsum.photos/seed/jewel2/800/1000',
    stock: 15
  },
  {
    id: '6',
    name: 'Nomadic Trade Blanket',
    slug: 'nomadic-trade-blanket',
    category: 'Global Finds',
    price: 280,
    origin: 'Cusco, Peru',
    materials: 'Alpaca Wool',
    craftMethod: 'Backstrap Loom Weaving',
    culturalContext: 'Traditional geometric motifs representing the Andean peaks and valleys.',
    headline: 'Warmth of the High Andes',
    story: 'Woven at an altitude of 4,000 meters, this blanket is made from the finest alpaca wool. The weavers of the Cusco region use natural dyes sourced from Andean plants and insects to create a palette that is both vibrant and deeply rooted in the landscape.',
    image: 'https://picsum.photos/seed/blanket1/800/1000',
    stock: 8
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'Handmade Jewellery Traditions of Rajasthan',
    slug: 'jewellery-traditions-rajasthan',
    excerpt: 'Exploring the intricate silverwork and ancient casting methods of the desert city of Pushkar.',
    content: 'Full editorial content about Rajasthan silversmithing...',
    author: 'Elena Rossi',
    date: 'Oct 12, 2023',
    image: 'https://picsum.photos/seed/artisan1/1200/800',
    category: 'Craftsmanship',
    relatedProducts: ['1', '5']
  },
  {
    id: '2',
    title: 'The Craft of Moroccan Leather Bags',
    slug: 'moroccan-leather-bags',
    excerpt: 'How the tanneries of Fes maintain a thousand-year-old tradition using only natural materials.',
    content: 'Full editorial content about Moroccan leather...',
    author: 'Julian Vane',
    date: 'Nov 05, 2023',
    image: 'https://picsum.photos/seed/artisan2/1200/800',
    category: 'Travel Journal',
    relatedProducts: ['2']
  }
];
