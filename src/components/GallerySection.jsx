import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';

const GALLERY_IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=900&q=80',
    title: 'Smoky Paneer Tikka',
    subtitle: 'Clay Tandoor Starters',
  },
  {
    src: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=80',
    title: 'Velvety Butter Curry',
    subtitle: 'North Indian Classic',
  },
  {
    src: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=900&q=80',
    title: 'Wok-Tossed Noodles',
    subtitle: 'Indo-Chinese Special',
  },
  {
    src: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80',
    title: 'Wood-Fired Margherita',
    subtitle: 'Continental Kitchen',
  },
  {
    src: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=80',
    title: 'Royal Dum Biryani',
    subtitle: 'Aromatic Saffron Rice',
  },
  {
    src: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=80',
    title: 'Sizzling Brownie',
    subtitle: 'Signature Dessert',
  },
];

export default function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const isOpen = selectedIndex !== null;

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev + 1) % GALLERY_IMAGES.length);
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex(
          (prev) => (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen]);

  const current = isOpen ? GALLERY_IMAGES[selectedIndex] : null;

  return (
    <section
      id="gallery"
      className="scroll-mt-16 border-t border-stone-200/80 bg-white py-20 transition-colors duration-300 dark:border-white/10 dark:bg-stone-900 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-orange-600 dark:border-orange-500/30 dark:bg-orange-500/10 dark:text-orange-400">
            Food Gallery
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold text-stone-900 dark:text-white sm:text-4xl">
            A feast for your eyes
          </h2>
          <p className="mt-3 text-stone-600 dark:text-stone-400">
            Click any photograph to zoom in and explore our freshly plated dishes.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_IMAGES.map((item, idx) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-3xl border border-stone-200/80 bg-stone-100 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-500/15 dark:border-white/10 dark:bg-stone-800"
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/20 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-90" />

              <span className="absolute right-4 top-4 flex h-10 w-10 scale-90 items-center justify-center rounded-full bg-orange-600/90 text-white opacity-0 shadow-md transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                <ZoomIn className="h-4 w-4" />
              </span>

              <div className="absolute inset-x-0 bottom-0 p-5 text-white transition-transform duration-300 group-hover:-translate-y-1">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-amber-300">
                  {item.subtitle}
                </p>
                <h3 className="font-display mt-1 text-xl font-bold">
                  {item.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {isOpen && current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            aria-label="Close lightbox"
            className="absolute right-5 top-5 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-orange-600"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex(
                (prev) => (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
              );
            }}
            aria-label="Previous photo"
            className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-orange-600 sm:left-6"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-stone-950 shadow-2xl"
          >
            <img
              src={current.src}
              alt={current.title}
              className="max-h-[75vh] w-full object-contain"
            />
            <div className="flex items-center justify-between gap-4 border-t border-white/10 px-6 py-4 text-white">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
                  {current.subtitle}
                </p>
                <h3 className="font-display text-lg font-bold">{current.title}</h3>
              </div>
              <span className="text-xs text-stone-400">
                {selectedIndex + 1} / {GALLERY_IMAGES.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex((prev) => (prev + 1) % GALLERY_IMAGES.length);
            }}
            aria-label="Next photo"
            className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-orange-600 sm:right-6"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </section>
  );
}
