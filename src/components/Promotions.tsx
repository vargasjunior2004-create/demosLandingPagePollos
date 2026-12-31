import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Pause,
  Play,
} from 'lucide-react';
import { formatBs, PROMOTIONS, type ProductItem } from '../data/menu';
import { FoodImage } from './FoodImage';
import { Reveal } from './Reveal';

interface PromotionsProps {
  onClaimPromo: (item: ProductItem) => void;
}

const AUTO_ADVANCE_MS = 6500;

export function Promotions({ onClaimPromo }: PromotionsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchStartXRef = useRef<number | null>(null);

  const total = PROMOTIONS.length;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const isRunning = !isPaused && !isHovered && !reducedMotion;

  // Each slide gets one full interval; pausing or hovering freezes the timer
  // and the progress bar restarts in sync when it resumes.
  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setTimeout(goToNext, AUTO_ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, goToNext, isRunning]);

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

  const roundControl =
    'inline-flex h-13 w-13 cursor-pointer items-center justify-center rounded-full border border-[#F7F1E7]/15 text-[#F7F1E7] transition-colors duration-150 hover:border-[#FF5A1F] hover:bg-[#FF5A1F] hover:text-[#1B1512]';

  return (
    <section
      id="promociones"
      aria-labelledby="promos-heading"
      className="bg-[#12100F] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col gap-6 border-b border-[#F7F1E7]/10 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[13px] font-bold text-[#FF5A1F]">Promociones especiales</p>
            <h2
              id="promos-heading"
              className="mt-2.5 font-display text-[clamp(2.1rem,4.2vw,3.4rem)] leading-[1.04] text-[#F7F1E7] text-balance"
            >
              Más brasa por menos
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={
                isPaused
                  ? 'Reanudar carrusel de promociones'
                  : 'Pausar carrusel de promociones'
              }
              aria-pressed={isPaused}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[#F7F1E7]/60 transition-colors hover:bg-[#F7F1E7]/10 hover:text-[#F7F1E7]"
            >
              {isPaused ? (
                <Play className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Pause className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Promoción anterior"
              aria-controls="promos-carousel"
              className={roundControl}
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goToNext}
              aria-label="Siguiente promoción"
              aria-controls="promos-carousel"
              className={roundControl}
            >
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </Reveal>

        {/* Promo stage */}
        <div
          id="promos-carousel"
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
          className="mt-10 overflow-hidden rounded-3xl border border-[#F7F1E7]/10 bg-[#1A1614] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5A1F]"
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
                <div className="relative aspect-[4/3] overflow-hidden bg-[#0E0C0B] sm:aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[480px]">
                  <FoodImage
                    src={promo.image}
                    alt={promo.imageAlt}
                    fallbackTitle={promo.title}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A1614]/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#1A1614]"
                  />

                  {/* Gold savings sticker */}
                  <span className="absolute left-5 top-5 inline-flex -rotate-3 items-center rounded-xl bg-[#FFB524] px-4 py-2 font-display text-[1.05rem] leading-none text-[#1B1512] shadow-[0_10px_24px_-8px_rgba(0,0,0,0.6)] sm:left-7 sm:top-7 sm:text-[1.2rem]">
                    {promo.savingsLabel}
                  </span>
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-5 lg:p-10">
                  <div>
                    <p className="inline-flex items-center gap-2 rounded-full bg-[#FF5A1F]/14 px-3.5 py-1.5 text-xs font-bold text-[#FF7A42]">
                      {promo.eyebrow}
                    </p>

                    <h3 className="mt-5 font-display text-[clamp(2rem,3.3vw,2.85rem)] leading-[1.05] text-[#F7F1E7] text-balance">
                      {promo.title}
                    </h3>
                    <p className="mt-4 text-[15px] leading-relaxed text-[#F7F1E7]/74">
                      {promo.description}
                    </p>
                    <p className="mt-4 flex items-start gap-2 text-[13px] leading-snug text-[#F7F1E7]/50">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{promo.schedule}</span>
                    </p>
                  </div>

                  <div className="mt-8 border-t border-[#F7F1E7]/10 pt-6">
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-[2.5rem] leading-none text-[#F7F1E7] tabular-nums">
                        {formatBs(promo.price)}
                      </span>
                      <span className="text-base font-medium text-[#F7F1E7]/40 line-through tabular-nums">
                        {formatBs(promo.originalPrice)}
                      </span>
                    </div>

                    <button
                      type="button"
                      tabIndex={index === activeIndex ? 0 : -1}
                      onClick={() => onClaimPromo(promo.productToAdd)}
                      className="btn btn-ember group/cta mt-5 h-13 w-full cursor-pointer gap-2 text-[15px] font-bold"
                    >
                      <span>Añadir al pedido</span>
                      <ArrowRight
                        className="h-[18px] w-[18px] shrink-0 transition-transform duration-200 group-hover/cta:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Selector cards double as the autoplay progress indicator */}
        <div
          className="no-scrollbar -mx-5 mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-1 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0"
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
                aria-controls="promos-carousel"
                onClick={() => setActiveIndex(index)}
                className={`relative w-[82%] shrink-0 snap-start cursor-pointer overflow-hidden rounded-2xl border p-3 text-left transition-colors duration-200 sm:w-auto ${
                  isActive
                    ? 'border-[#FF5A1F] bg-[#1A1614] text-[#F7F1E7]'
                    : 'border-[#F7F1E7]/10 bg-transparent text-[#F7F1E7]/65 hover:border-[#F7F1E7]/25 hover:bg-[#1A1614]/70 hover:text-[#F7F1E7]'
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className="h-14 w-16 shrink-0 overflow-hidden rounded-xl bg-[#211B17]">
                    <FoodImage
                      src={promo.image}
                      alt=""
                      fallbackTitle={promo.title}
                      className={promo.imageClassName}
                    />
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span
                      className={`truncate text-[11px] font-bold ${
                        isActive ? 'text-[#FF7A42]' : 'text-[#F7F1E7]/55'
                      }`}
                    >
                      {promo.eyebrow}
                    </span>
                    <span className="mt-0.5 font-display text-[1rem] leading-[1.15]">
                      {promo.title}
                    </span>
                    <span className="mt-1 text-xs font-bold tabular-nums">
                      {formatBs(promo.price)}
                    </span>
                  </span>
                </span>

                {isActive && isRunning && (
                  <span
                    key={activeIndex}
                    aria-hidden="true"
                    className="promo-progress absolute inset-x-0 bottom-0 h-[3px] bg-[#FF5A1F]"
                    style={{ animationDuration: `${AUTO_ADVANCE_MS}ms` }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
