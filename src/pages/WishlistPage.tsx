import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import { PageIntro } from '../components/Common';
import { ProductGrid } from '../components/ProductCard';
import { products } from '../data/products';
import { useStore } from '../state/StoreContext';

export function WishlistPage() {
  const { wishlist } = useStore();
  const saved = products.filter((product) => wishlist.includes(product.id));
  return <><PageIntro eyebrow="Saved for later" title="Your Wishlist" description="A place to gather the frames you would like to come back to." /><section className="wrap section-pad-small">
    {saved.length ? <ProductGrid items={saved} /> : <div className="empty-bag"><span><Heart size={29} /></span><h2>No saved frames yet.</h2><p>Tap the heart on any frame to keep it in your wishlist.</p><Link to="/shop" className="button button-dark">Browse frames <ArrowRight size={16} /></Link></div>}
  </section></>;
}
