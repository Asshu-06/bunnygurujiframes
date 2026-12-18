# Banny Guruji

A static React/Vite storefront for premium photo frames. There is no backend, database, customer account, online payment gateway or order API. Cart and wishlist data are stored in the browser. Orders and enquiries are prefilled into WhatsApp; customers still review and send messages themselves.

## Run locally

```bash
pnpm install
pnpm dev
```

## Build for static hosting

```bash
VITE_SITE_URL=https://your-real-domain.example pnpm build
```

Set `VITE_SITE_URL` to the verified public HTTPS site origin (without a guessed domain) before the production build. This enables absolute canonical/Open Graph URLs and writes `dist/sitemap.xml` and the sitemap line in `dist/robots.txt`. Without a configured origin, the route HTML still receives page-specific titles, descriptions and social text metadata; absolute tags and sitemap generation are intentionally skipped.

The build prerenders home, collection, shop, cart, checkout, about, contact, policy and all sample product routes into `dist/`. Use `dist/` as the static publish directory on Netlify, Vercel or Hostinger. Hostinger's Apache setup includes `public/.htaccess`; Netlify and Vercel serve the generated `404.html` for unknown paths.

## Central configuration

- `src/data/products.ts` — sample product names, copy, image URLs, materials, colours, category links, available size IDs and optional per-size prices. Empty prices intentionally display “Price on Request.”
- `src/data/categories.ts` — category labels, descriptions and image URLs.
- `src/data/sizes.ts` — the six temporary size options and display proportions.
- `src/config/business.ts` — confirmed WhatsApp number and placeholders for verified email, address, founder photograph, founder details and social links.

Replace demonstration imagery, sizes, product details and founder placeholders with approved production assets and information before accepting live orders. Generated image assets are served from Manus public storage URLs in the sample catalog; replace with owned, licensed, or approved URLs for an external deployment if those URLs are not available there.

## Routes

`/`, `/shop`, `/collections`, `/product/:slug`, `/wishlist`, `/cart`, `/checkout`, `/about-us`, `/contact-us`, `/privacy-policy`, `/terms-and-conditions`, `/shipping-policy`, and `/return-and-refund-policy`.
