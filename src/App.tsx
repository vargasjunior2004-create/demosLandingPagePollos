import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CartDrawer, type CartEntry } from './components/CartDrawer';
import { CtaAndFooter } from './components/CtaAndFooter';
import { Experience } from './components/Experience';
import { FeaturedProducts } from './components/FeaturedProducts';
import { Hero } from './components/Hero';
import { InteractiveMenu } from './components/InteractiveMenu';
import { Navbar } from './components/Navbar';
import { Promotions } from './components/Promotions';
import type { ProductItem } from './data/menu';

const CART_STORAGE_KEY = 'brasa_house_cart_v1';

function loadInitialCart(): CartEntry[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry) =>
        entry &&
        entry.product &&
        typeof entry.product.id === 'string' &&
        typeof entry.product.price === 'number' &&
        typeof entry.quantity === 'number' &&
        entry.quantity > 0,
    );
  } catch {
    return [];
  }
}

export default function App() {
  const [cart, setCart] = useState<CartEntry[]>(loadInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const feedbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota or private mode failures
    }
  }, [cart]);

  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current !== null) {
        window.clearTimeout(feedbackTimerRef.current);
      }
    };
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((total, entry) => total + entry.quantity, 0),
    [cart],
  );

  const handleAddToCart = useCallback((product: ProductItem) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex((e) => e.product.id === product.id);
      if (existingIndex === -1) {
        return [...prev, { product, quantity: 1 }];
      }
      return prev.map((entry, idx) =>
        idx === existingIndex
          ? { ...entry, quantity: entry.quantity + 1 }
          : entry,
      );
    });

    setRecentlyAddedId(product.id);
    if (feedbackTimerRef.current !== null) {
      window.clearTimeout(feedbackTimerRef.current);
    }
    feedbackTimerRef.current = window.setTimeout(() => {
      setRecentlyAddedId(null);
    }, 1200);
  }, []);

  const handleClaimPromo = useCallback(
    (product: ProductItem) => {
      handleAddToCart(product);
      setIsCartOpen(true);
    },
    [handleAddToCart],
  );

  const handleUpdateQty = useCallback((productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.product.id === productId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry,
        )
        .filter((entry) => entry.quantity > 0),
    );
  }, []);

  const handleRemoveItem = useCallback((productId: string) => {
    setCart((prev) => prev.filter((entry) => entry.product.id !== productId));
  }, []);

  const handleClearCart = useCallback(() => {
    setCart([]);
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#0E0E10] text-[#F6F1EA]">
      <Navbar
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main>
        <Hero onOpenOrder={() => setIsCartOpen(true)} />

        <FeaturedProducts
          onAddToCart={handleAddToCart}
          recentlyAddedId={recentlyAddedId}
        />

        <InteractiveMenu
          onAddToCart={handleAddToCart}
          recentlyAddedId={recentlyAddedId}
        />

        <Promotions onClaimPromo={handleClaimPromo} />

        <Experience />

        <CtaAndFooter
          cartCount={cartCount}
          onOpenCart={() => setIsCartOpen(true)}
        />
      </main>

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
