import { useEffect, useState } from 'react';
import { CalendarDays, Menu, Moon, ShoppingBag, Sun, UtensilsCrossed, X } from 'lucide-react';
import { restaurant } from '../data/restaurant';

const NAV_LINKS = [
  { label: 'Home', href: '#top', id: 'top' },
  { label: 'Menu', href: '#menu', id: 'menu' },
  { label: 'Our Story', href: '#about', id: 'about' },
  { label: 'Reviews', href: '#reviews', id: 'reviews' },
  { label: 'Reserve', href: '#reserve', id: 'reserve' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

const HEADER_OFFSET = 72;

export default function Navbar({
  cartCount,
  onOpenCart,
  onOpenOrderPage,
  darkMode,
  onToggleDarkMode,
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('top');

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 12);

      // Highlight Contact when scrolled to the bottom of the page
      const nearBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveId('contact');
        return;
      }

      let current = 'top';
      for (const link of NAV_LINKS) {
        const section = document.getElementById(link.id);
        if (!section) continue;
        const top = section.getBoundingClientRect().top + scrollY - HEADER_OFFSET - 48;
        if (scrollY >= top) {
          current = link.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setOpen(false);
    setActiveId(id);

    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const section = document.getElementById(id);
    if (!section) return;

    const top = section.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-stone-200/90 bg-white/95 shadow-[0_8px_30px_-12px_rgba(28,25,23,0.12)] backdrop-blur-md dark:border-white/10 dark:bg-stone-950/95 dark:shadow-black/40'
          : 'border-b border-stone-200/60 bg-[#FFFCF8]/95 backdrop-blur-sm dark:border-white/10 dark:bg-stone-950/90'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, 'top')}
          className="group flex shrink-0 items-center gap-3 focus:outline-none"
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-600 text-white shadow-sm ring-2 ring-orange-100 transition-all duration-300 group-hover:scale-105 group-hover:rotate-6 group-hover:shadow-md group-hover:shadow-orange-500/25">
            <UtensilsCrossed className="h-[18px] w-[18px] transition-transform duration-300 group-hover:scale-105" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-xl font-bold tracking-tight text-stone-950 transition-colors duration-300 group-hover:text-orange-600 dark:text-white dark:group-hover:text-orange-400 sm:text-[22px]">
              {restaurant.name}
            </span>
            <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-orange-600/90 transition-colors duration-300 group-hover:text-stone-600 dark:text-orange-400 dark:group-hover:text-stone-300">
              Authentic Kitchen
            </span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-orange-600 dark:text-orange-400'
                    : 'text-stone-700 hover:text-orange-600 dark:text-stone-300 dark:hover:text-orange-400'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-3.5 bottom-0.5 h-[2px] origin-left rounded-full bg-orange-500 transition-transform duration-300 ${
                    isActive
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            title={darkMode ? 'Light mode' : 'Dark mode'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-stone-200 bg-white text-stone-800 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-500 hover:bg-orange-50 hover:text-orange-600 dark:border-white/15 dark:bg-stone-900 dark:text-amber-300 dark:hover:border-orange-400 dark:hover:bg-stone-800"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Open order bag"
            className="group relative inline-flex cursor-pointer items-center gap-2 rounded-full border border-stone-200 bg-white px-3.5 py-2 text-sm font-semibold text-stone-900 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-500 hover:bg-orange-50 hover:text-orange-600 hover:shadow-md hover:shadow-orange-500/15 active:translate-y-0 dark:border-white/15 dark:bg-stone-900 dark:text-white dark:hover:border-orange-400 dark:hover:bg-stone-800 dark:hover:text-orange-400"
          >
            <ShoppingBag className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110" />
            <span className="hidden sm:inline">Order</span>
            {cartCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1.5 text-[11px] font-bold text-white shadow-xs transition-transform duration-300 group-hover:scale-105">
                {cartCount}
              </span>
            )}
          </button>

          <a
            href="/order"
            onClick={(e) => {
              if (onOpenOrderPage) {
                e.preventDefault();
                onOpenOrderPage();
              }
            }}
            className="hidden items-center gap-1.5 rounded-full border border-orange-500/40 bg-orange-50 px-3.5 py-2 text-xs font-semibold text-orange-600 transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:text-white hover:shadow-md hover:shadow-orange-500/20 dark:border-orange-500/40 dark:bg-orange-500/10 dark:text-orange-400 dark:hover:bg-orange-600 dark:hover:text-white xl:inline-flex"
          >
            Order Online
          </a>

          <a
            href="#reserve"
            onClick={(e) => handleNavClick(e, 'reserve')}
            className="hidden items-center gap-2 rounded-full bg-stone-950 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-md hover:shadow-orange-500/25 active:translate-y-0 dark:bg-orange-600 dark:hover:bg-orange-500 sm:inline-flex"
          >
            <CalendarDays className="h-4 w-4" />
            <span>Book Table</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-stone-200 bg-white text-stone-900 shadow-xs transition-all duration-200 hover:border-orange-500 hover:text-orange-600 dark:border-white/15 dark:bg-stone-900 dark:text-white dark:hover:border-orange-400 dark:hover:text-orange-400 lg:hidden"
          >
            <span className="relative h-5 w-5">
              <Menu
                className={`absolute inset-0 h-5 w-5 transition-all duration-300 ${
                  open ? 'rotate-90 scale-75 opacity-0' : 'rotate-0 scale-100 opacity-100'
                }`}
              />
              <X
                className={`absolute inset-0 h-5 w-5 transition-all duration-300 ${
                  open ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-75 opacity-0'
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Smooth Mobile / Tablet Drawer */}
      <div
        id="mobile-nav"
        className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-out lg:hidden ${
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="min-h-0">
          <div className="border-t border-stone-200/80 bg-white/98 px-4 pt-3 pb-5 shadow-lg dark:border-white/10 dark:bg-stone-950/98 sm:px-6">
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-orange-50 text-orange-600 dark:bg-orange-500/15 dark:text-orange-400'
                        : 'text-stone-700 hover:bg-orange-50/70 hover:text-orange-600 dark:text-stone-300 dark:hover:bg-white/5 dark:hover:text-orange-400'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-orange-500"
                      />
                    )}
                  </a>
                );
              })}

              <a
                href="/order"
                onClick={(e) => {
                  setOpen(false);
                  if (onOpenOrderPage) {
                    e.preventDefault();
                    onOpenOrderPage();
                  }
                }}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full border border-orange-500/40 bg-orange-50 px-5 py-2.5 text-center text-sm font-semibold text-orange-600 transition-all duration-300 hover:bg-orange-600 hover:text-white dark:bg-orange-500/15 dark:text-orange-400"
              >
                Order Online
              </a>

              <a
                href="#reserve"
                onClick={(e) => handleNavClick(e, 'reserve')}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-stone-950 px-5 py-3 text-center text-sm font-semibold text-white transition-all duration-300 hover:bg-orange-600"
              >
                <CalendarDays className="h-4 w-4" />
                <span>Book Table</span>
              </a>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
