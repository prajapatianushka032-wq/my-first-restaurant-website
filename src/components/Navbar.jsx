import { useState } from 'react';
import { Menu, ShoppingBag, UtensilsCrossed, X } from 'lucide-react';
import { restaurant } from '../data/restaurant';

const links = [
  { label: 'Menu', href: '#menu' },
  { label: 'Our Story', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Reserve', href: '#reserve' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ cartCount, onOpenCart }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#FAF7F2]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-2.5 text-stone-900">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-600 text-white shadow-sm">
            <UtensilsCrossed className="h-4 w-4" />
          </span>
          <span className="font-display text-xl font-bold tracking-tight">
            {restaurant.name}
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-stone-700 transition-colors hover:text-amber-700"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Open order bag"
            className="relative inline-flex cursor-pointer items-center gap-2 rounded-full border border-stone-300 bg-white px-3.5 py-2 text-sm font-medium text-stone-800 transition-colors hover:border-amber-600 hover:text-amber-700"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Order</span>
            {cartCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-600 px-1.5 text-xs font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>

          <a
            href="#reserve"
            className="hidden rounded-full bg-stone-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-amber-700 md:inline-flex"
          >
            Book Table
          </a>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-stone-300 bg-white text-stone-800 md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-stone-200 bg-[#FAF7F2] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-2">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-stone-700 hover:bg-amber-100/60 hover:text-amber-800"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#reserve"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-stone-900 px-4 py-2.5 text-center text-sm font-medium text-white hover:bg-amber-700"
            >
              Book Table
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
