import { useMemo, useState } from 'react';
import { Flame, Minus, Plus, Search, Sparkles, X } from 'lucide-react';
import { menuCategories, menuItems } from '../data/restaurant';

export default function MenuSection({ cart, onAdd, onUpdateQty }) {
  const [category, setCategory] = useState('All');
  const [diet, setDiet] = useState('all'); // 'all' | 'veg' | 'nonveg'
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return menuItems.filter((item) => {
      const matchCategory = category === 'All' || item.category === category;
      const matchDiet =
        diet === 'all' || (diet === 'veg' ? item.isVeg : !item.isVeg);
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchCategory && matchDiet && matchSearch;
    });
  }, [category, diet, searchQuery]);

  const getQty = (id) => cart.find((entry) => entry.id === id)?.qty || 0;

  const handleReset = () => {
    setCategory('All');
    setDiet('all');
    setSearchQuery('');
  };

  return (
    <section
      id="menu"
      className="scroll-mt-16 bg-[#FAF7F2] py-20 transition-colors duration-300 dark:bg-stone-950 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-orange-600 dark:border-orange-500/30 dark:bg-orange-500/10 dark:text-orange-400">
              Our Menu
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold text-stone-900 dark:text-white sm:text-4xl">
              Crafted fresh for every palate
            </h2>
            <p className="mt-3 text-stone-600 dark:text-stone-400">
              Mix and match Indian classics, Indo-Chinese favourites, and wood-fired
              Continental plates. Search or filter to find your favourite dish.
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-1 rounded-full border border-stone-300 bg-white p-1 shadow-xs dark:border-white/15 dark:bg-stone-900">
            {[
              { id: 'all', label: 'All' },
              { id: 'veg', label: 'Veg Only' },
              { id: 'nonveg', label: 'Non-Veg' },
            ].map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setDiet(option.id)}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 ${
                  diet === option.id
                    ? option.id === 'veg'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : option.id === 'nonveg'
                        ? 'bg-red-600 text-white shadow-xs'
                        : 'bg-stone-950 text-white shadow-xs dark:bg-orange-600'
                    : 'text-stone-600 hover:text-stone-950 dark:text-stone-300 dark:hover:text-white'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Search Bar + Live Result Count */}
        <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-md">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes, e.g. Paneer, Noodles, Pizza..."
              aria-label="Search menu dishes"
              className="w-full rounded-full border border-stone-300 bg-white py-2.5 pl-11 pr-10 text-sm text-stone-900 placeholder:text-stone-400 shadow-xs transition-all duration-200 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20 dark:border-white/15 dark:bg-stone-900 dark:text-white dark:placeholder:text-stone-500 dark:focus:border-orange-400"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-stone-800 dark:hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <p className="text-sm text-stone-500 dark:text-stone-400">
            Showing <strong className="text-stone-900 dark:text-white">{filtered.length}</strong>{' '}
            {filtered.length === 1 ? 'dish' : 'dishes'}
            {category !== 'All' ? ` in ${category}` : ''}
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-5 flex flex-wrap gap-2">
          {menuCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                category === cat
                  ? 'bg-orange-600 text-white shadow-sm shadow-orange-500/25'
                  : 'border border-stone-300 bg-white text-stone-700 hover:-translate-y-0.5 hover:border-orange-500 hover:text-orange-600 dark:border-white/15 dark:bg-stone-900 dark:text-stone-300 dark:hover:border-orange-400 dark:hover:text-orange-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Cards Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => {
            const qty = getQty(item.id);
            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-lg hover:shadow-orange-500/10 dark:border-white/10 dark:bg-stone-900 dark:hover:border-orange-500/40"
              >
                <div className="relative h-48 overflow-hidden bg-stone-200 dark:bg-stone-800">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute left-3 top-3 flex items-center gap-2">
                    <span
                      title={item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
                      className={`flex h-6 w-6 items-center justify-center rounded-md border bg-white/95 ${
                        item.isVeg ? 'border-emerald-600' : 'border-red-600'
                      }`}
                    >
                      <span
                        className={`h-2.5 w-2.5 rounded-full ${
                          item.isVeg ? 'bg-emerald-600' : 'bg-red-600'
                        }`}
                      />
                    </span>
                    {item.popular && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-orange-600 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                        <Sparkles className="h-3 w-3" />
                        Bestseller
                      </span>
                    )}
                  </div>
                  {item.spicy && (
                    <span
                      className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-red-600/90 text-white"
                      title="Spicy"
                    >
                      <Flame className="h-3.5 w-3.5" />
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-stone-900 transition-colors duration-200 group-hover:text-orange-600 dark:text-white dark:group-hover:text-orange-400">
                      {item.name}
                    </h3>
                    <span className="shrink-0 text-base font-bold text-orange-600 dark:text-orange-400">
                      ₹{item.price}
                    </span>
                  </div>

                  <p className="mt-1 text-xs font-medium uppercase tracking-wider text-stone-400 dark:text-stone-500">
                    {item.category}
                  </p>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                    {item.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-4 dark:border-white/10">
                    <span className="text-xs font-medium text-stone-500 dark:text-stone-400">
                      {item.isVeg ? 'Pure Veg' : 'Non-Veg'}
                    </span>

                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => onAdd(item)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-stone-950 px-4 py-1.5 text-xs font-semibold text-white transition-all duration-300 hover:bg-orange-600 hover:shadow-md hover:shadow-orange-500/25 active:scale-95 dark:bg-orange-600 dark:hover:bg-orange-500"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Add
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-2 rounded-full bg-orange-600 px-2 py-1 text-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, qty - 1)}
                          aria-label={`Remove one ${item.name}`}
                          className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full hover:bg-orange-700"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-4 text-center text-xs font-bold">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, qty + 1)}
                          aria-label={`Add one more ${item.name}`}
                          className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full hover:bg-orange-700"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="mt-10 rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center text-stone-500 dark:border-white/15 dark:bg-stone-900 dark:text-stone-400">
            <p>
              No dishes match your search or filter. Try another keyword or reset
              filters.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full bg-stone-950 px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-orange-600 dark:bg-orange-600 dark:hover:bg-orange-500"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
