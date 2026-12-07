import { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'framer-motion';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MarqueeBand from './components/MarqueeBand';
import CraftAnatomySection from './components/CraftAnatomySection';
import CollectionSection from './components/CollectionSection';
import LookbookSection from './components/LookbookSection';
import ConsultationSection from './components/ConsultationSection';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import { fallbackProducts } from './data/fallbackProducts';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [products, setProducts] = useState(fallbackProducts);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('dp_blossom_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Initialize Lenis ultra-smooth inertia scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  // Preloader timer
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1550);
    return () => clearTimeout(timer);
  }, []);

  // Fetch products from Express/MongoDB API
  useEffect(() => {
    async function loadProducts() {
      try {
        const apiBase = import.meta.env.VITE_API_URL || '';
        const res = await fetch(`${apiBase}/api/products`);
        const data = await res.json();
        if (data.products?.length) {
          setProducts(data.products);
        }
      } catch (err) {
        console.error('Failed to load products:', err);
      } finally {
        setLoadingProducts(false);
      }
    }
    loadProducts();
  }, []);

  // Persist cart
  useEffect(() => {
    try {
      localStorage.setItem('dp_blossom_cart', JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.slug === product.slug);
      if (existing) {
        return prev.map((i) =>
          i.slug === product.slug ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const updateQty = (slug, qty) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((i) => i.slug !== slug));
    } else {
      setCart((prev) =>
        prev.map((i) => (i.slug === slug ? { ...i, quantity: qty } : i))
      );
    }
  };

  const removeFromCart = (slug) => {
    setCart((prev) => prev.filter((i) => i.slug !== slug));
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF7F2] text-[#1A1512]">
        <Preloader isLoading={isLoading} />
        <CustomCursor />
        <Navbar cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />

        <main>
          <HeroSection />
          <MarqueeBand />
          <CollectionSection
            products={products}
            loading={loadingProducts}
            onQuickView={setSelectedProduct}
            onAddToCart={addToCart}
          />
          <CraftAnatomySection />
          <LookbookSection />
          <ConsultationSection />
        </main>

        <Footer />

        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={addToCart}
        />

        <CartDrawer
          isOpen={cartOpen}
          onClose={() => setCartOpen(false)}
          items={cart}
          onUpdateQty={updateQty}
          onRemove={removeFromCart}
          onClearCart={clearCart}
        />
      </div>
    </MotionConfig>
  );
}
