import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Heart, Minus, Plus, Ruler, ShoppingBag, X, ZoomIn } from 'lucide-react';
import { getProduct, getPrice, getPriceLabel, products } from '../data/products';
import { getSize } from '../data/sizes';
import { ProductGrid } from '../components/ProductCard';
import { useStore } from '../state/StoreContext';
import { productInquiry } from '../utils/whatsapp';
import { NotFoundPage } from './NotFoundPage';

const views = [
  { label: 'Full view', className: 'view-full' },
  { label: 'Frame detail', className: 'view-detail' },
  { label: 'Finish detail', className: 'view-finish' },
];

export function ProductPage() {
  const { slug } = useParams();
  const product = getProduct(slug);
  const { addItem, toggleWishlist, isWishlisted, notify } = useStore();
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeView, setActiveView] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  if (!product) return <NotFoundPage />;
  const saved = isWishlisted(product.id);
  const related = products.filter((item) => item.id !== product.id && item.categoryIds.some((category) => product.categoryIds.includes(category))).slice(0, 4);
  const add = () => {
    if (!selectedSize) { notify('Please choose an available size before adding this frame to your bag.'); return; }
    addItem(product.id, selectedSize, quantity);
  };
  return <>
    <div className="wrap breadcrumb"><Link to="/shop"><ArrowLeft size={14} /> Shop</Link><span>/</span><span>{product.name}</span></div>
    <section className="product-detail wrap">
      <div className="product-gallery">
        <button className={`product-main-image ${views[activeView].className}`} onClick={() => setZoomed(true)} aria-label="Zoom product image"><img src={product.image} alt={product.alt} /><span className="zoom-indicator"><ZoomIn size={15} /> Click to zoom</span></button>
        <div className="gallery-thumbnails" aria-label="Image views">{views.map((view, index) => <button key={view.label} className={`${activeView === index ? 'active' : ''} ${view.className}`} onClick={() => setActiveView(index)} aria-label={`Show ${view.label}`} aria-pressed={activeView === index}><img src={product.image} alt="" /><span>{view.label}</span></button>)}</div>
        <p className="gallery-note">Additional product photography can be added to the catalogue as it becomes available.</p>
      </div>
      <div className="product-detail-copy">
        <span className="eyebrow">Demonstration product</span><h1>{product.name}</h1><p className="product-detail-lede">{product.description}</p>
        <div className="detail-price">{getPriceLabel(getPrice(product, selectedSize))}<small>Prices are available on request</small></div>
        <div className="detail-specs"><div><span>Material</span><b>{product.material}</b></div><div><span>Colour</span><b>{product.color}</b></div><div><span>Orientation</span><b>{product.orientation}</b></div></div>
        <div className="size-selector"><div className="size-label-line"><label htmlFor="product-size">Choose a frame size <em>*</em></label><span><Ruler size={14} /> <Link to="/#sizes">Size guide</Link></span></div>
          <select id="product-size" value={selectedSize} onChange={(event) => setSelectedSize(event.target.value)}><option value="">Select a size</option>{product.sizes.map((sizeId) => <option key={sizeId} value={sizeId}>{getSize(sizeId)?.label || sizeId}</option>)}</select>
          <small>Available sizes shown are temporary demonstration sizes.</small>
        </div>
        <div className="quantity-row"><span>Quantity</span><div className="quantity-control"><button onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Decrease quantity"><Minus size={14} /></button><span>{quantity}</span><button onClick={() => setQuantity((value) => Math.min(99, value + 1))} aria-label="Increase quantity"><Plus size={14} /></button></div><button className={`detail-wishlist${saved ? ' is-saved' : ''}`} onClick={() => toggleWishlist(product.id)}><Heart size={17} fill={saved ? 'currentColor' : 'none'} /> {saved ? 'Saved to wishlist' : 'Add to wishlist'}</button></div>
        <div className="detail-purchase"><button className="button button-dark" onClick={add}><ShoppingBag size={17} /> Add to Bag</button><button className="button button-whatsapp" onClick={() => productInquiry(product.id, selectedSize)}><span className="whatsapp-symbol">◉</span> Buy on WhatsApp</button></div>
        <p className="delivery-note"><Check size={15} /> Delivery charges and availability are confirmed directly before an order is agreed.</p>
      </div>
      <div className="mobile-sticky-purchase"><button className="button button-dark" onClick={add}><ShoppingBag size={16} /> Add to Bag</button><button className="button button-whatsapp" onClick={() => productInquiry(product.id, selectedSize)}>WhatsApp</button></div>
    </section>
    <section className="related-section section-pad-small"><div className="wrap"><div className="section-heading"><div><span className="eyebrow">More to explore</span><h2>You may also like</h2></div><Link to="/shop" className="text-link">View all <ArrowRight size={15} /></Link></div><ProductGrid items={related} /></div></section>
    {zoomed && <div className="zoom-modal" role="dialog" aria-modal="true" aria-label={`${product.name} image zoom`} onClick={() => setZoomed(false)}><button onClick={() => setZoomed(false)} aria-label="Close zoom"><X /></button><img src={product.image} alt={product.alt} /></div>}
  </>;
}
