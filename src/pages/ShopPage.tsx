import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Filter, RotateCcw, Search, X } from 'lucide-react';
import { PageIntro } from '../components/Common';
import { ProductGrid } from '../components/ProductCard';
import { products } from '../data/products';
import { categories } from '../data/categories';
import { sizes } from '../data/sizes';

function FilterFields({ params, update, clear }: { params: URLSearchParams; update: (key: string, value: string) => void; clear: () => void }) {
  const materials = [...new Set(products.map((product) => product.material))].sort();
  const colors = [...new Set(products.map((product) => product.color))].sort();
  return <div className="filter-fields">
    <label>Category<select value={params.get('category') || ''} onChange={(event) => update('category', event.target.value)}><option value="">All categories</option>{categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}</select></label>
    <label>Frame size<select value={params.get('size') || ''} onChange={(event) => update('size', event.target.value)}><option value="">All sizes</option>{sizes.map((size) => <option key={size.id} value={size.id}>{size.label}</option>)}</select></label>
    <label>Material<select value={params.get('material') || ''} onChange={(event) => update('material', event.target.value)}><option value="">All materials</option>{materials.map((material) => <option key={material} value={material}>{material}</option>)}</select></label>
    <label>Colour<select value={params.get('color') || ''} onChange={(event) => update('color', event.target.value)}><option value="">All colours</option>{colors.map((color) => <option key={color} value={color}>{color}</option>)}</select></label>
    <div className="price-filter-unavailable"><span>Price</span><small>All sample prices are on request, so a price range is not available yet.</small></div>
    <button className="clear-filter" onClick={clear}><RotateCcw size={14} /> Clear filters</button>
  </div>;
}

export function ShopPage() {
  const [params, setParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const query = params.get('q') || '';
  const selectedCategory = params.get('category') || '';
  const selectedSize = params.get('size') || '';
  const selectedMaterial = params.get('material') || '';
  const selectedColor = params.get('color') || '';
  const sort = params.get('sort') || 'featured';
  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    setParams(next, { replace: true });
  };
  const clear = () => setParams({}, { replace: true });
  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    const result = products.filter((product) =>
      (!term || `${product.name} ${product.material} ${product.color} ${product.description}`.toLowerCase().includes(term)) &&
      (!selectedCategory || product.categoryIds.includes(selectedCategory)) &&
      (!selectedSize || product.sizes.includes(selectedSize)) &&
      (!selectedMaterial || product.material === selectedMaterial) &&
      (!selectedColor || product.color === selectedColor)
    );
    if (sort === 'name-asc') result.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === 'name-desc') result.sort((a, b) => b.name.localeCompare(a.name));
    return result;
  }, [query, selectedCategory, selectedSize, selectedMaterial, selectedColor, sort]);
  const categoryName = categories.find((category) => category.id === selectedCategory)?.name;
  return <>
    <PageIntro eyebrow="The frame catalogue" title={categoryName || 'Shop Photo Frames'} description="Explore demonstration styles, compare sample sizes and ask us about the details. Product prices are available on request." />
    <section className="shop-page wrap section-pad-small">
      <div className="shop-toolbar"><div className="shop-results"><b>{filtered.length}</b> demonstration {filtered.length === 1 ? 'frame' : 'frames'}{query && <span> matching “{query}”</span>}</div>
        <div className="shop-toolbar-actions"><button className="button button-filter" onClick={() => setFiltersOpen(true)}><Filter size={16} /> Filters</button><label className="sort-control">Sort by<select value={sort} onChange={(event) => update('sort', event.target.value)}><option value="featured">Featured</option><option value="name-asc">Name: A to Z</option><option value="name-desc">Name: Z to A</option></select></label></div>
      </div>
      <div className={`shop-layout${filtersOpen ? ' filters-active' : ''}`}>
        {filtersOpen && <button className="filter-scrim" onClick={() => setFiltersOpen(false)} aria-label="Close filters" />}
        <aside className="shop-filters"><div className="mobile-filter-head"><b>Refine selection</b><button className="icon-button" onClick={() => setFiltersOpen(false)} aria-label="Close filters"><X /></button></div><FilterFields params={params} update={update} clear={clear} /><div className="filter-help"><Search size={16} /><span>Looking for a custom size? <Link to="/contact-us">Ask our team</Link>.</span></div></aside>
        <div className="shop-results-content"><ProductGrid items={filtered} /></div>
      </div>
    </section>
  </>;
}
