import { ArrowRight, Minus, Plus, ShoppingBag, Star } from 'lucide-react';

const FEATURED_DISHES = [
  {
    id: 101,
    name: 'Paneer Butter Masala',
    category: 'Indian Main',
    price: 349,
    rating: 4.9,
    isVeg: true,
    description:
      'Soft cottage cheese cubes simmered in a rich, velvety tomato-cashew gravy finished with butter and aromatic spices.',
    image:
      'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 102,
    name: 'Chicken Biryani',
    category: 'Indian Main',
    price: 399,
    rating: 4.9,
    isVeg: false,
    description:
      'Fragrant saffron-infused basmati rice slow-cooked with spiced tender chicken, caramelized onions, and fresh mint.',
    image:
      'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 7,
    name: 'Veg Hakka Noodles',
    category: 'Chinese',
    price: 269,
    rating: 4.8,
    isVeg: true,
    description:
      'Smoky wok-tossed noodles stir-fried with crunchy bell peppers, cabbage, carrots, spring onions, and garlic soy.',
    image:
      'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 1,
    name: 'Paneer Tikka',
    category: 'Starters',
    price: 319,
    rating: 4.9,
    isVeg: true,
    description:
      'Char-grilled cottage cheese cubes marinated in hung curd, Kashmiri chili, and roasted tandoori spices.',
    image:
      'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 9,
    name: 'Margherita Pizza',
    category: 'Continental',
    price: 379,
    rating: 4.8,
    isVeg: true,
    description:
      'Wood-fired thin crust topped with tangy San Marzano tomato sauce, fresh buffalo mozzarella, and basil leaves.',
    image:
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 11,
    name: 'Chocolate Brownie',
    category: 'Desserts & Drinks',
    price: 229,
    rating: 4.9,
    isVeg: true,
    description:
      'Warm fudgy walnut brownie drizzled with dark chocolate sauce, served with a scoop of creamy vanilla ice cream.',
    image:
      'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80',
  },
];

export default function FeaturedDishes({ cart, onAdd, onUpdateQty }) {
  const getQty = (id) => cart.find((entry) => entry.id === id)?.qty || 0;

  return (
    <section
      id="featured"
      className="relative overflow-hidden border-b border-stone-200/80 bg-white py-20 transition-colors duration-300 dark:border-white/10 dark:bg-stone-900 sm:py-24"
    >
      {/* Subtle warm ambient accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-orange-100/60 blur-3xl dark:bg-orange-600/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-amber-100/50 blur-3xl dark:bg-amber-500/10"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-orange-600">
            Chef&apos;s Selection
          </p>
          <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-stone-950 dark:text-white sm:text-4xl lg:text-[42px]">
            Our Featured Dishes
          </h2>
          <p className="mt-3 text-base text-stone-600 dark:text-stone-400 sm:text-lg">
            Discover the flavours everyone loves.
          </p>
        </div>

        {/* Cards Grid: 1 mobile, 2 tablet, 3 desktop */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {FEATURED_DISHES.map((dish) => {
            const qty = getQty(dish.id);

            return (
              <article
                key={dish.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-stone-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-orange-200 hover:shadow-xl hover:shadow-orange-500/10 dark:border-white/10 dark:bg-stone-950 dark:hover:border-orange-500/40"
              >
                {/* Dish Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/30 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-40" />

                  {/* Rating Badge */}
                  <div className="absolute right-3.5 top-3.5 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-stone-900 shadow-sm backdrop-blur-sm">
                    <Star className="h-3.5 w-3.5 fill-orange-500 text-orange-500" />
                    {dish.rating.toFixed(1)}
                  </div>

                  {/* Category / Veg Indicator */}
                  <div className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-stone-950/75 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        dish.isVeg ? 'bg-emerald-400' : 'bg-red-400'
                      }`}
                    />
                    {dish.category}
                  </div>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl font-bold text-stone-950 transition-colors duration-200 group-hover:text-orange-600 dark:text-white dark:group-hover:text-orange-400">
                      {dish.name}
                    </h3>
                    <span className="shrink-0 text-lg font-bold text-orange-600 dark:text-orange-400">
                      ₹{dish.price}
                    </span>
                  </div>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                    {dish.description}
                  </p>

                  {/* Action Row */}
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-stone-100 pt-4 dark:border-white/10">
                    <div className="flex items-center gap-1 text-xs font-medium text-stone-500 dark:text-stone-400">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      <span className="font-semibold text-stone-800 dark:text-stone-200">
                        {dish.rating.toFixed(1)}
                      </span>
                      <span>Guest Favorite</span>
                    </div>

                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => onAdd(dish)}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-stone-950 px-4 py-2 text-xs font-semibold text-white transition-all duration-300 hover:bg-orange-600 hover:shadow-md hover:shadow-orange-500/25 active:scale-95 dark:bg-orange-600 dark:hover:bg-orange-500"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" />
                        Add to Cart
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-1.5 py-1 ring-1 ring-orange-200">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(dish.id, qty - 1)}
                          aria-label={`Decrease quantity of ${dish.name}`}
                          className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-white text-stone-800 shadow-xs transition-colors hover:bg-orange-600 hover:text-white"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-5 text-center text-xs font-bold text-orange-700">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(dish.id, qty + 1)}
                          aria-label={`Increase quantity of ${dish.name}`}
                          className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-orange-600 text-white shadow-xs transition-colors hover:bg-orange-500"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* View Full Menu CTA */}
        <div className="mt-14 text-center">
          <a
            href="#menu"
            className="group inline-flex items-center gap-2.5 rounded-full bg-stone-950 px-8 py-3.5 text-sm font-semibold text-white shadow-md shadow-stone-950/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-500/25"
          >
            <span>View Full Menu</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
