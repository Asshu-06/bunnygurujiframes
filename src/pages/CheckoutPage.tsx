import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, MessageCircle } from 'lucide-react';
import { PageIntro } from '../components/Common';
import { getProduct, getPrice, getPriceLabel } from '../data/products';
import { getSize } from '../data/sizes';
import { useStore } from '../state/StoreContext';
import { openWhatsApp, orderMessage } from '../utils/whatsapp';

type Customer = { name: string; mobile: string; address: string; city: string; state: string; pin: string; requirements: string };
const emptyCustomer: Customer = { name: '', mobile: '', address: '', city: '', state: '', pin: '', requirements: '' };
const stages = ['Customer Details', 'Review Order', 'WhatsApp Order'];

function Steps({ active }: { active: number }) {
  return <div className="checkout-steps" aria-label="Checkout progress">{stages.map((stage, index) => <div className={`checkout-step${active === index + 1 ? ' current' : ''}${active > index + 1 ? ' complete' : ''}`} key={stage}><span>{active > index + 1 ? <Check size={14} /> : index + 1}</span><b>{stage}</b></div>)}</div>;
}

function OrderReview({ cart, onEdit }: { cart: ReturnType<typeof useStore>['cart']; onEdit?: () => void }) {
  const values = cart.map((line) => {
    const product = getProduct(line.productId);
    const price = product ? getPrice(product, line.size) : undefined;
    return { line, product, price };
  }).filter((item) => item.product);
  const hasUnknownPrice = values.some((item) => item.price === undefined);
  const subtotal = hasUnknownPrice ? 'Price on Request' : `₹${values.reduce((sum, item) => sum + (item.price || 0) * item.line.quantity, 0).toLocaleString('en-IN')}`;
  return <div className="review-order"><div className="review-header"><h2>Frames in your order</h2>{onEdit && <button className="text-link" onClick={onEdit}>Edit details</button>}</div>
    {values.map(({ line, product, price }) => product && <div className="review-line" key={line.lineId}><img src={product.image} alt={product.alt} /><div><b>{product.name}</b><span>{getSize(line.size)?.label || line.size} · Qty {line.quantity}</span></div><strong>{getPriceLabel(price)}</strong></div>)}
    <div className="review-total"><span>Order subtotal</span><b>{subtotal}</b></div><div className="review-total"><span>Delivery charges</span><b>To be confirmed</b></div><p className="review-disclaimer">No payment is collected here. Banny Guruji will confirm availability, final prices and delivery details directly.</p>
  </div>;
}

