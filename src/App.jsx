import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedDishes from './components/FeaturedDishes';
import SpecialitiesSection from './components/SpecialitiesSection';
import MenuSection from './components/MenuSection';
import AboutSection from './components/AboutSection';
import GallerySection from './components/GallerySection';
import ReviewsSection from './components/ReviewsSection';
import ReservationSection from './components/ReservationSection';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import BackToTop from './components/BackToTop';
import ScrollReveal from './components/ScrollReveal';
import QrOrderingApp from './components/QrOrderingApp';

function checkIsQrMode() {
  try {
    const path = window.location.pathname.replace(/\/+$/, '');
    return (
      path === '/order' ||
      window.location.hash.startsWith('#/qr') ||
      new URLSearchParams(window.location.search).get('mode') === 'qr'
    );
  } catch {
    return false;
  }
}

export default function App() {
  const [isQrMode, setIsQrMode] = useState(checkIsQrMode);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    const syncRoute = () => setIsQrMode(checkIsQrMode());
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem('sg-theme') === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('sg-theme', darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [darkMode]);

  const handleAdd = (item) => {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.id === item.id ? { ...entry, qty: entry.qty + 1 } : entry
        );
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const handleUpdateQty = (id, qty) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((entry) => entry.id !== id));
      return;
    }
    setCart((prev) =>
      prev.map((entry) => (entry.id === id ? { ...entry, qty } : entry))
    );
  };

  const handleClear = () => setCart([]);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  if (isQrMode) {
    return (
      <QrOrderingApp
        onExit={() => {
          window.history.pushState({}, '', '/');
          setIsQrMode(false);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-stone-900 transition-colors duration-300 dark:bg-stone-950 dark:text-stone-100">
      <Navbar
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenOrderPage={() => {
          window.history.pushState({}, '', '/order');
          setIsQrMode(true);
          window.scrollTo({ top: 0 });
        }}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
      />
      <main>
        <Hero />
        <ScrollReveal>
          <FeaturedDishes cart={cart} onAdd={handleAdd} onUpdateQty={handleUpdateQty} />
        </ScrollReveal>
        <ScrollReveal>
          <SpecialitiesSection />
        </ScrollReveal>
        <ScrollReveal>
          <MenuSection cart={cart} onAdd={handleAdd} onUpdateQty={handleUpdateQty} />
        </ScrollReveal>
        <ScrollReveal>
          <AboutSection />
        </ScrollReveal>
        <ScrollReveal>
          <GallerySection />
        </ScrollReveal>
        <ScrollReveal>
          <ReviewsSection />
        </ScrollReveal>
        <ScrollReveal>
          <ReservationSection />
        </ScrollReveal>
      </main>
      <Footer />
      <BackToTop />
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onClear={handleClear}
      />
    </div>
  );
}
