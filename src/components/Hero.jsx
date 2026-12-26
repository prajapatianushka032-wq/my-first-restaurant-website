import { ArrowRight, CalendarDays, Clock, MapPin, Star } from 'lucide-react';
import { restaurant } from '../data/restaurant';

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-stone-950 text-white">
      <img
        src={restaurant.heroImage}
        alt="Warm family dining atmosphere at Spice Garden"
        className="absolute inset-0 h-full w-full object-cover opacity-45"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/65 to-stone-950/40" />

      <div className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/15 px-4 py-1.5 text-xs font-medium tracking-wide text-amber-200 backdrop-blur-sm">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            4.9 Rated • {restaurant.tagline}
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.12] tracking-tight sm:text-6xl">
            {restaurant.heroHeading}
          </h1>

          <p className="mt-5 text-base leading-relaxed text-stone-200 sm:text-lg">
            {restaurant.heroSubtitle}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#menu"
              className="inline-flex items-center gap-2 rounded-full bg-amber-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-amber-900/30 transition-colors hover:bg-amber-500"
            >
              Explore Menu
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#reserve"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              <CalendarDays className="h-4 w-4" />
              Book a Table
            </a>
          </div>
        </div>

        <div className="mt-14 grid gap-4 border-t border-white/15 pt-8 sm:grid-cols-3">
          <div className="flex items-center gap-3 text-sm text-stone-200">
            <Clock className="h-5 w-5 shrink-0 text-amber-400" />
            <div>
              <div className="font-semibold text-white">Open Daily</div>
              <div>12:00 PM – 11:00 PM</div>
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm text-stone-200">
            <MapPin className="h-5 w-5 shrink-0 text-amber-400" />
            <div>
              <div className="font-semibold text-white">Visit Us</div>
              <div>{restaurant.address}</div>
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm text-stone-200">
            <Star className="h-5 w-5 shrink-0 text-amber-400" />
            <div>
              <div className="font-semibold text-white">Cuisines</div>
              <div>Indian • Chinese • Continental</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
