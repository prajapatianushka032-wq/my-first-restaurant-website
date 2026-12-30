import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  CheckCircle2,
  CreditCard,
  Info,
  Minus,
  Plus,
  QrCode,
  Search,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Trash2,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { restaurant } from '../data/restaurant';
import { qrCategories, qrMenuItems } from '../data/qrMenu';

const PAYMENT_OPTIONS = [
  {
    id: 'upi',
    title: 'UPI',
    subtitle: 'Google Pay, PhonePe, Paytm',
    icon: Smartphone,
  },
  {
    id: 'qr',
    title: 'QR Payment',
    subtitle: 'Scan & pay at your table',
    icon: QrCode,
  },
  {
    id: 'card',
    title: 'Cards',
    subtitle: 'Visa, Mastercard, RuPay',
    icon: CreditCard,
  },
  {
    id: 'cash',
    title: 'Cash on Counter',
    subtitle: 'Pay after you finish dining',
    icon: Banknote,
  },
];

function getInitialTableNumber() {
  try {
    const hash = window.location.hash;
    const queryPart = hash.includes('?') ? hash.split('?')[1] : window.location.search;
    const params = new URLSearchParams(queryPart);
    const value = params.get('table');
    if (value && value.trim()) {
      const cleaned = value.trim();
      return /^\d$/.test(cleaned) ? `0${cleaned}` : cleaned;
    }
  } catch {
    // Fallback to default demo table
  }
  return '07';
}

