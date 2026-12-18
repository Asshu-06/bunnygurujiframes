import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, ArrowRight, Crown, Frame, Ruler, Sparkles, UserRoundCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { categories } from '../data/categories';
import { products } from '../data/products';
import { sizes } from '../data/sizes';
import { BUSINESS } from '../config/business';
import { ProductGrid } from '../components/ProductCard';
import { SectionHeading } from '../components/Common';

const heroSlides = [
  { image: '/images/page 01.jpg.jpeg', alt: 'Beautiful photo frames collection', kicker: 'Frames for the moments that matter', title: 'Timeless Memories.\nRoyal Elegance.', copy: 'Discover beautifully crafted photo frames that transform your precious memories into timeless masterpieces.' },
  { image: '/images/vinayaka chavithi 01.jpg.jpeg', alt: 'Devotional frames for special occasions', kicker: 'Make a little room for memory', title: 'A wall of stories,\nbeautifully told.', copy: 'Find frame styles for the corners, shelves and walls that make your home feel like yours.' },
  { image: '/images/YSRCP_jayanthi copy.jpg.jpeg', alt: 'Commemorative frames for celebrations', kicker: 'A thoughtful finishing touch', title: 'Keep your favourite\nmoments close.', copy: 'From ornate gold to warm natural wood, explore frames made to bring your photographs into view.' },
];

function Hero() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setActive((current) => (current + 1) % heroSlides.length), 6500);
    return () => window.clearInterval(timer);
  }, []);
  const slide = heroSlides[active];
  return <section className="hero-section">
    <div className="hero-wash" />
    <div className="hero-inner wrap">
      <motion.div className="hero-copy" key={slide.title} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }}>
        <span className="hero-kicker"><span /> {slide.kicker}</span>
        <p className="hero-brand">BANNY GURUJI</p>
        <h1>{slide.title.split('\n').map((line) => <span key={line}>{line}</span>)}</h1>
        <p className="hero-description">{slide.copy}</p>
        <div className="hero-actions"><Link to="/shop" className="button button-gold">Explore Collection <ArrowRight size={17} /></Link><a href={BUSINESS.whatsappUrl} target="_blank" rel="noreferrer" className="button button-outline-light">Order on WhatsApp</a></div>
      </motion.div>
      <div className="hero-indicator"><span>0{active + 1}</span><div>{heroSlides.map((item, index) => <button key={item.image} className={active === index ? 'active' : ''} onClick={() => setActive(index)} aria-label={`Show hero slide ${index + 1}`} />)}</div><span>0{heroSlides.length}</span></div>
      <a className="hero-scroll" href="#discover"><ArrowDownRight size={16} /> Discover the collection</a>
    </div>
    <div className="hero-ornament" aria-hidden="true">
      <span />
      <Crown size={18} />
      <span />
      <AnimatePresence mode="wait">
        <motion.img 
          key={slide.image} 
          src={slide.image} 
          alt={slide.alt}
          initial={{ opacity: 0, scale: 1.05 }} 
          animate={{ opacity: 1, scale: 1 }} 
          exit={{ opacity: 0 }} 
          transition={{ duration: 0.9 }}
          style={{
            position: 'absolute',
            inset: '10px',
            width: 'calc(100% - 20px)',
            height: 'calc(100% - 20px)',
            objectFit: 'cover',
            zIndex: -1
          }}
        />
      </AnimatePresence>
    </div>
  </section>;
}

function CategoryGrid() {
  return <div className="category-grid">{categories.map((category, index) => <Link key={category.id} to={`/shop?category=${category.id}`} className="category-card">
    <img src={category.image} alt={category.alt} loading="lazy" />
    <span className="category-number">0{index + 1}</span><span className="category-overlay"><small>{category.short}</small><b>{category.name}</b><i><ArrowRight size={16} /></i></span>
  </Link>)}</div>;
}

function SizeShop() {
  return <section className="size-section section-pad" id="sizes"><div className="wrap">
    <SectionHeading eyebrow="Find your fit" title="Shop by Size" description="Choose a sample size to see frames available in that proportion. Final dimensions will be confirmed before you order." linkTo="/shop" linkLabel="All sizes & frames" />
    <div className="size-strip">{sizes.map((size) => <Link key={size.id} to={`/shop?size=${size.id}`} className="size-card">
      <span className="size-frame-stage"><span className="size-frame" style={{ width: size.displayWidth, height: size.displayHeight }}><span /></span></span>
      <b>{size.label}</b><small>Explore this size <ArrowRight size={13} /></small>
    </Link>)}</div>
    <p className="sample-note"><Ruler size={14} /> Sample sizes for demonstration; actual sizes will be updated.</p>
  </div></section>;
}

