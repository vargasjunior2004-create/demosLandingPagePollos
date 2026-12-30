import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { BRAND_IMAGES } from '../data/menu';
import { FoodImage } from './FoodImage';

interface HeroProps {
  onOpenOrder: () => void;
}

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
        setParallaxY(y * 0.14);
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
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#0E0E10]"
    >
      {/* Background Hero Photography with subtle scroll depth */}
      <div
        className="pointer-events-none absolute inset-0 scale-105 will-change-transform"
        style={{ transform: `translate3d(0, ${parallaxY}px, 0) scale(1.05)` }}
      >
        <FoodImage
          src={BRAND_IMAGES.hero}
          alt="Pollo entero a la brasa dorado girando sobre carbón encendido y brasas naranjas"
          loading="eager"
          fallbackTitle="BRASA HOUSE"
          className="object-[70%_45%] sm:object-[68%_46%]"
        />
      </div>

      {/* Measured contrast scrims ensuring WCAG AA text contrast over embers */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0E0E10]/95 via-[#0E0E10]/70 to-[#0E0E10]/20" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0E10] via-transparent to-[#0E0E10]/55" />
      <div className="pointer-events-none absolute inset-0 charcoal-vignette opacity-70" />

      {/* Main Editorial Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-5 pt-28 pb-14 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <p className="mb-5 flex items-center gap-3 text-xs font-medium tracking-[0.14em] text-[#F6F1EA]/75 sm:text-sm">
            <span className="inline-block h-[2px] w-8 bg-[#FF5714]" aria-hidden="true" />
            <span>Parrilla al carbón · Santa Cruz de la Sierra</span>
          </p>

          <h1 className="font-display text-[clamp(3.1rem,7.2vw,5.75rem)] leading-[0.94] font-extrabold tracking-[0.01em] text-[#F6F1EA] text-balance">
            El sabor que{' '}
            <span className="text-[#FF5714]">enciende</span>{' '}
            tus antojos
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-[#F6F1EA]/82 sm:text-lg">
            El auténtico sabor de la brasa, preparado para conquistar tu paladar.
            Pollo marinado por 24 horas, hamburguesas smash y alitas glaseadas sobre fuego real.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#menu"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-sm bg-[#FF5714] px-7 text-sm font-semibold text-[#F6F1EA] transition-colors duration-150 hover:bg-[#E6480B] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6F1EA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E0E10]"
            >
              <span>Explorar menú</span>
              <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenOrder}
              className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-sm border border-[#F6F1EA]/35 bg-[#0E0E10]/45 px-7 text-sm font-semibold text-[#F6F1EA] backdrop-blur-xs transition-colors duration-150 hover:border-[#FF5714] hover:text-[#FF5714] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5714]"
            >
              <span>Haz tu pedido</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Editorial Bottom Strip */}
      <div className="relative z-10 border-t border-[#F6F1EA]/12 bg-[#0E0E10]/65 backdrop-blur-xs">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[#F6F1EA]/10 px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8 lg:px-10">
          <div className="py-4 sm:pr-6">
            <p className="text-xs text-[#F6F1EA]/58">Cocción lenta</p>
            <p className="mt-0.5 text-sm font-semibold text-[#F6F1EA]">
              Carbón vegetal 100% natural
            </p>
          </div>
          <div className="py-4 sm:px-6">
            <p className="text-xs text-[#F6F1EA]/58">Envíos a domicilio</p>
            <p className="mt-0.5 text-sm font-semibold text-[#F6F1EA] tabular-nums">
              Delivery gratis desde Bs 150
            </p>
          </div>
          <div className="py-4 sm:pl-6">
            <p className="text-xs text-[#F6F1EA]/58">Atención diaria</p>
            <p className="mt-0.5 text-sm font-semibold text-[#F6F1EA] tabular-nums">
              12:00 a 23:30 · WhatsApp directo
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
