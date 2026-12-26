import { restaurant } from '../data/restaurant';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-16 border-y border-stone-200/80 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl shadow-lg">
              <img
                src={restaurant.storyImage}
                alt="Inside Spice Garden restaurant"
                loading="lazy"
                className="h-[380px] w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-sm font-semibold uppercase tracking-widest text-amber-700">
              Our Story
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold text-stone-900 sm:text-4xl">
              A table where every family feels at home
            </h2>
            <p className="mt-5 text-base leading-relaxed text-stone-600">
              Since 2011, <strong>{restaurant.name}</strong> has brought generations together
              over comforting Indian curries, sizzling Indo-Chinese platters, and fresh
              wood-fired Continental dishes.
            </p>
            <p className="mt-4 text-base leading-relaxed text-stone-600">
              Every spice is freshly ground in our kitchen, our vegetables are sourced locally
              each morning, and our spacious dining room is designed for relaxed family dinners,
              birthdays, and weekend celebrations.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {restaurant.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-stone-200 bg-[#FAF7F2] p-4 text-center"
                >
                  <div className="font-display text-2xl font-bold text-amber-700">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs font-medium text-stone-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
