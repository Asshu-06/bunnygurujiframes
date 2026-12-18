import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { getProduct } from '../data/products';

export type CartLine = { lineId: string; productId: string; size: string; quantity: number };
type StoreContextValue = {
  cart: CartLine[];
  wishlist: string[];
  cartCount: number;
  addItem: (productId: string, size: string, quantity?: number) => boolean;
  updateQuantity: (lineId: string, quantity: number) => void;
  removeItem: (lineId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  notice: string;
  notify: (message: string) => void;
};

const StoreContext = createContext<StoreContextValue | null>(null);
const CART_KEY = 'banny-guruji-cart-v1';
const WISHLIST_KEY = 'banny-guruji-wishlist-v1';

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    try {
      const savedCart = window.localStorage.getItem(CART_KEY);
      const savedWishlist = window.localStorage.getItem(WISHLIST_KEY);
      if (savedCart) {
        const parsed = JSON.parse(savedCart) as CartLine[];
        if (Array.isArray(parsed)) setCart(parsed.filter((line) => line && getProduct(line.productId) && typeof line.size === 'string' && Number.isFinite(line.quantity) && line.quantity > 0));
      }
      if (savedWishlist) {
        const parsed = JSON.parse(savedWishlist) as string[];
        if (Array.isArray(parsed)) setWishlist(parsed.filter((id) => typeof id === 'string' && Boolean(getProduct(id))));
      }
    } catch {
      window.localStorage.removeItem(CART_KEY);
      window.localStorage.removeItem(WISHLIST_KEY);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart, hydrated]);
  useEffect(() => {
    if (hydrated) window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
  }, [wishlist, hydrated]);

  const notify = useCallback((message: string) => setNotice(message), []);
  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(''), 3000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const addItem = useCallback((productId: string, size: string, quantity = 1) => {
    const product = getProduct(productId);
    if (!product || !product.sizes.includes(size)) {
      notify('Please choose an available size first.');
      return false;
    }
    const lineId = `${productId}::${size}`;
    setCart((current) => {
      const existing = current.find((line) => line.lineId === lineId);
      return existing
        ? current.map((line) => line.lineId === lineId ? { ...line, quantity: line.quantity + quantity } : line)
        : [...current, { lineId, productId, size, quantity }];
    });
    notify(`${product.name} · ${size.replace('x', ' × ')} added to your bag.`);
    return true;
  }, [notify]);

  const updateQuantity = useCallback((lineId: string, quantity: number) => {
    if (quantity <= 0) return;
    setCart((current) => current.map((line) => line.lineId === lineId ? { ...line, quantity: Math.min(99, Math.floor(quantity)) } : line));
  }, []);
  const removeItem = useCallback((lineId: string) => setCart((current) => current.filter((line) => line.lineId !== lineId)), []);
  const clearCart = useCallback(() => setCart([]), []);
  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((current) => current.includes(productId) ? current.filter((id) => id !== productId) : [...current, productId]);
    notify(wishlist.includes(productId) ? 'Removed from your wishlist.' : 'Saved to your wishlist.');
  }, [notify, wishlist]);
  const isWishlisted = useCallback((productId: string) => wishlist.includes(productId), [wishlist]);
  const cartCount = cart.reduce((sum, line) => sum + line.quantity, 0);

  const value = useMemo(() => ({ cart, wishlist, cartCount, addItem, updateQuantity, removeItem, clearCart, toggleWishlist, isWishlisted, notice, notify }), [cart, wishlist, cartCount, addItem, updateQuantity, removeItem, clearCart, toggleWishlist, isWishlisted, notice, notify]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const value = useContext(StoreContext);
  if (!value) throw new Error('useStore must be used within StoreProvider');
  return value;
}
