import { products, getProduct } from './data/products';
import { BUSINESS } from './config/business';

export type PageMeta = { title: string; description: string; image: string; type?: string; noindex?: boolean };
const homeImage = '/manus-storage/public/async-images/W20JWdDQLLw6nCaTDqJWLa/image-1.webp';
const pages: Record<string, PageMeta> = {
  '/': { title: 'Banny Guruji | Timeless Memories. Royal Elegance.', description: 'Discover thoughtfully crafted photo frames that give your cherished memories a beautiful place at home.', image: homeImage },
  '/shop': { title: 'Shop Photo Frames | Banny Guruji', description: 'Explore demonstration photo frame styles by category, size, material and colour. Prices are available on request.', image: homeImage },
  '/collections': { title: 'Frame Collections | Banny Guruji', description: 'Browse royal, wooden, golden and modern photo frame collections from Banny Guruji.', image: homeImage },
  '/wishlist': { title: 'Your Wishlist | Banny Guruji', description: 'Your saved photo frames on Banny Guruji.', image: homeImage, noindex: true },
  '/cart': { title: 'Shopping Bag | Banny Guruji', description: 'Review your selected photo frames and sizes before continuing to checkout.', image: homeImage, noindex: true },
  '/checkout': { title: 'Checkout | Banny Guruji', description: 'Share your details and review a WhatsApp order enquiry for Banny Guruji photo frames.', image: homeImage, noindex: true },
  '/about-us': { title: 'About Banny Guruji | Our Vision', description: BUSINESS.introduction, image: homeImage },
  '/contact-us': { title: 'Contact Banny Guruji', description: 'Contact Banny Guruji by phone or WhatsApp, or send a product enquiry directly to our team.', image: homeImage },
  '/privacy-policy': { title: 'Privacy Policy | Banny Guruji', description: 'How this static storefront handles information you choose to share.', image: homeImage },
  '/terms-and-conditions': { title: 'Terms and Conditions | Banny Guruji', description: 'Terms for browsing the Banny Guruji demonstration photo-frame catalogue and contacting the business.', image: homeImage },
  '/shipping-policy': { title: 'Shipping Policy | Banny Guruji', description: 'Shipping details are confirmed directly with Banny Guruji before an order is agreed.', image: homeImage },
  '/return-and-refund-policy': { title: 'Return and Refund Policy | Banny Guruji', description: 'Contact Banny Guruji to confirm return and refund terms before placing an order.', image: homeImage },
};

export function getPageMeta(path: string): PageMeta {
  const pathname = path.split('?')[0].replace(/\/$/, '') || '/';
  if (pathname.startsWith('/product/')) {
    const product = getProduct(pathname.split('/')[2]);
    if (product) return { title: `${product.name} | Banny Guruji`, description: product.description, image: product.image, type: 'product' };
    return { title: 'Product Not Found | Banny Guruji', description: 'This demonstration product is not available in the current catalogue.', image: homeImage, noindex: true };
  }
  return pages[pathname] || { title: 'Page Not Found | Banny Guruji', description: 'This page is not available. Explore the Banny Guruji frame collection.', image: homeImage, noindex: true };
}

export const prerenderPaths = [
  '/', '/shop', '/collections', '/wishlist', '/cart', '/checkout', '/about-us', '/contact-us',
  '/privacy-policy', '/terms-and-conditions', '/shipping-policy', '/return-and-refund-policy',
  ...products.map((product) => `/product/${product.id}`),
];
