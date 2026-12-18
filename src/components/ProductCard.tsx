import { useState } from 'react';
import { Heart, MoveUpRight, ShoppingBag, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Product } from '../data/products';
import { getPrice, getPriceLabel } from '../data/products';
import { getSize } from '../data/sizes';
import { useStore } from '../state/StoreContext';
import { productInquiry } from '../utils/whatsapp';

export function ProductCard({ product }: { product: Product }) {
  const { addItem, toggleWishlist, isWishlisted } = useStore();
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || '');
  const saved = isWishlisted(product.id);
  return <article className="product-card">
    <div className="product-card-photo">
      <Link to={`/product/${product.id}`} aria-label={`View ${product.name}`}><img src={product.image} alt={product.alt} loading="lazy" /></Link>
      <span className="product-demo-tag">Sample</span>
      <button className={`favorite-button${saved ? ' is-saved' : ''}`} onClick={() => toggleWishlist(product.id)} aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}><Heart size={18} fill={saved ? 'currentColor' : 'none'} /></button>
      <Link className="product-quick-view" to={`/product/${product.id}`}>Discover <MoveUpRight size={15} /></Link>
    </div>
    <div className="product-card-info">
      <div className="product-card-titleline"><Link to={`/product/${product.id}`} className="product-name">{product.name}</Link><span className="product-material">{product.material}</span></div>
      <div className="product-card-meta"><span>{product.color}</span><span>{getPriceLabel(getPrice(product, selectedSize))}</span></div>
      <label className="mini-size-label">Choose a size
        <select value={selectedSize} onChange={(event) => setSelectedSize(event.target.value)} aria-label={`Choose a size for ${product.name}`}>
          {product.sizes.map((sizeId) => <option key={sizeId} value={sizeId}>{getSize(sizeId)?.label || sizeId}</option>)}
        </select>
      </label>
      <div className="product-actions">
        <button className="button button-dark add-button" onClick={() => addItem(product.id, selectedSize)}><ShoppingBag size={15} /> Add to Bag</button>
        <button className="button button-whatsapp buy-button" onClick={() => productInquiry(product.id, selectedSize)}><MessageCircle size={15} /> WhatsApp</button>
      </div>
    </div>
  </article>;
}

export function ProductGrid({ items }: { items: Product[] }) {
  if (!items.length) return <div className="empty-state"><p>No frames match these choices just yet.</p><Link to="/shop" className="text-link">Browse the full collection <MoveUpRight size={15} /></Link></div>;
  return <div className="product-grid">{items.map((product) => <ProductCard key={product.id} product={product} />)}</div>;
}
