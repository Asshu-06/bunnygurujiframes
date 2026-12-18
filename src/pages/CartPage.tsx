import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { PageIntro } from '../components/Common';
import { getProduct, getPrice, getPriceLabel } from '../data/products';
import { getSize } from '../data/sizes';
import { useStore } from '../state/StoreContext';

function CartSummary({ lines }: { lines: ReturnType<typeof useStore>['cart'] }) {
  const pricedLines = lines.map((line) => {
    const product = getProduct(line.productId);
    const price = product ? getPrice(product, line.size) : undefined;
    return price === undefined ? undefined : price * line.quantity;
  });
  const subtotal = pricedLines.some((price) => price === undefined)
    ? 'Price on Request'
    : `₹${pricedLines.reduce<number>((total, price) => total + (price || 0), 0).toLocaleString('en-IN')}`;
  return <aside className="cart-summary"><h2>Order summary</h2><div><span>Items</span><b>{lines.reduce((total, line) => total + line.quantity, 0)}</b></div><div><span>Subtotal</span><b>{subtotal}</b></div><div><span>Delivery</span><b className="delivery-confirm">To be confirmed</b></div><p>We’ll confirm availability, final pricing and delivery charges with you before anything is agreed.</p><Link to="/checkout" className="button button-gold full-width">Continue to Checkout <ArrowRight size={16} /></Link><Link to="/shop" className="continue-link"><ArrowLeft size={15} /> Continue shopping</Link><small>No online payment is collected on this site.</small></aside>;
}

export function CartPage() {
  const { cart, updateQuantity, removeItem, addItem } = useStore();
  return <>
    <PageIntro eyebrow="Your selection" title="Shopping Bag" description="Review your chosen frames and sizes. Final prices and delivery details will be confirmed with you." />
    <section className="wrap cart-page section-pad-small">
      {!cart.length ? <div className="empty-bag"><span><ShoppingBag size={29} /></span><h2>Your bag is waiting for a frame.</h2><p>Explore the demonstration collection and add a size to start your enquiry.</p><Link to="/shop" className="button button-dark">Explore the collection <ArrowRight size={16} /></Link></div> : <div className="cart-layout">
        <div className="cart-lines"><div className="cart-lines-header"><span>Your frames ({cart.reduce((sum, line) => sum + line.quantity, 0)})</span><span>Price</span></div>
          {cart.map((line) => {
            const product = getProduct(line.productId);
            if (!product) return null;
            const price = getPrice(product, line.size);
            return <article className="cart-line" key={line.lineId}>
              <Link to={`/product/${product.id}`} className="cart-line-image"><img src={product.image} alt={product.alt} loading="lazy" /></Link>
              <div className="cart-line-info"><Link className="cart-line-title" to={`/product/${product.id}`}>{product.name}</Link><span>{product.material} · {product.color}</span>
                <label className="cart-size-select">Size<select value={line.size} onChange={(event) => { const next = event.target.value; if (next !== line.size) { removeItem(line.lineId); addItem(product.id, next, line.quantity); } }} aria-label={`Size for ${product.name}`}>{product.sizes.map((size) => <option key={size} value={size}>{getSize(size)?.label || size}</option>)}</select></label>
                <div className="quantity-control"><button onClick={() => updateQuantity(line.lineId, line.quantity - 1)} disabled={line.quantity <= 1} aria-label={`Decrease ${product.name} quantity`}><Minus size={14} /></button><span>{line.quantity}</span><button onClick={() => updateQuantity(line.lineId, line.quantity + 1)} aria-label={`Increase ${product.name} quantity`}><Plus size={14} /></button></div>
                <button className="remove-line" onClick={() => removeItem(line.lineId)}><Trash2 size={14} /> Remove</button>
              </div>
              <div className="cart-line-price">{getPriceLabel(price)}<small>{price !== undefined ? `Line total ₹${(price * line.quantity).toLocaleString('en-IN')}` : 'Selected size price to be confirmed'}</small></div>
            </article>;
          })}
        </div>
        <CartSummary lines={cart} />
      </div>}
    </section>
  </>;
}
