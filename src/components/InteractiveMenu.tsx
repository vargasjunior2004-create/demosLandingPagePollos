import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CupSoda,
  Flame,
  Plus,
  Utensils,
} from 'lucide-react';
import {
  formatBs,
  MENU_CATEGORIES,
  MENU_PRODUCTS,
  type MenuCategoryId,
  type ProductItem,
} from '../data/menu';
import { FoodImage } from './FoodImage';
import { Reveal } from './Reveal';

interface InteractiveMenuProps {
  onAddToCart: (item: ProductItem) => void;
  recentlyAddedId: string | null;
}

type FilterCategory = 'todos' | MenuCategoryId;

interface CarouselState {
  canLeft: boolean;
  canRight: boolean;
  firstIndex: number;
  visibleCount: number;
  progress: number;
}

const INITIAL_CAROUSEL_STATE: CarouselState = {
  canLeft: false,
  canRight: false,
  firstIndex: 0,
  visibleCount: 1,
  progress: 0,
};

const pad = (n: number) => String(n).padStart(2, '0');

/** Width of one card plus the gap between cards, measured from the DOM. */
function getStep(track: HTMLElement): number {
  const cards = track.querySelectorAll<HTMLElement>('[data-carousel-card]');
  if (cards.length === 0) return track.clientWidth;
  const firstRect = cards[0].getBoundingClientRect();
  if (cards.length === 1) return firstRect.width + 16;
  const secondRect = cards[1].getBoundingClientRect();
  return Math.max(1, secondRect.left - firstRect.left);
}

function getGap(track: HTMLElement): number {
  const cards = track.querySelectorAll<HTMLElement>('[data-carousel-card]');
  if (cards.length < 2) return 16;
  const firstRect = cards[0].getBoundingClientRect();
  const secondRect = cards[1].getBoundingClientRect();
  return Math.max(0, secondRect.left - firstRect.right);
}

function AddButton({
  item,
  isAdded,
  onClick,
  className = '',
}: {
  item: ProductItem;
  isAdded: boolean;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isAdded ? `${item.name} agregado al pedido` : `Agregar ${item.name} al pedido`}
      className={`inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-4 text-sm font-bold transition-colors duration-150 ${
        isAdded
          ? 'bg-[#2E7D4F] text-white'
          : 'bg-[#1B1512] text-[#F7F1E7] hover:bg-[#FF5A1F] hover:text-[#1B1512]'
      } ${className}`}
    >
      {isAdded ? (
        <>
          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Agregado</span>
        </>
      ) : (
        <>
          <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Agregar</span>
        </>
      )}
    </button>
  );
}