export default function QrOrderingApp({ onExit }) {
  const [step, setStep] = useState('landing'); // landing | menu | cart | checkout | payment | confirmed
  const [tableNumber, setTableNumber] = useState(getInitialTableNumber);
  const [category, setCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState([]);
  const [customerName, setCustomerName] = useState('');
  const [instructions, setInstructions] = useState('');
  const [nameError, setNameError] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [orderId, setOrderId] = useState('');

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return qrMenuItems.filter((item) => {
      const matchCat = category === 'All' || item.category === category;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [category, searchQuery]);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax;

  const getQty = (id) => cart.find((entry) => entry.id === id)?.qty || 0;

  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.id === item.id ? { ...entry, qty: entry.qty + 1 } : entry
        );
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const updateQty = (id, qty) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((entry) => entry.id !== id));
      return;
    }
    setCart((prev) =>
      prev.map((entry) => (entry.id === id ? { ...entry, qty } : entry))
    );
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((entry) => entry.id !== id));
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setNameError('Please enter your name for the table order.');
      return;
    }
    setNameError('');
    setStep('payment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePlaceDemoOrder = () => {
    const generated = `SG-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderId(generated);
    setStep('confirmed');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartNewOrder = (targetStep) => {
    setCart([]);
    setInstructions('');
    setStep(targetStep);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectedPayment =
    PAYMENT_OPTIONS.find((opt) => opt.id === paymentMethod) || PAYMENT_OPTIONS[0];

  /* 1. QR LANDING PAGE */
  if (step === 'landing') {
    return (
      <div className="min-h-screen bg-stone-950 text-white">
        <div className="mx-auto flex min-h-screen max-w-md flex-col justify-between px-5 py-8">
          {/* Top Brand Bar */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-600 text-white shadow-lg shadow-orange-600/30">
                <UtensilsCrossed className="h-5 w-5" />
              </span>
              <div className="leading-none">
                <div className="font-display text-lg font-bold tracking-tight">
                  {restaurant.name}
                </div>
                <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-orange-400">
                  Table Ordering
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onExit}
              className="cursor-pointer rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-stone-300 transition-colors hover:border-orange-500/50 hover:text-white"
            >
              Website
            </button>
          </div>

          {/* Center QR Welcome Card */}
          <div className="my-8 rounded-3xl border border-white/10 bg-stone-900/90 p-7 text-center shadow-2xl shadow-black/50 backdrop-blur-md">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-white p-3 shadow-lg shadow-orange-500/20">
              <QrCode className="h-full w-full text-stone-950" strokeWidth={1.6} />
            </div>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-orange-500/40 bg-orange-500/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-orange-300">
              <Sparkles className="h-3.5 w-3.5" />
              Table No. {tableNumber}
            </div>

            <h1 className="font-display mt-4 text-3xl font-bold leading-tight">
              Welcome to {restaurant.name}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-stone-300">
              Browse our digital menu, customize your meal, and place your table
              order straight from your phone.
            </p>

            {/* Quick Table Switcher for Demo */}
            <div className="mt-5 flex items-center justify-center gap-2 text-xs text-stone-400">
              <label htmlFor="table-select">Demo Table:</label>
              <select
                id="table-select"
                value={tableNumber}
                onChange={(e) => setTableNumber(e.target.value)}
                className="cursor-pointer rounded-lg border border-white/15 bg-stone-950 px-2.5 py-1 text-xs font-semibold text-white focus:border-orange-500 focus:outline-none"
              >
                {Array.from({ length: 12 }, (_, idx) => {
                  const num = String(idx + 1).padStart(2, '0');
                  return (
                    <option key={num} value={num}>
                      Table {num}
                    </option>
                  );
                })}
              </select>
            </div>

            <button
              type="button"
              onClick={() => {
                setStep('menu');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mt-7 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-orange-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-600/30 transition-all duration-300 hover:bg-orange-500 active:scale-[0.98]"
            >
              <span>View Menu</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Demo Disclaimer */}
          <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-stone-400">
            <Info className="h-3.5 w-3.5 shrink-0 text-amber-400" />
            Frontend demonstration only — no real orders or payments are processed.
          </p>
        </div>
      </div>
    );
  }

  /* SHARED APP SHELL FOR STEPS 2–7 */
  return (
    <div className="min-h-screen bg-[#FAF7F2] text-stone-900">
      {/* Compact Sticky Mobile-First Header */}
      <header className="sticky top-0 z-40 border-b border-stone-200/90 bg-white/95 shadow-xs backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-2xl items-center justify-between px-4">
          <div className="flex items-center gap-2.5">
            {step === 'menu' ? (
              <button
                type="button"
                onClick={() => setStep('landing')}
                aria-label="Back to QR landing"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-stone-200 text-stone-700 transition-colors hover:border-orange-500 hover:text-orange-600"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            ) : step !== 'confirmed' ? (
              <button
                type="button"
                onClick={() => {
                  if (step === 'cart') setStep('menu');
                  else if (step === 'checkout') setStep('cart');
                  else if (step === 'payment') setStep('checkout');
                }}
                aria-label="Go back"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-stone-200 text-stone-700 transition-colors hover:border-orange-500 hover:text-orange-600"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            ) : (
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-600 text-white">
                <UtensilsCrossed className="h-4 w-4" />
              </span>
            )}

            <div className="leading-tight">
              <div className="font-display text-base font-bold text-stone-950">
                {restaurant.name}
              </div>
              <div className="text-[11px] font-semibold text-orange-600">
                Table No. {tableNumber}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setStep('cart')}
            aria-label="Open cart"
            className="relative inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-stone-950 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-orange-600"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Cart</span>
            {cartCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 pb-28 pt-5">
        {/* 2 & 3. DIGITAL MENU + FOOD SELECTION */}
        {step === 'menu' && (
          <div>
            {/* Search Bar */}
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search paneer, noodles, pizza, dessert..."
                aria-label="Search digital menu"
                className="w-full rounded-full border border-stone-300 bg-white py-2.5 pl-11 pr-10 text-sm text-stone-900 placeholder:text-stone-400 shadow-xs focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-stone-400 hover:bg-stone-100 hover:text-stone-700"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Category Filter Pills */}
            <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
              {qrCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`shrink-0 cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 ${
                    category === cat
                      ? 'bg-orange-600 text-white shadow-sm'
                      : 'border border-stone-300 bg-white text-stone-700 hover:border-orange-500 hover:text-orange-600'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Food Items List */}
            <div className="mt-5 space-y-3.5">
              {filteredItems.map((item) => {
                const qty = getQty(item.id);
                return (
                  <article
                    key={item.id}
                    className="flex gap-3.5 rounded-2xl border border-stone-200/90 bg-white p-3 shadow-xs transition-all duration-200 hover:border-orange-200 hover:shadow-md"
                  >
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-stone-100">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      <span
                        title={item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
                        className={`absolute left-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded border bg-white/95 ${
                          item.isVeg ? 'border-emerald-600' : 'border-red-600'
                        }`}
                      >
                        <span
                          className={`h-2 w-2 rounded-full ${
                            item.isVeg ? 'bg-emerald-600' : 'bg-red-600'
                          }`}
                        />
                      </span>
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h2 className="font-display text-base font-bold leading-snug text-stone-950">
                            {item.name}
                          </h2>
                          <span className="shrink-0 text-sm font-bold text-orange-600">
                            ₹{item.price}
                          </span>
                        </div>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-stone-500">
                          {item.description}
                        </p>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between">
                        <span className="text-[11px] font-medium text-stone-400">
                          {item.category}
                        </span>

                        {qty === 0 ? (
                          <button
                            type="button"
                            onClick={() => addToCart(item)}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-stone-950 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-orange-600"
                          >
                            <Plus className="h-3.5 w-3.5" />
                            Add to Cart
                          </button>
                        ) : (
                          <div className="inline-flex items-center gap-2 rounded-full bg-orange-600 px-1.5 py-1 text-white">
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, qty - 1)}
                              aria-label={`Decrease ${item.name}`}
                              className="flex h-5 w-5 cursor-pointer items-center justify-center rounded-full hover:bg-orange-700"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-4 text-center text-xs font-bold">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, qty + 1)}
                              aria-label={`Increase ${item.name}`}
                              className="flex h-5 w-5 cursor-pointer items-center justify-center rounded-full hover:bg-orange-700"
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

              {filteredItems.length === 0 && (
                <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-8 text-center text-sm text-stone-500">
                  No dishes found. Try a different search or category.
                </div>
              )}
            </div>

            {/* Sticky Bottom Cart Bar */}
            {cartCount > 0 && (
              <div className="fixed inset-x-0 bottom-0 z-40 border-t border-stone-200 bg-white/95 p-3 shadow-[0_-8px_24px_rgba(0,0,0,0.08)] backdrop-blur-md">
                <div className="mx-auto max-w-2xl">
                  <button
                    type="button"
                    onClick={() => {
                      setStep('cart');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="flex w-full cursor-pointer items-center justify-between rounded-full bg-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-orange-600/25 transition-colors hover:bg-orange-500"
                  >
                    <span>
                      {cartCount} {cartCount === 1 ? 'item' : 'items'} • ₹{subtotal}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      View Cart <ArrowRight className="h-4 w-4" />
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 4. SHOPPING CART */}
        {step === 'cart' && (
          <div>
            <h1 className="font-display text-2xl font-bold text-stone-950">
              Your Cart
            </h1>
            <p className="mt-1 text-sm text-stone-500">
              Table No. {tableNumber} • Review items before checkout
            </p>

            {cart.length === 0 ? (
              <div className="mt-6 rounded-3xl border border-dashed border-stone-300 bg-white p-10 text-center">
                <ShoppingBag className="mx-auto h-10 w-10 text-stone-300" />
                <p className="mt-3 text-sm text-stone-600">Your cart is empty.</p>
                <button
                  type="button"
                  onClick={() => setStep('menu')}
                  className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-stone-950 px-6 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
                >
                  Browse Menu
                </button>
              </div>
            ) : (
              <>
                <div className="mt-5 space-y-3">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3.5 rounded-2xl border border-stone-200 bg-white p-3.5 shadow-xs"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-16 w-16 rounded-xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <h2 className="truncate font-semibold text-stone-950">
                          {item.name}
                        </h2>
                        <div className="text-xs text-stone-500">
                          ₹{item.price} each
                        </div>
                        <div className="mt-2 inline-flex items-center gap-2 rounded-full bg-stone-100 px-1.5 py-0.5">
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, item.qty - 1)}
                            aria-label={`Decrease ${item.name}`}
                            className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-white text-stone-800 shadow-xs hover:bg-orange-600 hover:text-white"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-5 text-center text-xs font-bold">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, item.qty + 1)}
                            aria-label={`Increase ${item.name}`}
                            className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-orange-600 text-white hover:bg-orange-500"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-2">
                        <span className="text-sm font-bold text-stone-950">
                          ₹{item.price * item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="cursor-pointer rounded-full p-1.5 text-stone-400 transition-colors hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bill Breakdown */}
                <div className="mt-6 rounded-2xl border border-stone-200 bg-white p-5 shadow-xs">
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-stone-600">
                      <span>Subtotal</span>
                      <span>₹{subtotal}</span>
                    </div>
                    <div className="flex justify-between text-stone-600">
                      <span>GST (5% demo)</span>
                      <span>₹{tax}</span>
                    </div>
                    <div className="flex justify-between border-t border-stone-200 pt-3 text-base font-bold text-stone-950">
                      <span>Total</span>
                      <span className="text-orange-600">₹{total}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setStep('checkout');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="mt-5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-stone-950 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
                  >
                    Proceed to Checkout
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        {/* 5. CHECKOUT PAGE */}
        {step === 'checkout' && (
          <form onSubmit={handleCheckoutSubmit}>
            <h1 className="font-display text-2xl font-bold text-stone-950">
              Checkout
            </h1>
            <p className="mt-1 text-sm text-stone-500">
              Confirm your details for Table No. {tableNumber}
            </p>

            {/* Order Summary */}
            <div className="mt-5 rounded-2xl border border-stone-200 bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between border-b border-stone-100 pb-3">
                <h2 className="font-semibold text-stone-950">Order Summary</h2>
                <span className="rounded-full bg-orange-50 px-3 py-0.5 text-xs font-semibold text-orange-600">
                  Table No. {tableNumber}
                </span>
              </div>
              <ul className="mt-3 space-y-2 text-sm">
                {cart.map((item) => (
                  <li key={item.id} className="flex justify-between text-stone-700">
                    <span>
                      {item.qty} × {item.name}
                    </span>
                    <span className="font-medium">₹{item.price * item.qty}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex justify-between border-t border-stone-200 pt-3 text-base font-bold text-stone-950">
                <span>Total Payable</span>
                <span className="text-orange-600">₹{total}</span>
              </div>
            </div>

            {/* Guest Info */}
            <div className="mt-5 space-y-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-xs">
              <div>
                <label
                  htmlFor="qr-customer-name"
                  className="block text-sm font-semibold text-stone-800"
                >
                  Customer Name <span className="text-orange-600">*</span>
                </label>
                <input
                  id="qr-customer-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => {
                    setCustomerName(e.target.value);
                    if (nameError) setNameError('');
                  }}
                  placeholder="Enter your name"
                  className="mt-1.5 w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm text-stone-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                />
                {nameError && (
                  <p className="mt-1.5 text-xs font-medium text-red-600">
                    {nameError}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="qr-instructions"
                  className="block text-sm font-semibold text-stone-800"
                >
                  Special Instructions{' '}
                  <span className="text-xs font-normal text-stone-400">
                    (Optional)
                  </span>
                </label>
                <textarea
                  id="qr-instructions"
                  rows={3}
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder="e.g. Less spicy, extra chutney, no onions..."
                  className="mt-1.5 w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm text-stone-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-stone-950 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
            >
              Continue to Payment
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        )}

        {/* 6. PAYMENT UI */}
        {step === 'payment' && (
          <div>
            <h1 className="font-display text-2xl font-bold text-stone-950">
              Select Payment Method
            </h1>
            <p className="mt-1 text-sm text-stone-500">
              Table No. {tableNumber} • Total Due:{' '}
              <strong className="text-orange-600">₹{total}</strong>
            </p>

            <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <span>
                <strong>Frontend Demo Only:</strong> These payment options are visual
                placeholders. No real payment or transaction is processed.
              </span>
            </div>

            <div className="mt-5 space-y-3">
              {PAYMENT_OPTIONS.map((option) => {
                const Icon = option.icon;
                const active = paymentMethod === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setPaymentMethod(option.id)}
                    className={`flex w-full cursor-pointer items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-200 ${
                      active
                        ? 'border-orange-500 bg-orange-50/70 shadow-sm ring-1 ring-orange-500/30'
                        : 'border-stone-200 bg-white hover:border-orange-300'
                    }`}
                  >
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        active
                          ? 'bg-orange-600 text-white'
                          : 'bg-stone-100 text-stone-700'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="font-semibold text-stone-950">
                        {option.title}
                      </div>
                      <div className="text-xs text-stone-500">
                        {option.subtitle}
                      </div>
                    </div>
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                        active ? 'border-orange-600' : 'border-stone-300'
                      }`}
                    >
                      {active && (
                        <span className="h-2.5 w-2.5 rounded-full bg-orange-600" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handlePlaceDemoOrder}
              className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-orange-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-600/25 transition-colors hover:bg-orange-500"
            >
              Place Demo Order • ₹{total}
            </button>
          </div>
        )}

        {/* 7. ORDER CONFIRMATION */}
        {step === 'confirmed' && (
          <div className="rounded-3xl border border-stone-200 bg-white p-7 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <CheckCircle2 className="h-9 w-9" />
            </div>

            <h1 className="font-display mt-5 text-2xl font-bold text-stone-950">
              Demo Order Confirmed!
            </h1>
            <p className="mt-2 text-sm text-stone-600">
              Thank you, <strong>{customerName || 'Guest'}</strong>. This is a
              preview confirmation for your table order.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl bg-[#FAF7F2] p-4 text-left text-sm">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                  Order Number
                </div>
                <div className="mt-0.5 font-bold text-stone-950">{orderId}</div>
              </div>
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                  Table Number
                </div>
                <div className="mt-0.5 font-bold text-orange-600">
                  Table No. {tableNumber}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                  Payment Choice
                </div>
                <div className="mt-0.5 font-semibold text-stone-800">
                  {selectedPayment.title}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                  Demo Total
                </div>
                <div className="mt-0.5 font-semibold text-stone-800">₹{total}</div>
              </div>
            </div>

            {instructions.trim() && (
              <div className="mt-3 rounded-xl bg-stone-50 px-4 py-2.5 text-left text-xs text-stone-600">
                <strong>Note:</strong> {instructions.trim()}
              </div>
            )}

            <p className="mt-5 flex items-center justify-center gap-1.5 rounded-xl bg-amber-50 px-3 py-2 text-[11px] font-medium text-amber-800">
              <Info className="h-3.5 w-3.5 shrink-0" />
              Frontend demo only — no real order or payment was sent.
            </p>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={() => handleStartNewOrder('menu')}
                className="flex-1 cursor-pointer rounded-full bg-stone-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
              >
                Order More Items
              </button>
              <button
                type="button"
                onClick={() => handleStartNewOrder('landing')}
                className="flex-1 cursor-pointer rounded-full border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-800 transition-colors hover:border-orange-500 hover:text-orange-600"
              >
                Back to Table Home
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
