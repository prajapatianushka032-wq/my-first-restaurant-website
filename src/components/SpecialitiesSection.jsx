import { Flame, Leaf, Sparkles, UtensilsCrossed } from 'lucide-react';

const SPECIALITIES = [
  {
    id: 'indian',
    title: 'Authentic Indian Cuisine',
    description:
      'Traditional Indian recipes prepared with authentic spices and rich flavours.',
    image:
      'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
    icon: Flame,
    badge: 'Signature Spice',
  },
  {
    id: 'chinese',
    title: 'Chinese Delights',
    description:
      'Enjoy delicious noodles, fried rice and flavourful Chinese dishes.',
    image:
      'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=800&q=80',
    icon: UtensilsCrossed,
    badge: 'Wok Tossed',
  },
  {
    id: 'continental',
    title: 'Continental Flavours',
    description:
      'Explore a delightful collection of international favourites.',
    image:
      'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=80',
    icon: Sparkles,
    badge: 'Wood-Fired & Fresh',
  },
  {
    id: 'fresh',
    title: 'Fresh Ingredients',
    description:
      'We use carefully selected fresh ingredients to deliver quality and taste.',
    image:
      'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
    icon: Leaf,
    badge: 'Farm to Table',
  },
];

export default function SpecialitiesSection() {
  return (
    <section
      id="specialities"
      className="relative overflow-hidden bg-stone-950 py-20 text-white sm:py-24"
    >
      {/* Subtle warm golden & orange ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-[12%] h-72 w-72 rounded-full bg-orange-600/15 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-[10%] h-72 w-72 rounded-full bg-amber-500/15 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(245,158,11,0.06)_0%,transparent_70%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-amber-300 backdrop-blur-sm">
            Our Specialities
          </p>
          <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[42px]">
            What Makes Us Special
          </h2>
          <p className="mt-3 text-base text-stone-300 sm:text-lg">
            Experience the perfect blend of taste, quality and hospitality.
          </p>
        </div>

        {/* Cards Grid: 1 mobile, 2 tablet, 4 desktop */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SPECIALITIES.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.id}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-stone-900/75 shadow-lg shadow-black/30 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-orange-500/50 hover:shadow-2xl hover:shadow-orange-950/50"
              >
                {/* Card Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-stone-800">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/20 to-transparent" />

                  {/* Subtle Badge */}
                  <span className="absolute left-3.5 top-3.5 rounded-full border border-white/15 bg-stone-950/75 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-300 backdrop-blur-sm">
                    {item.badge}
                  </span>
                </div>

                {/* Floating Icon Badge */}
                <div className="relative -mt-6 px-5">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-900/40 ring-4 ring-stone-900 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <Icon className="h-5 w-5" />
                  </span>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col px-5 pb-6 pt-4">
                  <h3 className="font-display text-lg font-bold leading-snug text-white transition-colors duration-200 group-hover:text-amber-300">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-stone-300">
                    {item.description}
                  </p>
                  <div
                    aria-hidden="true"
                    className="mt-5 h-[2px] w-10 rounded-full bg-gradient-to-r from-orange-500 to-amber-400 transition-all duration-300 group-hover:w-20"
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
