import { ArrowRight, CalendarDays, Clock, MapPin, Star } from 'lucide-react';
import { restaurant } from '../data/restaurant';
import heroCurry from '../assets/hero-curry.jpg';
import heroPaneer from '../assets/hero-paneer.jpg';
import heroPasta from '../assets/hero-pasta.jpg';
import heroPizza from '../assets/hero-pizza.jpg';

const NOODLES_IMAGE =
  'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=700&q=80';

const SPICE_EMBERS = [
  { top: '14%', left: '54%', size: 5, delay: '0s', duration: '7s', color: '#f59e0b' },
  { top: '28%', left: '66%', size: 4, delay: '1.4s', duration: '6.5s', color: '#fb923c' },
  { top: '44%', left: '58%', size: 6, delay: '0.7s', duration: '8s', color: '#ea580c' },
  { top: '62%', left: '72%', size: 4, delay: '2.1s', duration: '7.5s', color: '#fbbf24' },
  { top: '18%', left: '84%', size: 5, delay: '0.3s', duration: '6.8s', color: '#f97316' },
  { top: '76%', left: '60%', size: 4, delay: '1.9s', duration: '7.2s', color: '#fcd34d' },
  { top: '52%', left: '89%', size: 5, delay: '2.6s', duration: '8.4s', color: '#ea580c' },
  { top: '12%', left: '26%', size: 3, delay: '1.1s', duration: '7.8s', color: '#f59e0b' },
  { top: '82%', left: '38%', size: 4, delay: '0.9s', duration: '6.6s', color: '#fb923c' },
  { top: '34%', left: '93%', size: 3, delay: '3s', duration: '7.4s', color: '#fbbf24' },
];

