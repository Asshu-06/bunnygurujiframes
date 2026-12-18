# Banny Guruji — Architecture and Design

## Architecture
- Static single-page application built with React, TypeScript and Vite; React Router handles client navigation.
- Vite generates a browser bundle and a small server-rendered module. A build-time prerender script emits route-specific static HTML for public pages and all demonstration product slugs. No runtime server is required.
- Tailwind CSS is configured; handcrafted CSS provides the distinctive editorial layout and responsive visual system.
- Static catalog, categories, sample sizes, business details and contact settings live in centralized `src/data` and `src/config` modules.
- Cart and wishlist are browser-only LocalStorage state. Checkout sends an encoded order inquiry to WhatsApp; there is no backend, payment capture, authentication or order persistence.
- SEO origin is supplied as `VITE_SITE_URL` at build time. Without a verified origin, do not fabricate canonical URLs or sitemap locations.

## Design
### Design Movement
Modern Indian heirloom luxury: a contemporary ecommerce editorial layered over the warmth of a heritage frame atelier.

### Core Principles
- Rich, restrained burgundy and ivory surfaces balanced by antique-gold detailing.
- Frame imagery and strong typography do the storytelling; the interface stays calm and legible.
- Direct, accessible shopping controls and transparent “Price on Request” language.
- Refined ornament as an accent, not an obstacle to mobile shopping.

### Color Philosophy
Royal Burgundy `#480B18` and Deep Burgundy `#28070E` create intimacy and heritage; Royal Black `#160D0B` anchors text and nav. Antique Gold `#C9A45C` and Premium Gold `#E8B95E` communicate craft without looking metallic-neon. Royal Ivory `#FAF5E9` gives photography and product detail breathing room; white remains a clean content surface.

### Layout Paradigm
An editorial storefront: a split hero with a dark text bay and image-led frame vignette, an eight-piece category gallery, a proportional size selector, then ivory product collections with clear filters. Burgundy founder and footer panels create bookends. Mobile turns this into a compact shopping-app flow with a two-column catalog and persistent purchase controls on product details.

### Signature Elements
1. Crown-over-frame mark and fine antique-gold rules.
2. Burgundy velvet-like hero and founder panels with understated ornamental corners.
3. A mix of framed product photography and proportional frame silhouettes in the size selector.

### Interaction Philosophy
Every purchase control is explicit and reversible. Size selection is required before cart insertion; product-size variants remain separate. WhatsApp is a manual handoff, not a claimed completed order. Hover and focus states use fine gold lines, calm elevation and visible keyboard focus.

### Animation
Subtle fade/slide reveals, small hover lifts and an optional hero crossfade. Respect `prefers-reduced-motion`; never let animation delay navigation or shopping controls.

### Typography System
Cinzel for wordmark and primary display headings, Playfair Display for section titles, and Poppins for body copy, forms and buttons. Use the requested families with system fallbacks.

### Brand Essence
A thoughtful photo-frame atelier for people who want cherished memories to feel at home; **elegant, warm, crafted**.

### Brand Voice
Confident, intimate and composed; emphasize keepsakes and craft rather than unverifiable superiority.
- “Timeless Memories. Royal Elegance.”
- “Give your favourite moments a frame of their own.”

### Wordmark & Logo
A compact antique-gold crown over a fine rectangular frame outline, paired with a Cinzel wordmark “Banny Guruji.”

### Signature Brand Color
Royal Burgundy `#480B18`.

## Deployment
`pnpm build` emits a static `dist/` directory with prerendered route pages, a 404 document and deployment metadata. Set `VITE_SITE_URL` to the real public HTTPS origin when building for production to emit absolute canonical/Open Graph URLs and a sitemap. Do not use an assumed brand domain.