export function CheckoutPage() {
  const { cart } = useStore();
  const [stage, setStage] = useState(1);
  const [customer, setCustomer] = useState<Customer>(emptyCustomer);
  const [whatsappOpened, setWhatsappOpened] = useState(false);
  const update = (key: keyof Customer, value: string) => setCustomer((current) => ({ ...current, [key]: value }));
  const continueToReview = (event: FormEvent) => { event.preventDefault(); setStage(2); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const fullMessage = orderMessage(cart, customer);
  const launchWhatsApp = () => { openWhatsApp(fullMessage); setWhatsappOpened(true); };
  if (!cart.length) return <><PageIntro eyebrow="A simple, personal handoff" title="Checkout" description="Your bag is currently empty. Choose a frame before starting an order enquiry." /><section className="wrap checkout-page section-pad-small"><div className="empty-bag"><h2>Your bag is waiting for a frame.</h2><p>Explore the sample collection and add a size to continue.</p><Link to="/shop" className="button button-dark">Browse frames <ArrowRight size={16} /></Link></div></section></>;
  return <>
    <PageIntro eyebrow="A simple, personal handoff" title="Checkout" description="Share your details and review your request before continuing to WhatsApp." />
    <section className="wrap checkout-page section-pad-small">
      <Steps active={stage} />
      <div className="checkout-content">
        {stage === 1 && <form className="checkout-form panel-card" onSubmit={continueToReview}>
          <h2>Customer details</h2><p className="form-intro">We’ll use these details to prepare your WhatsApp order enquiry.</p>
          <div className="form-grid"><label>Full Name <em>*</em><input required autoComplete="name" value={customer.name} onChange={(event) => update('name', event.target.value)} placeholder="Your name" /></label>
            <label>Mobile Number <em>*</em><input required type="tel" inputMode="tel" autoComplete="tel" pattern="[+0-9() -]{10,16}" value={customer.mobile} onChange={(event) => update('mobile', event.target.value)} placeholder="Your contact number" /></label>
            <label className="form-wide">Delivery Address <em>*</em><textarea required autoComplete="street-address" rows={3} value={customer.address} onChange={(event) => update('address', event.target.value)} placeholder="House / street / locality" /></label>
            <label>City <em>*</em><input required autoComplete="address-level2" value={customer.city} onChange={(event) => update('city', event.target.value)} /></label>
            <label>State <em>*</em><input required autoComplete="address-level1" value={customer.state} onChange={(event) => update('state', event.target.value)} /></label>
            <label>PIN Code <em>*</em><input required inputMode="numeric" autoComplete="postal-code" pattern="[0-9]{6}" maxLength={6} value={customer.pin} onChange={(event) => update('pin', event.target.value)} placeholder="6-digit PIN code" /></label>
            <label className="form-wide">Additional Requirements<textarea rows={3} value={customer.requirements} onChange={(event) => update('requirements', event.target.value)} placeholder="Optional: preferred finish, orientation or questions" /></label>
          </div>
          <div className="checkout-button-row"><Link to="/cart" className="text-link"><ArrowLeft size={15} /> Back to bag</Link><button type="submit" className="button button-dark">Review Order <ArrowRight size={16} /></button></div>
          <p className="privacy-small">Your details remain in this browser until you choose to open WhatsApp. This static site does not submit them to a server.</p>
        </form>}
        {stage === 2 && <div className="checkout-review-grid"><div className="panel-card customer-review"><div className="review-header"><h2>Delivery details</h2><button className="text-link" onClick={() => setStage(1)}>Edit</button></div><p><b>{customer.name}</b><br />{customer.mobile}<br />{customer.address}<br />{customer.city}, {customer.state} {customer.pin}</p>{customer.requirements && <p><span className="muted">Additional requirements:</span><br />{customer.requirements}</p>}</div><div className="panel-card"><OrderReview cart={cart} /><div className="checkout-button-row"><button className="text-link" onClick={() => setStage(1)}><ArrowLeft size={15} /> Edit details</button><button className="button button-dark" onClick={() => { setStage(3); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Continue to WhatsApp <ArrowRight size={16} /></button></div></div></div>}
        {stage === 3 && <div className="panel-card whatsapp-order-panel"><div className="whatsapp-stage-icon"><MessageCircle size={27} /></div><span className="eyebrow">Final step</span><h2>Your order message is ready</h2><p>Review the details below. Choose “Open WhatsApp to send order” to continue to WhatsApp, then send the message yourself.</p><div className="whatsapp-preview"><pre>{fullMessage}</pre></div><button className="button button-whatsapp whatsapp-open-button" onClick={launchWhatsApp}><MessageCircle size={17} /> Open WhatsApp to send order</button>
          {whatsappOpened && <p className="handoff-note" role="status"><Check size={16} /> WhatsApp was opened. Please review and tap Send there. We cannot verify whether the message was sent, and your bag has not been cleared.</p>}
          <div className="checkout-button-row"><button className="text-link" onClick={() => setStage(2)}><ArrowLeft size={15} /> Back to review</button><Link className="text-link" to="/cart">Return to your bag</Link></div>
        </div>}
      </div>
      <div className="checkout-help"><span>Need assistance?</span><a href="https://wa.me/916301254169" target="_blank" rel="noreferrer">Chat with Banny Guruji on WhatsApp</a><span>Delivery charges: To be confirmed</span></div>
    </section>
  </>;
}
