import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { reviews as baseReviews } from '../data/restaurant';

const EXTRA_REVIEWS = [
  {
    name: 'Ananya Mehta',
    role: 'Celebration Host',
    rating: 5,
    comment:
      'The Paneer Tikka Angara and sizzling brownie stole the show! Warm lighting, great music, and genuinely caring service for our anniversary dinner.',
  },
  {
    name: 'Vikram Singh',
    role: 'Regular Customer',
    rating: 5,
    comment:
      'Whether I crave spicy noodles or classic North Indian curry, Spice Garden never disappoints. Easily our favourite weekend family spot.',
  },
];

const ALL_REVIEWS = [...baseReviews, ...EXTRA_REVIEWS];

export default function ReviewsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = ALL_REVIEWS.length;

  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused, total]);

  const current = ALL_REVIEWS[activeIndex];
  const nextPreview = ALL_REVIEWS[(activeIndex + 1) % total];

  return (
    <section
      id="reviews"
      className="scroll-mt-16 bg-[#FAF7F2] py-20 transition-colors duration-300 dark:bg-stone-950 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-orange-600 dark:border-orange-500/30 dark:bg-orange-500/10 dark:text-orange-400">
            Guest Love
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold text-stone-900 dark:text-white sm:text-4xl">
            What our guests say
          </h2>
          <p className="mt-3 text-stone-600 dark:text-stone-400">
            Real stories from families and food lovers who dine with us every week.
          </p>
        </div>

        {/* Interactive Slider */}
        <div
          className="relative mt-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="grid gap-6 md:grid-cols-2">
            {[current, nextPreview].map((review, idx) => (
              <article
                key={`${review.name}-${idx}`}
                className={`relative flex flex-col rounded-3xl border border-stone-200 bg-white p-7 shadow-sm transition-all duration-500 hover:border-orange-200 hover:shadow-lg dark:border-white/10 dark:bg-stone-900 sm:p-8 ${
                  idx === 1 ? 'hidden md:flex' : 'flex'
                }`}
              >
                <Quote
                  aria-hidden="true"
                  className="absolute right-6 top-6 h-10 w-10 text-orange-100 dark:text-orange-500/15"
                />
                <div className="flex gap-1">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-orange-500 text-orange-500"
                    />
                  ))}
                </div>
                <p className="mt-5 flex-1 text-base leading-relaxed text-stone-700 dark:text-stone-300">
                  &ldquo;{review.comment}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-3 border-t border-stone-100 pt-4 dark:border-white/10">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-500 font-display text-sm font-bold text-white shadow-xs">
                    {review.name.charAt(0)}
                  </span>
                  <div>
                    <div className="font-semibold text-stone-900 dark:text-white">
                      {review.name}
                    </div>
                    <div className="text-xs text-stone-500 dark:text-stone-400">
                      {review.role}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Slider Controls */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous review"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-stone-300 bg-white text-stone-800 shadow-xs transition-all duration-200 hover:-translate-x-0.5 hover:border-orange-500 hover:bg-orange-600 hover:text-white dark:border-white/15 dark:bg-stone-900 dark:text-white dark:hover:border-orange-500 dark:hover:bg-orange-600"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="Review slides">
              {ALL_REVIEWS.map((review, idx) => (
                <button
                  key={review.name}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`Show review by ${review.name}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? 'w-8 bg-orange-600'
                      : 'w-2.5 bg-stone-300 hover:bg-orange-400 dark:bg-stone-700'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next review"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-stone-300 bg-white text-stone-800 shadow-xs transition-all duration-200 hover:translate-x-0.5 hover:border-orange-500 hover:bg-orange-600 hover:text-white dark:border-white/15 dark:bg-stone-900 dark:text-white dark:hover:border-orange-500 dark:hover:bg-orange-600"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
