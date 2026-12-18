import { Link } from 'react-router-dom';
import { ArrowRight, Crown, Sparkles } from 'lucide-react';
import { PageIntro, SectionHeading } from '../components/Common';
import { ProductGrid } from '../components/ProductCard';
import { products } from '../data/products';

export function CollectionsPage() {
  const royal = products.filter((product) => product.collectionIds.includes('royal-collections'));
  const newArrivals = products.filter((product) => product.collectionIds.includes('new-arrivals'));
  const bestSellers = products.filter((product) => product.collectionIds.includes('best-sellers'));
  return <>
    <PageIntro eyebrow="Gathered with care" title="Collections" description="A demonstration catalogue of frame styles, gathered by mood and material. No sales history or prices have been configured." />
    <section className="collection-index wrap"><Link to="/shop?category=royal-photo-frames"><Crown size={24} /><span><b>Royal Collections</b><small>Ornate gold and heirloom-inspired details</small></span><ArrowRight size={17} /></Link><Link to="/shop?sort=name-asc"><Sparkles size={24} /><span><b>New Arrivals</b><small>Recent additions to the sample catalogue</small></span><ArrowRight size={17} /></Link></section>
    <section className="collection-section section-pad-small"><div className="wrap"><SectionHeading eyebrow="An ornate edit" title="Royal Collections" description="Gold finishes, decorative profiles and classic character." linkTo="/shop?category=royal-photo-frames" /><ProductGrid items={royal} /></div></section>
    <section className="collection-section section-pad-small section-soft"><div className="wrap"><SectionHeading eyebrow="Recently added styles" title="New Arrivals" description="Demonstration additions across wood, gold and keepsake styles." linkTo="/shop" /><ProductGrid items={newArrivals} /></div></section>
    <section className="collection-section section-pad-small"><div className="wrap"><SectionHeading eyebrow="A curated preview" title="Best Sellers" description="Sample favourites for browsing only; popularity data is not configured." linkTo="/shop" /><ProductGrid items={bestSellers.length ? bestSellers : products.slice(0, 4)} /></div></section>
  </>;
}
