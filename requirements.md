# Banny Guruji — Product Requirements

## Product
A static, responsive premium photo-frame storefront. The design follows the brief's royal burgundy, antique gold and ivory palette and the requested Cinzel, Playfair Display and Poppins typography. No supplied screenshot files were present, so the written design brief is the design reference.

## Routes
Home, Shop, Collections, Product Details, Wishlist, Cart, Checkout, About Us, Contact Us, Privacy Policy, Terms and Conditions, Shipping Policy, Return and Refund Policy, and a branded not-found page.

## Shopping behavior
- Product discovery supports search, category, size, material, colour, price when configured, sorting, count, clear filters, and a mobile filter drawer.
- Product details show product imagery, description, material, colour, orientation, selectable size, quantity, wishlist and add-to-cart controls.
- A valid size is required before a product can be added to cart.
- Cart and wishlist are saved in LocalStorage. Distinct product-size variants are distinct cart lines.
- Product prices are optional. Missing prices display “Price on Request”; no zero prices are fabricated. Delivery fees remain “To be confirmed.”
- Checkout collects customer details, reviews the order, and offers a WhatsApp handoff. It does not collect online payments, claim a verified order, or clear the cart after opening WhatsApp.
- WhatsApp handoff encodes all products and customer details into a message to +91 6301254169. The customer must send it manually.

## Content and truthfulness
- Products are clearly marked as demonstration products.
- Founder identity/photo, business email, postal address and social media remain placeholders until supplied. Do not present generated imagery as the founder.
- No invented ratings, reviews, sales figures, achievements or promotional claims.

## Static and deployable
- No database, authentication, server API, payment gateway or external checkout.
- Static React/Vite/TypeScript frontend with Tailwind CSS, Framer Motion, React Router DOM and Lucide icons.
- Route-level metadata and prerendered content; sitemap generation uses an explicitly configured site origin, never a guessed domain.
- Include sitemap/robots support, static route fallback and accessible semantic/responsive UI for Netlify, Vercel or Hostinger.
