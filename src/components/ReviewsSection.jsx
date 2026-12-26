import { Star } from 'lucide-react';
import { reviews } from '../data/restaurant';

export default function ReviewsSection() {
  return (
    <section id="reviews" className="scroll-mt-16 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-amber-700">
            Guest Love
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold text-stone-900 sm:text-4xl">
            What our guests say
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="flex flex-col rounded-2xl border border-stone-200 bg-white p-6 shadow-xs"
            >
              <div className="flex gap-1">
                {Array.from({ length: review.rating }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="h-4 w-4 fill-amber-500 text-amber-500"
                  />
                ))}
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-stone-600">
                &ldquo;{review.comment}&rdquo;
              </p>
              <div className="mt-5 border-t border-stone-100 pt-4">
                <div className="font-semibold text-stone-900">{review.name}</div>
                <div className="text-xs text-stone-500">{review.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
