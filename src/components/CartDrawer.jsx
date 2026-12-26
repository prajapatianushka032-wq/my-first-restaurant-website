import { useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';

export default function CartDrawer({ isOpen, onClose, cart, onUpdateQty, onClear }) {
  const [ordered, setOrdered] = useState(false);

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax;

  const handleCheckout = () => {
    setOrdered(true);
    onClear();
  };

  const handleClose = () => {
    setOrdered(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-stone-950/60 backdrop-blur-xs"
        onClick={handleClose}
      />

      <aside className="relative flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-stone-200 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-amber-600" />
            <h3 className="font-display text-xl font-bold text-stone-900">Your Order</h3>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close order bag"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-stone-500 hover:bg-stone-100 hover:text-stone-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {ordered ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h4 className="font-display mt-5 text-2xl font-bold text-stone-900">
                Order Received!
              </h4>
              <p className="mt-2 max-w-xs text-sm text-stone-600">
                Thank you for ordering from Spice Garden. Your freshly prepared meal will be
                ready shortly.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-6 cursor-pointer rounded-full bg-stone-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-amber-600"
              >
                Back to Menu
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center text-stone-500">
              <ShoppingBag className="h-12 w-12 text-stone-300" />
              <p className="mt-4 text-sm font-medium text-stone-700">Your bag is empty</p>
              <p className="mt-1 text-xs">Add delicious dishes from our menu to get started.</p>
            </div>
          ) : (
            <ul className="space-y-4">
              {cart.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center gap-3 rounded-xl border border-stone-200 p-3"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-16 w-16 shrink-0 rounded-lg object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold text-stone-900">
                      {item.name}
                    </div>
                    <div className="mt-0.5 text-xs font-medium text-amber-700">
                      ₹{item.price} each
                    </div>
                    <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-stone-200 bg-stone-50 px-2 py-0.5">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, item.qty - 1)}
                        className="cursor-pointer p-0.5 text-stone-600 hover:text-stone-900"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="min-w-4 text-center text-xs font-bold text-stone-900">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, item.qty + 1)}
                        className="cursor-pointer p-0.5 text-stone-600 hover:text-stone-900"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-stone-900">
                      ₹{item.price * item.qty}
                    </div>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, 0)}
                      aria-label={`Remove ${item.name}`}
                      className="mt-2 cursor-pointer text-stone-400 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {!ordered && cart.length > 0 && (
          <div className="border-t border-stone-200 bg-stone-50 px-6 py-5">
            <div className="space-y-2 text-sm text-stone-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>GST (5%)</span>
                <span>₹{tax}</span>
              </div>
              <div className="flex justify-between border-t border-stone-200 pt-2 text-base font-bold text-stone-900">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="mt-4 w-full cursor-pointer rounded-full bg-amber-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-amber-500"
            >
              Place Order • ₹{total}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