export function InteractiveMenu({
  onAddToCart,
  recentlyAddedId,
}: InteractiveMenuProps) {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('todos');
  const [carousel, setCarousel] = useState<CarouselState>(INITIAL_CAROUSEL_STATE);
  const trackRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const suppressClickRef = useRef(false);
  const dragRef = useRef<{
    active: boolean;
    moved: boolean;
    pointerId: number;
    startX: number;
    startLeft: number;
  }>({ active: false, moved: false, pointerId: -1, startX: 0, startLeft: 0 });

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { todos: MENU_PRODUCTS.length };
    for (const category of MENU_CATEGORIES) {
      counts[category.id] = MENU_PRODUCTS.filter((p) => p.category === category.id).length;
    }
    return counts;
  }, []);

  const currentMeta = useMemo(() => {
    if (activeCategory === 'todos') {
      return {
        label: 'Todos',
        subtitle:
          'Toda nuestra carta en un solo lugar: pollos al carbón, hamburguesas smash, alitas glaseadas, combos, bebidas y guarniciones.',
      };
    }
    return MENU_CATEGORIES.find((c) => c.id === activeCategory) || MENU_CATEGORIES[0];
  }, [activeCategory]);

  const visibleProducts = useMemo(() => {
    if (activeCategory === 'todos') return MENU_PRODUCTS;
    return MENU_PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const updateCarouselState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const total = visibleProducts.length;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const step = getStep(el);
    const gap = getGap(el);
    const visibleCount = Math.max(
      1,
      Math.min(total, Math.round((el.clientWidth + gap) / step)),
    );

    const firstIndex = Math.max(
      0,
      Math.min(total - 1, Math.round(el.scrollLeft / step)),
    );
    const progress = maxScroll <= 2 ? 1 : Math.max(0, Math.min(1, el.scrollLeft / maxScroll));

    setCarousel((prev) => {
      const next: CarouselState = {
        canLeft: el.scrollLeft > 3,
        canRight: maxScroll - el.scrollLeft > 3,
        firstIndex,
        visibleCount,
        progress,
      };
      if (
        prev.canLeft === next.canLeft &&
        prev.canRight === next.canRight &&
        prev.firstIndex === next.firstIndex &&
        prev.visibleCount === next.visibleCount &&
        Math.abs(prev.progress - next.progress) < 0.002
      ) {
        return prev;
      }
      return next;
    });
  }, [visibleProducts.length]);

  const scheduleUpdate = useCallback(() => {
    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      updateCarouselState();
    });
  }, [updateCarouselState]);

  // Reset the track whenever the category changes and observe size changes.
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    el.scrollTo({ left: 0, behavior: 'auto' });
    setCarousel({ ...INITIAL_CAROUSEL_STATE, canRight: visibleProducts.length > 1 });

    const raf = window.requestAnimationFrame(updateCarouselState);
    const resizeObserver = new ResizeObserver(() => updateCarouselState());
    resizeObserver.observe(el);

    return () => {
      window.cancelAnimationFrame(raf);
      resizeObserver.disconnect();
    };
  }, [activeCategory, updateCarouselState, visibleProducts.length]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const scrollByCards = useCallback(
    (direction: 'prev' | 'next') => {
      const el = trackRef.current;
      if (!el) return;

      const step = getStep(el);
      const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
      const current = Math.round(el.scrollLeft / step);
      const targetIndex = Math.max(
        0,
        Math.min(visibleProducts.length - 1, current + (direction === 'next' ? 1 : -1)),
      );
      const left = Math.min(targetIndex * step, maxScroll);

      el.scrollTo({ left, behavior: 'smooth' });
    },
    [visibleProducts.length],
  );

  // Desktop pointer drag-to-scroll (touch devices already swipe natively).
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !trackRef.current) return;
    dragRef.current = {
      active: true,
      moved: false,
      pointerId: e.pointerId,
      startX: e.clientX,
      startLeft: trackRef.current.scrollLeft,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const el = trackRef.current;
    if (!drag.active || !el || e.pointerId !== drag.pointerId) return;

    const dx = e.clientX - drag.startX;
    if (!drag.moved) {
      if (Math.abs(dx) < 6) return;
      drag.moved = true;
      el.setPointerCapture(drag.pointerId);
      el.style.scrollSnapType = 'none';
    }
    el.scrollLeft = drag.startLeft - dx;
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const el = trackRef.current;
    if (!drag.active || !el || e.pointerId !== drag.pointerId) return;
    drag.active = false;

    if (!drag.moved) return;

    el.style.scrollSnapType = '';
    if (el.hasPointerCapture(drag.pointerId)) {
      el.releasePointerCapture(drag.pointerId);
    }

    // Block the click that follows a drag so add buttons are not triggered by accident.
    suppressClickRef.current = true;
    window.setTimeout(() => {
      suppressClickRef.current = false;
    }, 0);

    const step = getStep(el);
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const nearest = Math.round(el.scrollLeft / step);
    el.scrollTo({ left: Math.min(nearest * step, maxScroll), behavior: 'smooth' });
  };

  const total = visibleProducts.length;
  const rangeStart = Math.min(total, carousel.firstIndex + 1);
  const rangeEnd = Math.min(total, carousel.firstIndex + carousel.visibleCount);
  const counterLabel =
    carousel.visibleCount > 1 && rangeEnd > rangeStart
      ? `${pad(rangeStart)}–${pad(rangeEnd)} / ${pad(total)}`
      : `${pad(rangeStart)} / ${pad(total)}`;

  const arrowClass = (enabled: boolean) =>
    `inline-flex h-13 w-13 shrink-0 items-center justify-center rounded-full border transition-colors duration-150 ${
      enabled
        ? 'cursor-pointer border-[#1B1512]/15 bg-white text-[#1B1512] hover:border-[#1B1512] hover:bg-[#1B1512] hover:text-[#F7F1E7]'
        : 'cursor-not-allowed border-[#1B1512]/8 bg-transparent text-[#1B1512]/25'
    }`;

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="bg-[#F7F1E7] py-20 text-[#1B1512] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[13px] font-bold text-[#C23A0A]">Menú digital</p>
            <h2
              id="menu-heading"
              className="mt-2.5 max-w-2xl font-display text-[clamp(2.1rem,4.2vw,3.4rem)] leading-[1.04] text-[#1B1512] text-balance"
            >
              Explora nuestra carta al fuego
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#62564C]">
            Elige una categoría y desliza los platos. Precios finales en bolivianos (Bs).
          </p>
        </Reveal>

        {/* Category tabs with live counts */}
        <div
          role="tablist"
          aria-label="Categorías del menú"
          className="no-scrollbar -mx-5 mt-9 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {[
            { id: 'todos' as FilterCategory, label: 'Todos' },
            ...MENU_CATEGORIES.map((c) => ({ id: c.id as FilterCategory, label: c.label })),
          ].map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls="menu-carousel-track"
                onClick={() => setActiveCategory(tab.id)}
                className={`inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors duration-150 ${
                  isActive
                    ? 'border-[#1B1512] bg-[#1B1512] text-[#F7F1E7]'
                    : 'border-[#1B1512]/12 bg-white/55 text-[#62564C] hover:border-[#1B1512]/30 hover:bg-white hover:text-[#1B1512]'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold tabular-nums ${
                    isActive
                      ? 'bg-[#FF5A1F] text-[#1B1512]'
                      : 'bg-[#1B1512]/7 text-[#62564C]'
                  }`}
                >
                  {categoryCounts[tab.id]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Category subtitle + round carousel arrows */}
        <div className="mt-7 flex flex-wrap items-end justify-between gap-5">
          <p className="min-w-0 max-w-xl text-[15px] leading-relaxed text-[#62564C]">
            <span className="font-bold text-[#1B1512]">{currentMeta.label}.</span>{' '}
            {currentMeta.subtitle}
          </p>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollByCards('prev')}
              disabled={!carousel.canLeft}
              aria-label="Ver platos anteriores"
              aria-controls="menu-carousel-track"
              className={arrowClass(carousel.canLeft)}
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCards('next')}
              disabled={!carousel.canRight}
              aria-label="Ver siguientes platos"
              aria-controls="menu-carousel-track"
              className={arrowClass(carousel.canRight)}
            >
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Swipeable / draggable carousel track */}
        <div
          id="menu-carousel-track"
          ref={trackRef}
          role="tabpanel"
          aria-label={`Carrusel de ${currentMeta.label}`}
          onScroll={scheduleUpdate}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          onClickCapture={(e) => {
            if (suppressClickRef.current) {
              e.preventDefault();
              e.stopPropagation();
            }
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') {
              e.preventDefault();
              scrollByCards('next');
            } else if (e.key === 'ArrowLeft') {
              e.preventDefault();
              scrollByCards('prev');
            }
          }}
          tabIndex={0}
          className="no-scrollbar -mx-5 mt-6 flex snap-x snap-mandatory select-none gap-5 overflow-x-auto px-5 pb-2 scroll-pl-5 sm:mx-0 sm:gap-5 sm:px-0 sm:scroll-pl-0 lg:gap-6"
        >
          {visibleProducts.map((item) => {
            const isAdded = recentlyAddedId === item.id;
            const useTypographicCard = Boolean(item.isTextCard || !item.image);
            const cardWidth =
              'w-[86%] shrink-0 snap-start sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-16px)]';

            if (useTypographicCard) {
              const Icon = item.category === 'bebidas' ? CupSoda : Utensils;
              return (
                <article
                  key={item.id}
                  data-carousel-card
                  className={`group relative flex flex-col overflow-hidden rounded-3xl border border-[#1B1512]/8 bg-[#EFE6D7] p-6 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-[#1B1512]/16 hover:shadow-[0_20px_40px_-24px_rgba(27,21,18,0.35)] ${cardWidth}`}
                >
                  <Icon
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-6 -bottom-7 h-44 w-44 -rotate-12 text-[#1B1512]/[0.06] transition-colors duration-300 group-hover:text-[#C23A0A]/[0.12]"
                  />

                  <div className="relative flex items-start justify-between gap-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5A1F]/12 px-3 py-1.5 text-xs font-bold text-[#A53007]">
                      <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                      {item.accentNote || item.categoryLabel}
                    </span>
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#1B1512] text-[#F7F1E7]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="relative mt-6 flex flex-1 flex-col">
                    <span className="text-xs font-semibold text-[#62564C]">
                      {item.categoryLabel}
                    </span>
                    <h3 className="mt-1.5 font-display text-[1.5rem] leading-[1.12] text-[#1B1512]">
                      {item.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#62564C]">
                      {item.description}
                    </p>
                    {item.servings && (
                      <p className="mt-3 text-xs font-medium text-[#62564C]/85">
                        Presentación: {item.servings}
                      </p>
                    )}
                  </div>

                  <div className="relative mt-5 flex items-center justify-between gap-3 border-t border-[#1B1512]/10 pt-4">
                    <span className="font-display text-[1.55rem] leading-none text-[#1B1512] tabular-nums">
                      {formatBs(item.price)}
                    </span>
                    <AddButton item={item} isAdded={isAdded} onClick={() => onAddToCart(item)} />
                  </div>
                </article>
              );
            }

            return (
              <article
                key={item.id}
                data-carousel-card
                className={`group flex flex-col overflow-hidden rounded-3xl border border-[#1B1512]/8 bg-white transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-[#1B1512]/16 hover:shadow-[0_20px_40px_-24px_rgba(27,21,18,0.35)] ${cardWidth}`}
              >
                <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-[#161311]">
                  <FoodImage
                    src={item.image}
                    alt={item.imageAlt || item.name}
                    fallbackTitle={item.name}
                    className={`transition-transform duration-700 ease-out group-hover:scale-[1.05] ${
                      item.imageClassName || ''
                    }`}
                  />
                  {item.tag && (
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#F7F1E7]/95 px-3 py-1.5 text-xs font-bold text-[#1B1512] shadow-sm">
                      <Flame className="h-3.5 w-3.5 text-[#C23A0A]" aria-hidden="true" />
                      {item.tag}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="font-semibold text-[#62564C]">{item.categoryLabel}</span>
                    {item.servings && (
                      <span className="rounded-full bg-[#EFE6D7] px-2.5 py-1 font-medium text-[#62564C]">
                        {item.servings}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-display text-[1.45rem] leading-[1.12] text-[#1B1512]">
                    {item.name}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#62564C]">
                    {item.description}
                  </p>

                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#1B1512]/8 pt-4">
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-[1.55rem] leading-none text-[#1B1512] tabular-nums">
                        {formatBs(item.price)}
                      </span>
                      {item.originalPrice && (
                        <span className="text-xs font-medium text-[#62564C]/70 line-through tabular-nums">
                          {formatBs(item.originalPrice)}
                        </span>
                      )}
                    </div>
                    <AddButton item={item} isAdded={isAdded} onClick={() => onAddToCart(item)} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Progress rail + visible range counter (replaces the noisy dot cloud) */}
        {total > 1 && (
          <div className="mt-5 flex items-center gap-4">
            <div
              role="progressbar"
              aria-label="Avance del carrusel"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(carousel.progress * 100)}
              className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#1B1512]/10"
            >
              <div
                className="h-full origin-left rounded-full bg-[#FF5A1F] transition-transform duration-150 ease-out"
                style={{ transform: `scaleX(${Math.max(0.02, carousel.progress)})` }}
              />
            </div>
            <span className="shrink-0 text-sm font-bold text-[#62564C] tabular-nums">
              {counterLabel}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
