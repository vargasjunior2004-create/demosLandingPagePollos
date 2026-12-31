import { Check, Flame, Plus } from 'lucide-react';
import { FEATURED_PRODUCTS, formatBs, type ProductItem } from '../data/menu';
import { FoodImage } from './FoodImage';
import { Reveal } from './Reveal';

interface FeaturedProductsProps {
  onAddToCart: (item: ProductItem) => void;
  recentlyAddedId: string | null;
}

function PriceTag({ item }: { item: ProductItem }) {
  return (
    <div className="flex items-baseline gap-2">
      <span className="font-display text-[1.55rem] leading-none text-[#F7F1E7] tabular-nums">
        {formatBs(item.price)}
      </span>
      {item.originalPrice && (
        <span className="text-xs font-medium text-[#F7F1E7]/40 line-through tabular-nums">
          {formatBs(item.originalPrice)}
        </span>
      )}
    </div>
  );
}

export function FeaturedProducts({
  onAddToCart,
  recentlyAddedId,
}: FeaturedProductsProps) {
  const [signature, ...rest] = FEATURED_PRODUCTS;
  if (!signature) return null;
  const signatureAdded = recentlyAddedId === signature.id;

  return (
    <section
      aria-labelledby="featured-heading"
      className="bg-[#0E0C0B] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col gap-5 border-b border-[#F7F1E7]/10 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[13px] font-bold text-[#FF5A1F]">
              Selección de la parrilla
            </p>
            <h2
              id="featured-heading"
              className="mt-2.5 max-w-2xl font-display text-[clamp(2.1rem,4.2vw,3.4rem)] leading-[1.04] text-[#F7F1E7] text-balance"
            >
              Los favoritos que siempre se agotan
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-[#F7F1E7]/62">
            Nuestros clásicos más pedidos, saliendo directo de las brasas con guarniciones frescas y salsas de autor.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* Signature large card */}
          <Reveal className="flex sm:col-span-2 lg:row-span-2">
            <article className="group relative flex h-full min-h-[460px] w-full flex-col justify-end overflow-hidden rounded-3xl border border-[#F7F1E7]/10 bg-[#161311]">
              <div className="absolute inset-0">
                <FoodImage
                  src={signature.image}
                  alt={signature.imageAlt || signature.name}
                  fallbackTitle={signature.name}
                  className={`transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                    signature.imageClassName || ''
                  }`}
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(14,12,11,0.97)_0%,rgba(14,12,11,0.78)_30%,rgba(14,12,11,0.2)_64%,rgba(14,12,11,0)_100%)]"
              />

              <div className="relative p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5A1F] px-3 py-1.5 text-xs font-bold text-[#1B1512]">
                    <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                    {signature.tag || 'Más pedido'}
                  </span>
                  {signature.servings && (
                    <span className="inline-flex items-center rounded-full border border-[#F7F1E7]/18 bg-[#0E0C0B]/45 px-3 py-1.5 text-xs font-medium text-[#F7F1E7]/85 backdrop-blur-md">
                      Para {signature.servings}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 max-w-lg font-display text-[clamp(2rem,3.4vw,3rem)] leading-[1.04] text-[#F7F1E7] text-balance">
                  {signature.name}
                </h3>
                <p className="mt-3 hidden max-w-md text-[14.5px] leading-relaxed text-[#F7F1E7]/78 sm:block">
                  {signature.description}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <PriceTag item={signature} />
                  <button
                    type="button"
                    onClick={() => onAddToCart(signature)}
                    aria-label={
                      signatureAdded
                        ? `${signature.name} agregado al pedido`
                        : `Agregar ${signature.name} al pedido`
                    }
                    className={`btn h-12 cursor-pointer gap-2 px-5 text-[15px] font-bold ${
                      signatureAdded
                        ? 'bg-[#2E7D4F] text-white'
                        : 'bg-[#FF5A1F] text-[#1B1512] hover:bg-[#FF7A42]'
                    }`}
                  >
                    {signatureAdded ? (
                      <>
                        <Check className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                        <span>Agregado al pedido</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                        <span>Agregar al pedido</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Compact cards */}
          {rest.map((item, idx) => {
            const isAdded = recentlyAddedId === item.id;
            const isLast = idx === rest.length - 1;
            return (
              <Reveal
                key={item.id}
                delayMs={(idx % 3) * 60}
                className={`flex ${isLast ? 'sm:col-span-2 lg:col-span-1' : ''}`}
              >
                <article className="group flex h-full w-full flex-col rounded-3xl border border-[#F7F1E7]/10 bg-[#161311] p-3 transition-colors duration-200 hover:border-[#F7F1E7]/22">
                  <div className="relative h-36 shrink-0 overflow-hidden rounded-2xl bg-[#0E0C0B] sm:h-40 lg:h-36">
                    <FoodImage
                      src={item.image}
                      alt={item.imageAlt || item.name}
                      fallbackTitle={item.name}
                      className={`transition-transform duration-700 ease-out group-hover:scale-[1.05] ${
                        item.imageClassName || ''
                      }`}
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-[#0E0C0B]/70 px-2.5 py-1 text-[11px] font-bold text-[#F7F1E7] backdrop-blur-md">
                      {item.categoryLabel}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col px-2 pt-3.5 pb-2">
                    <div className="flex items-center justify-between gap-3 text-xs">
                      <span className="inline-flex items-center gap-1.5 font-bold text-[#FF5A1F]">
                        {item.tag && (
                          <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        {item.tag || 'Recomendado'}
                      </span>
                      {item.servings && (
                        <span className="truncate font-medium text-[#F7F1E7]/45">
                          {item.servings}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-1.5 font-display text-[1.3rem] leading-[1.15] text-[#F7F1E7]">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-relaxed text-[#F7F1E7]/58">
                      {item.description}
                    </p>

                    <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#F7F1E7]/10 pt-3.5">
                      <PriceTag item={item} />
                      <button
                        type="button"
                        onClick={() => onAddToCart(item)}
                        aria-label={
                          isAdded
                            ? `${item.name} agregado al pedido`
                            : `Agregar ${item.name} al pedido`
                        }
                        title={isAdded ? 'Agregado' : 'Agregar al pedido'}
                        className={`inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border transition-colors duration-150 ${
                          isAdded
                            ? 'border-[#2E7D4F] bg-[#2E7D4F] text-white'
                            : 'border-[#F7F1E7]/12 bg-[#F7F1E7]/6 text-[#F7F1E7] hover:border-[#FF5A1F] hover:bg-[#FF5A1F] hover:text-[#1B1512]'
                        }`}
                      >
                        {isAdded ? (
                          <Check className="h-[18px] w-[18px]" aria-hidden="true" />
                        ) : (
                          <Plus className="h-[18px] w-[18px]" aria-hidden="true" />
                        )}
                      </button>
                    </div>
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
