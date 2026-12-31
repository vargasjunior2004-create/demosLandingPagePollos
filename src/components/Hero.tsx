import { useEffect, useState } from 'react';
import { ArrowDownRight, Bike, Clock, Flame, ShoppingBag } from 'lucide-react';
import { BRAND_IMAGES } from '../data/menu';
import { FoodImage } from './FoodImage';
import { Seal } from './Seal';

interface HeroProps {
  onOpenOrder: () => void;
}

const HERO_FACTS = [
  {
    icon: Flame,
    label: 'Cocción lenta',
    value: 'Carbón vegetal 100% natural',
  },
  {
    icon: Bike,
    label: 'Envíos a domicilio',
    value: 'Delivery gratis desde Bs 150',
  },
  {
    icon: Clock,
    label: 'Atención diaria',
    value: '12:00 a 23:30 · WhatsApp directo',
  },
];

export function Hero({ onOpenOrder }: HeroProps) {
  const [parallaxY, setParallaxY] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 800);
        setParallaxY(y * 0.12);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#0E0C0B]"
    >
      {/* Background photography with subtle scroll depth */}
      <div
        className="pointer-events-none absolute inset-0 scale-105 will-change-transform"
        style={{ transform: `translate3d(0, ${parallaxY}px, 0) scale(1.05)` }}
      >
        <FoodImage
          src={BRAND_IMAGES.hero}
          alt="Pollo entero a la brasa dorado girando sobre carbón encendido y brasas naranjas"
          loading="eager"
          fallbackTitle="BRASA HOUSE"
          className="object-[72%_45%] sm:object-[70%_46%]"
        />
      </div>

      {/* Contrast scrims: readable copy on the calm left side, embers stay visible on the right */}
      <div className="hero-scrim-left pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0C0B] via-[#0E0C0B]/10 to-[#0E0C0B]/70" />
      <div className="ember-vignette pointer-events-none absolute inset-0" />

      {/* Main editorial content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-5 pt-28 pb-10 sm:px-8 sm:pt-32 sm:pb-16 lg:px-10">
        <div className="max-w-[660px]">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#F7F1E7]/15 bg-[#0E0C0B]/50 px-4 py-2 text-[13px] font-medium text-[#F7F1E7]/85 backdrop-blur-md">
            <Flame className="h-4 w-4 text-[#FF5A1F]" aria-hidden="true" />
            <span>Parrilla al carbón · Santa Cruz de la Sierra</span>
          </p>

          <h1 className="mt-6 font-display text-[clamp(2.85rem,6.3vw,5.35rem)] leading-[1.02] text-[#F7F1E7] text-balance">
            El sabor que{' '}
            <span className="relative inline-block text-[#FF5A1F]">
              enciende
              <svg
                aria-hidden="true"
                viewBox="0 0 220 14"
                preserveAspectRatio="none"
                className="absolute -bottom-1 left-0 h-[0.16em] w-full text-[#FFB524] sm:-bottom-2"
              >
                <path
                  d="M4 10 C 56 3, 138 2, 216 7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
              </svg>
            </span>{' '}
            tus antojos
          </h1>

          <p className="mt-7 max-w-[520px] text-[16.5px] leading-[1.65] text-[#F7F1E7]/80 sm:text-[17.5px]">
            El auténtico sabor de la brasa, preparado para conquistar tu paladar.
            Pollo marinado por 24 horas, hamburguesas smash y alitas glaseadas sobre fuego real.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#menu" className="btn btn-ember h-[52px] gap-2 px-7 text-base">
              <span>Ver la carta</span>
              <ArrowDownRight className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenOrder}
              className="btn btn-ghost-light h-[52px] cursor-pointer gap-2 px-6 text-base"
            >
              <ShoppingBag className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
              <span>Armar mi pedido</span>
            </button>
          </div>
        </div>
      </div>

      {/* Signature seal floating over the embers */}
      <div className="absolute right-8 bottom-[124px] z-10 hidden lg:block xl:right-12">
        <Seal />
      </div>

      {/* Bottom fact strip */}
      <div className="relative z-10 border-t border-[#F7F1E7]/10 bg-[#0E0C0B]/72 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[#F7F1E7]/10 px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8 lg:px-10">
          {HERO_FACTS.map((fact) => {
            const Icon = fact.icon;
            return (
              <div key={fact.label} className="flex items-center gap-3.5 py-3.5 sm:px-6 sm:py-4 sm:first:pl-0 sm:last:pr-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF5A1F]/12 text-[#FF5A1F]">
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#F7F1E7]/55">{fact.label}</p>
                  <p className="mt-0.5 text-[14.5px] font-semibold leading-snug text-[#F7F1E7] tabular-nums">
                    {fact.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
