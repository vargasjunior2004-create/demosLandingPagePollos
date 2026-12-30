import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { formatBs, PROMOTIONS, type ProductItem } from '../data/menu';
import { FoodImage } from './FoodImage';
import { Reveal } from './Reveal';

interface PromotionsProps {
  onClaimPromo: (item: ProductItem) => void;
}

const AUTO_ADVANCE_MS = 6000;

export function Promotions({ onClaimPromo }: PromotionsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const touchStartXRef = useRef<number | null>(null);

  const total = PROMOTIONS.length;

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (isPaused || isHovered) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(goToNext, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [goToNext, isHovered, isPaused]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(delta) < 45) return;
    if (delta < 0) goToNext();
    else goToPrev();
  };

  return (
    <section
      id="promociones"
      aria-labelledby="promos-heading"
      className="bg-[#141416] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col gap-5 border-b border-[#F6F1EA]/12 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#FF5714]">
              Promociones especiales
            </p>
            <h2
              id="promos-heading"
              className="mt-2 font-display text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[0.98] font-bold text-[#F6F1EA] text-balance"
            >
              Más brasa por menos
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={
                isPaused ? 'Reanudar carrusel de promociones' : 'Pausar carrusel de promociones'
              }
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-[#F6F1EA]/18 text-[#F6F1EA]/80 transition-colors hover:border-[#FF5714] hover:text-[#FF5714] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5714]"
            >
              {isPaused ? (
                <Play className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Pause className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Promoción anterior"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-[#F6F1EA]/18 text-[#F6F1EA] transition-colors hover:border-[#FF5714] hover:bg-[#FF5714] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5714]"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goToNext}
              aria-label="Siguiente promoción"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-[#F6F1EA]/18 text-[#F6F1EA] transition-colors hover:border-[#FF5714] hover:bg-[#FF5714] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5714]"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </Reveal>

        {/* Main Editorial Promotion Carousel */}
        <div
          role="region"
          aria-roledescription="carrusel"
          aria-label="Promociones destacadas"
          tabIndex={0}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setIsHovered(true)}
          onBlur={() => setIsHovered(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') {
              e.preventDefault();
              goToNext();
            } else if (e.key === 'ArrowLeft') {
              e.preventDefault();
              goToPrev();
            }
          }}
          className="mt-10 overflow-hidden rounded-sm bg-[#1B1B1F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5714]"
        >
          <div
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
            style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
          >
            {PROMOTIONS.map((promo, index) => (
              <article
                key={promo.id}
                aria-hidden={index !== activeIndex}
                className="group grid w-full shrink-0 grid-cols-1 items-stretch lg:grid-cols-12"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#0E0E10] lg:col-span-7 lg:aspect-auto lg:min-h-[450px]">
                  <FoodImage
                    src={promo.image}
                    alt={promo.imageAlt}
                    fallbackTitle={promo.title}
                    className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B1B1F]/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#1B1B1F]/55" />
                </div>

                <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-xs font-semibold tracking-[0.12em] text-[#FF5714]">
                        {promo.eyebrow} · {promo.savingsLabel}
                      </p>
                      <span className="text-xs font-semibold text-[#F6F1EA]/45 tabular-nums">
                        {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-[clamp(2.2rem,3.8vw,3.25rem)] leading-[0.96] font-extrabold text-[#F6F1EA] text-balance">
                      {promo.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-[#F6F1EA]/78 sm:text-base">
                      {promo.description}
                    </p>
                    <p className="mt-4 text-xs text-[#F6F1EA]/55">
                      {promo.schedule}
                    </p>
                  </div>

                  <div className="mt-8 border-t border-[#F6F1EA]/12 pt-6">
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-4xl font-extrabold text-[#F6F1EA] tabular-nums">
                        {formatBs(promo.price)}
                      </span>
                      <span className="text-sm text-[#F6F1EA]/45 line-through tabular-nums">
                        {formatBs(promo.originalPrice)}
                      </span>
                    </div>

                    <button
                      type="button"
                      tabIndex={index === activeIndex ? 0 : -1}
                      onClick={() => onClaimPromo(promo.productToAdd)}
                      className="mt-5 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#FF5714] px-6 text-sm font-semibold text-[#F6F1EA] transition-colors duration-150 hover:bg-[#E6480B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6F1EA]"
                    >
                      <span>Añadir promoción al pedido</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Selector Tabs Below Carousel */}
        <div
          className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3"
          role="tablist"
          aria-label="Seleccionar promoción"
        >
          {PROMOTIONS.map((promo, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={promo.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveIndex(index)}
                className={`cursor-pointer border-t-2 pt-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5714] ${
                  isActive
                    ? 'border-[#FF5714] text-[#F6F1EA]'
                    : 'border-[#F6F1EA]/15 text-[#F6F1EA]/55 hover:border-[#F6F1EA]/40 hover:text-[#F6F1EA]/85'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-xl font-bold tracking-wide">
                    {String(index + 1).padStart(2, '0')}. {promo.title}
                  </span>
                  <span className="text-xs font-semibold tabular-nums shrink-0">
                    {formatBs(promo.price)}
                  </span>
                </div>
                <p className="mt-0.5 text-xs opacity-80">{promo.eyebrow}</p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
