import { Check, Plus } from 'lucide-react';
import { FEATURED_PRODUCTS, formatBs, type ProductItem } from '../data/menu';
import { FoodImage } from './FoodImage';
import { Reveal } from './Reveal';

interface FeaturedProductsProps {
  onAddToCart: (item: ProductItem) => void;
  recentlyAddedId: string | null;
}

export function FeaturedProducts({
  onAddToCart,
  recentlyAddedId,
}: FeaturedProductsProps) {
  return (
    <section
      aria-labelledby="featured-heading"
      className="bg-[#0E0E10] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col gap-5 border-b border-[#F6F1EA]/12 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#FF5714]">
              Selección de la parrilla
            </p>
            <h2
              id="featured-heading"
              className="mt-2 font-display text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[0.98] font-bold text-[#F6F1EA] text-balance"
            >
              Los favoritos que siempre se agotan
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#F6F1EA]/68">
            Nuestros clásicos más pedidos, saliendo directo de las brasas con guarniciones frescas y salsas de autor.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_PRODUCTS.map((item, idx) => {
            const isAdded = recentlyAddedId === item.id;
            return (
              <Reveal key={item.id} delayMs={(idx % 3) * 70}>
                <article className="group flex h-full flex-col">
                  {/* Image container with subtle hover scale */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#161619]">
                    <FoodImage
                      src={item.image}
                      alt={item.imageAlt || item.name}
                      fallbackTitle={item.name}
                      className={`transition-transform duration-500 ease-out group-hover:scale-[1.05] ${
                        item.imageClassName || ''
                      }`}
                    />
                  </div>

                  {/* Clean unboxed metadata (zero pill clutter) */}
                  <div className="mt-4 flex items-center gap-2 text-xs text-[#F6F1EA]/60">
                    <span className="font-medium text-[#FF5714]">
                      {item.tag || item.categoryLabel}
                    </span>
                    {item.servings && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{item.servings}</span>
                      </>
                    )}
                  </div>

                  <div className="mt-1.5 flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl font-bold tracking-wide text-[#F6F1EA]">
                      {item.name}
                    </h3>
                    <div className="flex items-baseline gap-2 shrink-0">
                      {item.originalPrice && (
                        <span className="text-xs text-[#F6F1EA]/42 line-through tabular-nums">
                          {formatBs(item.originalPrice)}
                        </span>
                      )}
                      <span className="text-base font-bold text-[#F6F1EA] tabular-nums">
                        {formatBs(item.price)}
                      </span>
                    </div>
                  </div>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#F6F1EA]/70">
                    {item.description}
                  </p>

                  <div className="mt-5 border-t border-[#F6F1EA]/12 pt-4">
                    <button
                      type="button"
                      onClick={() => onAddToCart(item)}
                      className={`inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-sm px-4 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5714] ${
                        isAdded
                          ? 'bg-[#215A38] text-[#F6F1EA]'
                          : 'bg-[#1D1D21] text-[#F6F1EA] hover:bg-[#FF5714]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Agregado al pedido</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Ordenar</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
