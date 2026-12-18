import { useState, type FormEvent, type ReactNode } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Heart, Menu, MessageCircle, Phone, Search, ShoppingBag, X } from 'lucide-react';
import { BUSINESS } from '../config/business';
import { categories } from '../data/categories';
import { useStore } from '../state/StoreContext';

function BrandLogo({ compact = false }: { compact?: boolean }) {
  return <Link to="/" className={`brand-logo${compact ? ' brand-logo-compact' : ''}`} aria-label="Banny Guruji home">
    <img 
      src="/images/logo.PNG" 
      alt="Banny Guruji Logo" 
      style={{ 
        height: compact ? '80px' : '120px', 
        width: 'auto',
        objectFit: 'contain'
      }} 
    />
  </Link>;
}

const nav = [
  { to: '/', label: 'Home' }, { to: '/shop', label: 'Shop' }, { to: '/collections', label: 'Collections' },
  { to: '/about-us', label: 'About Us' }, { to: '/contact-us', label: 'Contact Us' },
];

function Header() {
  const { cartCount, wishlist } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const submitSearch = (event: FormEvent) => {
    event.preventDefault();
    navigate(`/shop?q=${encodeURIComponent(query.trim())}`);
    setSearchOpen(false); setMenuOpen(false);
  };
  return <>
    <div className="announcement-bar">
      <div className="announcement-inner">
        <span>Premium Photo Frames</span><i /><span>Custom Frames</span><i /><span>Home &amp; Office Décor</span>
        <a href={`tel:+${BUSINESS.phoneDigits}`} className="announcement-phone"><Phone size={13} /> {BUSINESS.phoneDisplay}</a>
        <a href={BUSINESS.whatsappUrl} target="_blank" rel="noreferrer" className="announcement-wa"><MessageCircle size={13} /> Chat on WhatsApp</a>
      </div>
    </div>
    <header className="main-header">
      <div className="header-inner wrap">
        <button className="icon-button menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
        <BrandLogo />
        <nav className={`primary-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          {nav.map((item) => <NavLink key={item.to} end={item.to === '/'} to={item.to} onClick={() => setMenuOpen(false)} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>{item.label}</NavLink>)}
          <div className="mobile-menu-bottom">
            <a href={`tel:+${BUSINESS.phoneDigits}`}><Phone size={16} /> Call {BUSINESS.phoneDisplay}</a>
            <a href={BUSINESS.whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={16} /> Chat on WhatsApp</a>
          </div>
        </nav>
        <div className="header-actions">
          <button className={`icon-button${searchOpen ? ' active' : ''}`} onClick={() => setSearchOpen((open) => !open)} aria-label="Search frames"><Search /></button>
          <Link className="icon-button count-icon" to="/wishlist" aria-label={`Wishlist with ${wishlist.length} items`}><Heart /><span className="count-badge">{wishlist.length}</span></Link>
          <Link className="icon-button count-icon" to="/cart" aria-label={`Shopping bag with ${cartCount} items`}><ShoppingBag /><span className="count-badge">{cartCount}</span></Link>
          <a className="button button-gold header-order" href={BUSINESS.whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={15} /> Order on WhatsApp</a>
        </div>
      </div>
      {searchOpen && <div className="search-drop wrap"><form onSubmit={submitSearch}><Search size={18} /><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search frames, materials, styles…" aria-label="Search photo frames" /><button className="button button-dark" type="submit">Search</button><button type="button" className="icon-button" onClick={() => setSearchOpen(false)} aria-label="Close search"><X size={18} /></button></form></div>}
    </header>
  </>;
}

function Footer() {
  return <footer className="site-footer">
    <div className="footer-main wrap">
      <div className="footer-brand"><BrandLogo /><p>Thoughtfully designed photo frames for the moments you want to keep close.</p><a className="footer-contact" href={BUSINESS.whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Chat with us on WhatsApp</a></div>
      <div className="footer-column"><h3>Explore</h3><Link to="/shop">Shop all frames</Link><Link to="/collections">Collections</Link><Link to="/about-us">Our story</Link><Link to="/contact-us">Contact us</Link></div>
      <div className="footer-column"><h3>Shop by style</h3>{categories.slice(0, 4).map((category) => <Link key={category.id} to={`/shop?category=${category.id}`}>{category.name}</Link>)}</div>
      <div className="footer-column"><h3>Get in touch</h3><a href={`tel:+${BUSINESS.phoneDigits}`}><Phone size={15} /> {BUSINESS.phoneDisplay}</a><a href={BUSINESS.whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={15} /> WhatsApp us</a><span className="footer-placeholder">Business email to be added</span><span className="footer-placeholder">Business address to be confirmed</span></div>
    </div>
    <div className="footer-bottom wrap"><p>© {new Date().getFullYear()} Banny Guruji. All rights reserved.</p><div className="policy-links"><Link to="/privacy-policy">Privacy</Link><Link to="/terms-and-conditions">Terms</Link><Link to="/shipping-policy">Shipping</Link><Link to="/return-and-refund-policy">Returns</Link></div><span>Demonstration catalogue · Prices on request</span></div>
  </footer>;
}

function StoreNotice() {
  const { notice } = useStore();
  return <div className={`store-notice${notice ? ' show' : ''}`} role="status" aria-live="polite">{notice}</div>;
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return <div className="site-shell"><Header /><main>{children}</main><Footer /><a className="floating-whatsapp" href={BUSINESS.whatsappUrl} target="_blank" rel="noreferrer" aria-label="Chat with Banny Guruji on WhatsApp"><MessageCircle size={21} /><span>WhatsApp</span></a><StoreNotice /></div>;
}
