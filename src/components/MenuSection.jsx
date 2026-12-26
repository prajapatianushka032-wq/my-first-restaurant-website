import { useState } from 'react';
import { Flame, Minus, Plus, Sparkles } from 'lucide-react';
import { menuCategories, menuItems } from '../data/restaurant';

export default function MenuSection({ cart, onAdd, onUpdateQty }) {
  const [category, setCategory] = useState('All');
  const [diet, setDiet] = useState('all'); // 'all' | 'veg' | 'nonveg'

  const filtered = menuItems.filter((item) => {
    const matchCategory = category === 'All' || item.category === category;
    const matchDiet =
      diet === 'all' || (diet === 'veg' ? item.isVeg : !item.isVeg);
    return matchCategory && matchDiet;
  });

  const getQty = (id) => cart.find((entry) => entry.id === id)?.qty || 0;

  return (
    <section id="menu" className="scroll-mt-16 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-amber-700">
              Our Menu
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold text-stone-900 sm:text-4xl">
              Crafted fresh for every palate
            </h2>
            <p className="mt-3 text-stone-600">
              Mix and match Indian classics, Indo-Chinese favourites, and wood-fired
              Continental plates. Add dishes to your bag to place an order.
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-1 rounded-full border border-stone-300 bg-white p-1">
            {[
              { id: 'all', label: 'All' },
              { id: 'veg', label: 'Veg Only' },
              { id: 'nonveg', label: 'Non-Veg' },
            ].map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setDiet(option.id)}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  diet === option.id
                    ? option.id === 'veg'
                      ? 'bg-emerald-600 text-white'
                      : option.id === 'nonveg'
                        ? 'bg-red-600 text-white'
                        : 'bg-stone-900 text-white'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {menuCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                category === cat
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'border border-stone-300 bg-white text-stone-700 hover:border-amber-500 hover:text-amber-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => {
            const qty = getQty(item.id);
            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="relative h-48 overflow-hidden bg-stone-200">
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
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-600 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                        <Sparkles className="h-3 w-3" />
                        Bestseller
                      </span>
                    )}
                  </div>
                  {item.spicy && (
                    <span className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-red-600/90 text-white" title="Spicy">
                      <Flame className="h-3.5 w-3.5" />
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-stone-900">
                      {item.name}
                    </h3>
                    <span className="shrink-0 text-base font-bold text-amber-700">
                      ₹{item.price}
                    </span>
                  </div>

                  <p className="mt-1 text-xs font-medium uppercase tracking-wider text-stone-400">
                    {item.category}
                  </p>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-stone-600">
                    {item.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-4">
                    <span className="text-xs font-medium text-stone-500">
                      {item.isVeg ? 'Pure Veg' : 'Non-Veg'}
                    </span>

                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => onAdd(item)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-stone-900 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-amber-600"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Add
                      </button>
                    ) : (
                      <div className="inline-flex items-center gap-2 rounded-full bg-amber-600 px-2 py-1 text-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, qty - 1)}
                          aria-label={`Remove one ${item.name}`}
                          className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full hover:bg-amber-700"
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
                          className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full hover:bg-amber-700"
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
          <div className="mt-10 rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center text-stone-500">
            No dishes match this filter. Try switching to <strong>All</strong>.
          </div>
        )}
      </div>
    </section>
  );
}
