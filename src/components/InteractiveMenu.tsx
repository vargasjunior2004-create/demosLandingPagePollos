import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  CupSoda,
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

export function InteractiveMenu({
  onAddToCart,
  recentlyAddedId,
}: InteractiveMenuProps) {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('todos');
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const currentMeta = useMemo(() => {
    if (activeCategory === 'todos') {
      return {
        label: 'Todos',
        subtitle:
          'Desliza toda nuestra carta: pollos al carbón, hamburguesas smash, alitas glaseadas, combos, bebidas y guarniciones.',
      };
    }
    return MENU_CATEGORIES.find((c) => c.id === activeCategory) || MENU_CATEGORIES[0];
  }, [activeCategory]);

  const visibleProducts = useMemo(() => {
    if (activeCategory === 'todos') return MENU_PRODUCTS;
    return MENU_PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(maxScroll - el.scrollLeft > 4);

    const firstCard = el.querySelector<HTMLElement>('[data-carousel-card]');
    if (firstCard && firstCard.offsetWidth > 0) {
      const gap = 24;
      const step = firstCard.offsetWidth + gap;
      const approxIndex = Math.round(el.scrollLeft / step);
      setActiveSlideIndex(Math.min(Math.max(approxIndex, 0), visibleProducts.length - 1));
    }
  }, [visibleProducts.length]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    el.scrollTo({ left: 0, behavior: 'auto' });
    setActiveSlideIndex(0);

    const raf = requestAnimationFrame(updateScrollState);
    const resizeObserver = new ResizeObserver(updateScrollState);
    resizeObserver.observe(el);

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
    };
  }, [activeCategory, updateScrollState]);

  const scrollTrackBy = useCallback((direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;

    const firstCard = el.querySelector<HTMLElement>('[data-carousel-card]');
    const cardWidth = firstCard ? firstCard.offsetWidth + 24 : el.clientWidth * 0.85;
    const distance = direction === 'next' ? cardWidth : -cardWidth;

    el.scrollBy({
      left: distance,
      behavior: 'smooth',
    });
  }, []);

  const scrollToCard = useCallback((index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const cards = el.querySelectorAll<HTMLElement>('[data-carousel-card]');
    const target = cards[index];
    if (!target) return;
    el.scrollTo({
      left: target.offsetLeft - el.offsetLeft,
      behavior: 'smooth',
    });
  }, []);

  const progressRatio =
    visibleProducts.length > 1
      ? Math.min(1, (activeSlideIndex + 1) / visibleProducts.length)
      : 1;

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="bg-[#F6F1EA] py-20 text-[#171513] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#C8420C]">
              Menú digital
            </p>
            <h2
              id="menu-heading"
              className="mt-2 font-display text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[0.98] font-bold text-[#171513] text-balance"
            >
              Explora nuestra carta al fuego
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5B544C]">
            Desliza o usa las flechas para recorrer cada plato. Precios finales en bolivianos (Bs).
          </p>
        </Reveal>

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Categorías del menú"
          className="no-scrollbar mt-10 flex gap-2 overflow-x-auto border-b border-[#171513]/14 pb-3"
        >
          <button
            role="tab"
            type="button"
            aria-selected={activeCategory === 'todos'}
            onClick={() => setActiveCategory('todos')}
            className={`h-10 cursor-pointer rounded-sm px-5 text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5714] ${
              activeCategory === 'todos'
                ? 'bg-[#171513] text-[#F6F1EA]'
                : 'bg-transparent text-[#5B544C] hover:bg-[#ECE5DB] hover:text-[#171513]'
            }`}
          >
            Todos
          </button>

          {MENU_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category.id)}
                className={`h-10 cursor-pointer rounded-sm px-5 text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5714] ${
                  isActive
                    ? 'bg-[#171513] text-[#F6F1EA]'
                    : 'bg-transparent text-[#5B544C] hover:bg-[#ECE5DB] hover:text-[#171513]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Subtitle & Carousel Controls */}
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-sm font-medium text-[#5B544C]">
              {currentMeta.subtitle}
            </p>
            <p className="mt-1 text-xs font-medium text-[#5B544C]/85 tabular-nums">
              {visibleProducts.length}{' '}
              {visibleProducts.length === 1 ? 'opción disponible' : 'opciones disponibles'}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollTrackBy('prev')}
              disabled={!canScrollLeft}
              aria-label="Ver platos anteriores"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-[#171513]/20 bg-white/80 text-[#171513] transition-colors hover:border-[#FF5714] hover:bg-[#FF5714] hover:text-[#F6F1EA] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[#171513]/20 disabled:hover:bg-white/80 disabled:hover:text-[#171513] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5714]"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrackBy('next')}
              disabled={!canScrollRight}
              aria-label="Ver siguientes platos"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-[#171513]/20 bg-white/80 text-[#171513] transition-colors hover:border-[#FF5714] hover:bg-[#FF5714] hover:text-[#F6F1EA] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[#171513]/20 disabled:hover:bg-white/80 disabled:hover:text-[#171513] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5714]"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scroll-Snap Carousel Track */}
        <div
          ref={trackRef}
          role="tabpanel"
          aria-label={`Carrusel de ${currentMeta.label}`}
          onScroll={updateScrollState}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') {
              e.preventDefault();
              scrollTrackBy('next');
            } else if (e.key === 'ArrowLeft') {
              e.preventDefault();
              scrollTrackBy('prev');
            }
          }}
          tabIndex={0}
          className="no-scrollbar mt-7 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 scroll-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5714] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F6F1EA]"
        >
          {visibleProducts.map((item) => {
            const isAdded = recentlyAddedId === item.id;
            const useTypographicCard = Boolean(item.isTextCard || !item.image);

            if (useTypographicCard) {
              const Icon = item.category === 'bebidas' ? CupSoda : Utensils;
              return (
                <article
                  key={item.id}
                  data-carousel-card
                  className="group flex w-[85%] shrink-0 snap-start flex-col justify-between rounded-sm border border-[#171513]/12 bg-[#ECE5DB]/70 p-6 transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#ECE5DB] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 border-b border-[#171513]/10 pb-4">
                      <span className="text-xs font-medium text-[#C8420C]">
                        {item.accentNote || item.categoryLabel}
                      </span>
                      <Icon
                        className="h-5 w-5 text-[#171513]/45 transition-colors group-hover:text-[#FF5714]"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="mt-5 flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-2xl font-bold text-[#171513]">
                        {item.name}
                      </h3>
                      <span className="text-lg font-bold text-[#171513] tabular-nums shrink-0">
                        {formatBs(item.price)}
                      </span>
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#5B544C]">
                      {item.description}
                    </p>
                    {item.servings && (
                      <p className="mt-3 text-xs font-medium text-[#5B544C]/85">
                        Presentación: {item.servings}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onAddToCart(item)}
                    className={`mt-6 inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-sm px-4 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5714] ${
                      isAdded
                        ? 'bg-[#215A38] text-[#F6F1EA]'
                        : 'bg-[#171513] text-[#F6F1EA] hover:bg-[#FF5714]'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Agregado</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Agregar al pedido</span>
                      </>
                    )}
                  </button>
                </article>
              );
            }

            return (
              <article
                key={item.id}
                data-carousel-card
                className="group flex w-[85%] shrink-0 snap-start flex-col overflow-hidden rounded-sm border border-[#171513]/10 bg-white/85 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#171513]/8 sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#171513]">
                  <FoodImage
                    src={item.image}
                    alt={item.imageAlt || item.name}
                    fallbackTitle={item.name}
                    className={`transition-transform duration-500 ease-out group-hover:scale-[1.05] ${
                      item.imageClassName || ''
                    }`}
                  />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2 text-xs text-[#5B544C]">
                    <span className="font-semibold text-[#C8420C]">
                      {item.tag || item.categoryLabel}
                    </span>
                    {item.servings && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{item.servings}</span>
                      </>
                    )}
                  </div>

                  <div className="mt-1.5 flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-2xl font-bold leading-tight text-[#171513]">
                      {item.name}
                    </h3>
                    <div className="flex items-baseline gap-1.5 shrink-0">
                      {item.originalPrice && (
                        <span className="text-xs text-[#5B544C]/65 line-through tabular-nums">
                          {formatBs(item.originalPrice)}
                        </span>
                      )}
                      <span className="text-base font-bold text-[#171513] tabular-nums">
                        {formatBs(item.price)}
                      </span>
                    </div>
                  </div>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5B544C]">
                    {item.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => onAddToCart(item)}
                    className={`mt-5 inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-sm px-4 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5714] ${
                      isAdded
                        ? 'bg-[#215A38] text-[#F6F1EA]'
                        : 'bg-[#171513] text-[#F6F1EA] hover:bg-[#FF5714]'
                    }`}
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
                </div>
              </article>
            );
          })}
        </div>

        {/* Carousel Progress & Quick Indicators */}
        {visibleProducts.length > 1 && (
          <div className="mt-4 flex items-center justify-between gap-4">
            <div className="h-[2px] flex-1 overflow-hidden bg-[#171513]/12">
              <div
                className="h-full origin-left bg-[#FF5714] transition-transform duration-300 ease-out"
                style={{ transform: `scaleX(${progressRatio})` }}
              />
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {visibleProducts.map((item, idx) => {
                const isCurrent = idx === activeSlideIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Ir a ${item.name}`}
                    onClick={() => scrollToCard(idx)}
                    className={`h-2 cursor-pointer rounded-full transition-all duration-200 ${
                      isCurrent
                        ? 'w-5 bg-[#FF5714]'
                        : 'w-2 bg-[#171513]/22 hover:bg-[#171513]/45'
                    } ${visibleProducts.length > 10 ? 'hidden sm:block' : ''}`}
                  />
                );
              })}
              <span className="ml-2 text-xs font-semibold text-[#5B544C] tabular-nums">
                {String(activeSlideIndex + 1).padStart(2, '0')} /{' '}
                {String(visibleProducts.length).padStart(2, '0')}
              </span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
