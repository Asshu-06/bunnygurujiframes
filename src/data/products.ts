export type Product = {
  id: string;
  name: string;
  description: string;
  material: string;
  color: string;
  categoryIds: string[];
  sizes: string[];
  image: string;
  alt: string;
  orientation: 'Portrait' | 'Landscape' | 'Portrait & landscape';
  collectionIds: string[];
  priceBySize: Record<string, number>;
  originalPriceBySize?: Record<string, number>;
  isDemo: true;
};

const img = (id: string) => `/images/${id}`;

export const products: Product[] = [
  {
    id: 'ambedkar-anniversary-frame',
    name: 'Royal Antique Frame',
    description: 'An ornate antique-gold profile designed to give treasured photographs a quiet, heirloom presence. Perfect for commemorative occasions and special memories.',
    material: 'Ornamental resin & gold finish', color: 'Antique Gold',
    categoryIds: ['royal-photo-frames', 'golden-photo-frames', 'wall-photo-frames'],
    sizes: ['4x6', '5x7', '8x10', '12x16', '16x20'],
    image: img('Ambedkar Death Anniversary 01.jpg.jpeg'),
    alt: 'Ornate antique gold photo frame with commemorative design', orientation: 'Portrait & landscape',
    collectionIds: ['featured', 'royal-collections', 'best-sellers'], priceBySize: {}, isDemo: true,
  },
  {
    id: 'childrens-day-frame',
    name: 'Classic Wooden Frame',
    description: 'A timeless frame with visible wood character and a calm, classic profile for everyday memories and special celebrations.',
    material: 'Wood', color: 'Walnut Brown',
    categoryIds: ['wooden-photo-frames', 'tabletop-photo-frames'],
    sizes: ['4x6', '5x7', '8x10', '12x16'],
    image: img('childrens day.jpg.jpeg'),
    alt: 'Classic wooden picture frame styled for celebrations', orientation: 'Portrait & landscape',
    collectionIds: ['featured', 'new-arrivals'], priceBySize: {}, isDemo: true,
  },
  {
    id: 'christmas-design-frame',
    name: 'Royal Golden Frame',
    description: 'A refined gold finish and fine beaded inner edge bring a little warmth to a favourite print or photograph, perfect for festive occasions.',
    material: 'Resin & gold finish', color: 'Gold',
    categoryIds: ['golden-photo-frames', 'royal-photo-frames', 'tabletop-photo-frames'],
    sizes: ['4x6', '5x7', '8x10', '12x16', '16x20'],
    image: img('christmas design copy.jpg.jpeg'),
    alt: 'Refined gold photo frame with festive design', orientation: 'Portrait & landscape',
    collectionIds: ['featured', 'royal-collections'], priceBySize: {}, isDemo: true,
  },
  {
    id: 'demi-god-frame',
    name: 'Modern Black Frame',
    description: 'A clean, matte-black profile for contemporary rooms and crisp monochrome or colour photography, ideal for spiritual and devotional imagery.',
    material: 'Wood composite', color: 'Matte Black',
    categoryIds: ['modern-photo-frames', 'wall-photo-frames'],
    sizes: ['5x7', '8x10', '12x16', '16x20', '20x30'],
    image: img('demi god copy.jpg.jpeg'),
    alt: 'Modern matte black photo frame with devotional art', orientation: 'Portrait & landscape',
    collectionIds: ['featured', 'new-arrivals'], priceBySize: {}, isDemo: true,
  },
  {
    id: 'dsf-ranga-frame',
    name: 'Vintage Decorative Frame',
    description: 'A richly detailed aged-brass look, made for a favourite photograph that deserves a more expressive setting and lasting tribute.',
    material: 'Ornamental resin & brass finish', color: 'Aged Brass',
    categoryIds: ['royal-photo-frames', 'golden-photo-frames', 'wall-photo-frames'],
    sizes: ['4x6', '5x7', '8x10', '12x16'],
    image: img('DSF ranga garu.jpg.jpeg'),
    alt: 'Vintage decorative brass photo frame with portrait', orientation: 'Portrait',
    collectionIds: ['featured', 'royal-collections'], priceBySize: {}, isDemo: true,
  },
  {
    id: 'engineers-day-frame',
    name: 'Premium Celebration Frame',
    description: 'An elegant keepsake frame in ivory and antique gold, thoughtfully styled for professional achievements and special commemorations.',
    material: 'Resin & gold detailing', color: 'Ivory & Gold',
    categoryIds: ['gift-collections', 'customized-photo-frames', 'golden-photo-frames'],
    sizes: ['5x7', '8x10', '12x16'],
    image: img('engineers day copy.jpg.jpeg'),
    alt: 'Ivory and antique gold celebration keepsake photo frame', orientation: 'Portrait',
    collectionIds: ['featured', 'new-arrivals'], priceBySize: {}, isDemo: true,
  },
  {
    id: 'independence-day-frame',
    name: 'Minimalist Wooden Frame',
    description: 'A pared-back wood frame with a natural, easy-to-place finish for patriotic memories and national celebrations.',
    material: 'Wood', color: 'Natural Wood',
    categoryIds: ['wooden-photo-frames', 'modern-photo-frames', 'wall-photo-frames'],
    sizes: ['5x7', '8x10', '12x16', '16x20', '20x30'],
    image: img('independent day.jpg.jpeg'),
    alt: 'Coordinated frame with patriotic design', orientation: 'Portrait & landscape',
    collectionIds: ['featured', 'new-arrivals'], priceBySize: {}, isDemo: true,
  },
  {
    id: 'raksha-bandhan-frame',
    name: 'Customized Gift Frame',
    description: 'A polished gold-finish keepsake frame perfect for celebrating sibling bonds and special occasions with personalized touches.',
    material: 'Resin & brushed gold finish', color: 'Brushed Gold',
    categoryIds: ['customized-photo-frames', 'gift-collections', 'tabletop-photo-frames'],
    sizes: ['4x6', '5x7', '8x10'],
    image: img('Raksha Bandhan.jpg.jpeg'),
    alt: 'Personalized gold photo frame for Raksha Bandhan', orientation: 'Portrait',
    collectionIds: ['featured', 'royal-collections'], priceBySize: {}, isDemo: true,
  },
];

export const getProduct = (id?: string) => products.find((product) => product.id === id);
export const getPrice = (product: Product, size?: string) => (size ? product.priceBySize[size] : undefined);
export const getPriceLabel = (price?: number) => typeof price === 'number' ? `₹${price.toLocaleString('en-IN')}` : 'Price on Request';
