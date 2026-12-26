import { useState } from 'react';
import { CalendarDays, CheckCircle2, Clock, Users } from 'lucide-react';

const timeSlots = [
  '12:30 PM',
  '1:30 PM',
  '7:00 PM',
  '7:30 PM',
  '8:00 PM',
  '8:30 PM',
  '9:00 PM',
];

export default function ReservationSection() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    date: '',
    time: '8:00 PM',
    guests: '4',
    seating: 'Indoor Family',
  });
  const [booked, setBooked] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setBooked(true);
  };

  return (
    <section
      id="reserve"
      className="scroll-mt-16 border-t border-stone-200/80 bg-stone-900 py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold uppercase tracking-widest text-amber-400">
              Reservations
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold sm:text-4xl">
              Reserve your family table
            </h2>
            <p className="mt-4 text-base leading-relaxed text-stone-300">
              Planning a weekend dinner, birthday celebration, or get-together? Book your
              table in advance and we&apos;ll have everything ready for you.
            </p>

            <div className="mt-8 space-y-3 text-sm text-stone-300">
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5 text-amber-400" />
                <span>Private family booths available for 6–20 guests</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-amber-400" />
                <span>Instant booking confirmation</span>
              </div>
              <div className="flex items-center gap-3">
                <CalendarDays className="h-5 w-5 text-amber-400" />
                <span>Complimentary dessert for birthday tables</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white p-6 text-stone-900 shadow-xl sm:p-8">
              {booked ? (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="font-display mt-5 text-2xl font-bold text-stone-900">
                    Table Reserved!
                  </h3>
                  <p className="mt-2 text-sm text-stone-600">
                    Thank you, <strong>{form.name}</strong>! Your table for{' '}
                    <strong>{form.guests} guests</strong> ({form.seating}) is booked for{' '}
                    <strong>{form.date}</strong> at <strong>{form.time}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setBooked(false)}
                    className="mt-6 cursor-pointer rounded-full bg-stone-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-amber-600"
                  >
                    Make Another Booking
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-stone-600">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                        className="w-full rounded-xl border border-stone-300 bg-stone-50 px-4 py-2.5 text-sm outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-500/20"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-stone-600">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full rounded-xl border border-stone-300 bg-stone-50 px-4 py-2.5 text-sm outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-500/20"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-stone-600">
                        Date
                      </label>
                      <input
                        type="date"
                        required
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className="w-full rounded-xl border border-stone-300 bg-stone-50 px-4 py-2.5 text-sm outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-500/20"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-stone-600">
                        Time Slot
                      </label>
                      <select
                        value={form.time}
                        onChange={(e) => setForm({ ...form, time: e.target.value })}
                        className="w-full rounded-xl border border-stone-300 bg-stone-50 px-4 py-2.5 text-sm outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-500/20"
                      >
                        {timeSlots.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-stone-600">
                        Guests
                      </label>
                      <select
                        value={form.guests}
                        onChange={(e) => setForm({ ...form, guests: e.target.value })}
                        className="w-full rounded-xl border border-stone-300 bg-stone-50 px-4 py-2.5 text-sm outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-500/20"
                      >
                        {['2', '4', '6', '8', '10', '12+'].map((num) => (
                          <option key={num} value={num}>
                            {num} Guests
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-stone-600">
                      Seating Preference
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {['Indoor Family', 'Outdoor Garden', 'Private Booth'].map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setForm({ ...form, seating: type })}
                          className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                            form.seating === type
                              ? 'bg-amber-600 text-white'
                              : 'border border-stone-300 bg-white text-stone-700 hover:border-amber-500'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full cursor-pointer rounded-full bg-amber-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-amber-500"
                  >
                    Confirm Table Reservation
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