function FounderBlock() {
  return <section className="founder-section"><div className="founder-ornament" aria-hidden="true" /><div className="wrap founder-grid">
    <div className="founder-portrait-frame">
      <div className="founder-portrait-inner" style={{ padding: 0 }}>
        <img 
          src="/images/founderimage.jpeg" 
          alt="Founder of Banny Guruji" 
          style={{ 
            width: '100%', 
            height: '100%', 
            objectFit: 'cover',
            display: 'block'
          }} 
        />
      </div>
    </div>
    <div className="founder-copy"><span className="eyebrow">The heart behind the frames</span><h2>The Vision Behind<br /><em>Banny Guruji</em></h2><p className="founder-name">{BUSINESS.founderName}</p><p className="founder-role">{BUSINESS.founderDesignation}</p><p>{BUSINESS.introduction}</p><p>{BUSINESS.vision}</p>
      <div className="founder-values"><span><Frame size={21} /><b>Beautiful<br />Designs</b></span><span><Ruler size={21} /><b>Multiple Size<br />Options</b></span><span><UserRoundCheck size={21} /><b>Personalized<br />Assistance</b></span></div>
      <Link to="/about-us" className="button button-outline-light">Discover our story <ArrowRight size={16} /></Link>
    </div>
  </div><div className="founder-ornament founder-ornament-bottom" aria-hidden="true" /></section>;
}

export function HomePage() {
  const featured = products.filter((product) => product.collectionIds.includes('featured'));
  const bestSellers = products.filter((product) => product.collectionIds.includes('best-sellers'));
  const arrivals = products.filter((product) => product.collectionIds.includes('new-arrivals'));
  const royal = products.filter((product) => product.collectionIds.includes('royal-collections'));
  return <>
    <Hero />
    <section className="category-section section-pad" id="discover"><div className="wrap"><SectionHeading eyebrow="Made to feel at home" title="Shop by Category" description="From heirloom-inspired details to clean modern lines, find the frame that feels right for your space." linkTo="/shop" /><CategoryGrid /></div></section>
    <SizeShop />
    <section className="collection-section section-pad"><div className="wrap"><SectionHeading eyebrow="A considered edit" title="Featured Collection" description="Demonstration pieces to explore. Prices and final specifications are available on request." linkTo="/shop" /><ProductGrid items={featured} /></div></section>
    <section className="editorial-callout"><div className="editorial-image"><img src="/images/christmas design copy.jpg.jpeg" alt="A decorative frame styled on a deep burgundy surface" loading="lazy" /></div><div className="editorial-copy"><span className="eyebrow">Keep what matters in view</span><h2>A frame can hold<br /><em>more than a picture.</em></h2><p>It can hold a place, a person, a day you return to. Choose a style, tell us the size you need, and our team can help you with the details.</p><Link to="/contact-us" className="text-link">Ask us about a frame <ArrowRight size={16} /></Link></div></section>
    <section className="collection-section section-pad section-soft"><div className="wrap"><SectionHeading eyebrow="A curated preview" title="Best Sellers" description="A sample edit of favourite frame styles. Popularity and sales data are not yet configured." linkTo="/collections" /><ProductGrid items={bestSellers.length ? bestSellers : featured.slice(0, 4)} /></div></section>
    <section className="collection-section section-pad"><div className="wrap"><SectionHeading eyebrow="Fresh in the catalogue" title="New Arrivals" description="A small demonstration selection of recent style additions." linkTo="/collections" /><ProductGrid items={arrivals} /></div></section>
    <section className="royal-collection-band"><div className="wrap royal-band-inner"><div><span className="eyebrow">The Banny Guruji edit</span><h2>Royal Collections</h2><p>Ornate gold, warm wood and modern keepsakes — gathered in one place.</p></div><Link to="/collections" className="button button-gold">Explore Collections <ArrowRight size={16} /></Link></div><div className="royal-band-products"><ProductGrid items={royal} /></div></section>
    <FounderBlock />
    <section className="home-contact-strip"><div className="wrap"><Sparkles size={20} /><p>Looking for a particular size or finish?</p><a href={BUSINESS.whatsappUrl} target="_blank" rel="noreferrer" className="button button-dark">Talk to us on WhatsApp <ArrowRight size={16} /></a></div></section>
  </>;
}