const softEdgeMask = {
  WebkitMaskImage: 'radial-gradient(ellipse 68% 68% at 50% 50%, #000 54%, transparent 94%)',
  maskImage: 'radial-gradient(ellipse 68% 68% at 50% 50%, #000 54%, transparent 94%)',
};

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0a0807] text-white"
    >
      <style>{`
        @keyframes sg-float-main {
          0%, 100% { transform: translate3d(0, 0, 0) rotate(-2deg); }
          50% { transform: translate3d(0, -14px, 0) rotate(1.5deg); }
        }
        @keyframes sg-float-slow {
          0%, 100% { transform: translate3d(0, 0, 0) rotate(3deg); }
          50% { transform: translate3d(-6px, -11px, 0) rotate(-1deg); }
        }
        @keyframes sg-float-reverse {
          0%, 100% { transform: translate3d(0, -10px, 0) rotate(-4deg); }
          50% { transform: translate3d(6px, 4px, 0) rotate(2deg); }
        }
        @keyframes sg-float-drift {
          0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
          50% { transform: translate3d(5px, -12px, 0) scale(1.03); }
        }
        @keyframes sg-ember {
          0%, 100% { transform: translate3d(0, 0, 0) scale(0.9); opacity: 0.35; }
          50% { transform: translate3d(8px, -18px, 0) scale(1.25); opacity: 0.9; }
        }
        @keyframes sg-glow-pulse {
          0%, 100% { opacity: 0.55; transform: scale(1); }
          50% { opacity: 0.85; transform: scale(1.08); }
        }
        .sg-float-main { animation: sg-float-main 7.5s ease-in-out infinite; will-change: transform; }
        .sg-float-slow { animation: sg-float-slow 9s ease-in-out infinite; will-change: transform; }
        .sg-float-reverse { animation: sg-float-reverse 8.2s ease-in-out infinite; will-change: transform; }
        .sg-float-drift { animation: sg-float-drift 10s ease-in-out infinite; will-change: transform; }
        .sg-ember { animation: sg-ember ease-in-out infinite; will-change: transform, opacity; }
        .sg-glow-pulse { animation: sg-glow-pulse 8s ease-in-out infinite; will-change: transform, opacity; }
        @media (prefers-reduced-motion: reduce) {
          .sg-float-main, .sg-float-slow, .sg-float-reverse, .sg-float-drift, .sg-ember, .sg-glow-pulse {
            animation: none !important;
          }
        }
      `}</style>

      {/* Atmospheric dining texture underneath */}
      <img
        src={restaurant.heroImage}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.12] mix-blend-luminosity"
      />

      {/* Deep obsidian backdrop with warm orange & golden spotlight glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_44%,rgba(234,88,12,0.22)_0%,rgba(120,53,15,0.12)_35%,rgba(10,8,7,0.96)_72%)]"
      />
      <div
        aria-hidden="true"
        className="sg-glow-pulse pointer-events-none absolute -top-24 right-[10%] h-[420px] w-[420px] rounded-full bg-orange-600/20 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="sg-glow-pulse pointer-events-none absolute bottom-[-80px] right-[26%] h-[340px] w-[340px] rounded-full bg-amber-500/20 blur-[100px]"
        style={{ animationDelay: '2.5s' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-[300px] w-[300px] rounded-full bg-amber-600/10 blur-[110px]"
      />

      {/* Floating 3D Food Visuals Stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden [perspective:1200px]"
      >
        {/* Paneer Curry Handi — Centerpiece 3D Hero Dish */}
        <div className="sg-float-main absolute right-[-6%] top-[16%] w-[210px] opacity-35 sm:right-[-2%] sm:top-[18%] sm:w-[300px] sm:opacity-55 lg:right-[6%] lg:top-[15%] lg:w-[390px] lg:opacity-95 xl:right-[9%] xl:w-[430px]">
          <img
            src={heroCurry}
            alt=""
            decoding="async"
            style={softEdgeMask}
            className="h-auto w-full select-none object-contain mix-blend-lighten drop-shadow-[0_28px_45px_rgba(234,88,12,0.28)]"
          />
        </div>

        {/* Paneer Tikka Skewer — Floating Upper Right */}
        <div className="sg-float-slow absolute right-[-8%] top-[-4%] hidden w-[200px] opacity-60 sm:block sm:right-[1%] sm:top-[-2%] sm:w-[220px] lg:right-[-1%] lg:top-[-4%] lg:w-[270px] lg:opacity-95 xl:right-[1%] xl:w-[300px]">
          <img
            src={heroPaneer}
            alt=""
            decoding="async"
            style={softEdgeMask}
            className="h-auto w-full select-none object-contain mix-blend-lighten drop-shadow-[0_22px_38px_rgba(245,158,11,0.25)]"
          />
        </div>

        {/* Wood-Fired Pizza Slice — Floating Lower Right */}
        <div className="sg-float-reverse absolute bottom-[10%] right-[-10%] w-[180px] opacity-35 sm:bottom-[14%] sm:right-[-3%] sm:w-[230px] sm:opacity-55 lg:bottom-[14%] lg:right-[2%] lg:w-[260px] lg:opacity-95 xl:right-[4%] xl:w-[285px]">
          <img
            src={heroPizza}
            alt=""
            decoding="async"
            style={softEdgeMask}
            className="h-auto w-full select-none object-contain mix-blend-lighten drop-shadow-[0_22px_38px_rgba(234,88,12,0.28)]"
          />
        </div>

        {/* Creamy Penne Pasta — Floating Upper-Mid Accent */}
        <div className="sg-float-drift absolute right-[24%] top-[4%] hidden w-[190px] opacity-80 lg:block lg:right-[27%] lg:top-[2%] lg:w-[220px] xl:right-[30%] xl:w-[240px]">
          <img
            src={heroPasta}
            alt=""
            decoding="async"
            style={softEdgeMask}
            className="h-auto w-full select-none object-contain mix-blend-lighten drop-shadow-[0_20px_34px_rgba(245,158,11,0.22)]"
          />
        </div>

        {/* Chinese Hakka Noodles — Floating 3D Medallion */}
        <div className="sg-float-slow absolute bottom-[16%] right-[24%] hidden lg:block lg:right-[26%] lg:bottom-[17%] xl:right-[29%]">
          <div className="relative h-28 w-28 overflow-hidden rounded-full border-2 border-amber-400/45 bg-stone-900 shadow-[0_20px_48px_rgba(0,0,0,0.75),0_0_28px_rgba(245,158,11,0.28)] ring-4 ring-orange-500/10 xl:h-32 xl:w-32">
            <img
              src={NOODLES_IMAGE}
              alt=""
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover brightness-105 contrast-110 saturate-115"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-stone-950/35 via-transparent to-amber-300/15" />
          </div>
        </div>

        {/* Subtle Floating Red Chili & Herb Accents */}
        <svg
          viewBox="0 0 64 64"
          className="sg-float-reverse absolute right-[23%] top-[48%] hidden h-10 w-10 rotate-[-28deg] text-red-600/85 drop-shadow-[0_8px_14px_rgba(220,38,38,0.4)] lg:block"
          fill="currentColor"
        >
          <path d="M51 12c-1 2-3 3-6 2-2 1-3 2-3 4 4 12-4 28-19 33-5 2-11 2-14-1 5-1 9-4 13-9 8-10 11-22 10-29 2-1 4-2 6-1 3-3 8-4 13-1z" />
          <path d="M44 12c2-4 6-6 10-6" stroke="#4d7c0f" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>

        <svg
          viewBox="0 0 48 48"
          className="sg-float-drift absolute right-[40%] top-[18%] hidden h-7 w-7 rotate-[18deg] text-emerald-500/75 drop-shadow-[0_6px_10px_rgba(16,185,129,0.28)] xl:block"
          fill="currentColor"
        >
          <path d="M24 6C13 12 8 24 12 36c11-2 21-10 24-22-4 2-8 3-12 3 0-4 0-8 0-11z" />
        </svg>

        {/* Golden Spice Embers & Particles */}
        {SPICE_EMBERS.map((ember, idx) => (
          <span
            key={idx}
            className="sg-ember absolute rounded-full blur-[0.5px]"
            style={{
              top: ember.top,
              left: ember.left,
              width: `${ember.size}px`,
              height: `${ember.size}px`,
              backgroundColor: ember.color,
              boxShadow: `0 0 ${ember.size * 3}px ${ember.color}`,
              animationDelay: ember.delay,
              animationDuration: ember.duration,
            }}
          />
        ))}
      </div>

      {/* Readability Gradient Scrim (protects all left-side text & bottom bar) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0a0807]/95 via-[#0a0807]/75 to-transparent sm:via-[#0a0807]/65 lg:w-[68%]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0a0807] via-[#0a0807]/80 to-transparent"
      />

      {/* Existing Hero Content — Kept Exactly Intact */}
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
