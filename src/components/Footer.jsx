import { Clock, Mail, MapPin, Phone, UtensilsCrossed } from 'lucide-react';
import { restaurant } from '../data/restaurant';

export default function Footer() {
  return (
    <footer id="contact" className="bg-stone-950 pt-16 pb-10 text-stone-300">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-stone-800 pb-12 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5 text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-600">
                <UtensilsCrossed className="h-4 w-4" />
              </span>
              <span className="font-display text-xl font-bold">{restaurant.name}</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-stone-400">
              {restaurant.tagline} bringing Indian, Chinese, and Continental flavours together
              under one warm roof.
            </p>
          </div>

          <div>
            <h4 className="font-display text-base font-bold text-white">Opening Hours</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-stone-400">
              {restaurant.hours.map((entry) => (
                <li key={entry.day} className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 text-amber-500" />
                  <span>
                    <strong className="text-stone-200">{entry.day}:</strong> {entry.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-base font-bold text-white">Contact Us</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-stone-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                <span>{restaurant.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-amber-500" />
                <span>{restaurant.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-amber-500" />
                <span>{restaurant.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 text-center text-xs text-stone-500">
          © {new Date().getFullYear()} {restaurant.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
