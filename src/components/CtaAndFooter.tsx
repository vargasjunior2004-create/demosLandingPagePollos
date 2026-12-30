import { Clock, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, RESTAURANT_INFO } from '../data/menu';
import { Reveal } from './Reveal';

interface CtaAndFooterProps {
  onOpenCart: () => void;
  cartCount: number;
}

export function CtaAndFooter({ onOpenCart, cartCount }: CtaAndFooterProps) {
  const directWhatsappUrl = buildWhatsAppUrl(
    'Hola BRASA HOUSE, quiero hacer un pedido ahora mismo.',
  );

  return (
    <>
      {/* High-Impact CTA Section */}
      <section
        aria-labelledby="cta-heading"
        className="relative overflow-hidden bg-[#FF5714] py-20 text-[#F6F1EA] sm:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(255,255,255,0.16),transparent_48%)]"
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2
                id="cta-heading"
                className="font-display text-[clamp(2.85rem,6vw,4.75rem)] leading-[0.94] font-extrabold text-[#F6F1EA] text-balance"
              >
                ¿Ya tienes hambre?
              </h2>
              <p className="mt-3 text-lg font-medium text-[#F6F1EA]/92 sm:text-xl">
                Tu próximo antojo está a un clic de distancia.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-13 items-center justify-center gap-2.5 rounded-sm bg-[#0E0E10] px-8 text-sm font-bold tracking-wide text-[#F6F1EA] transition-colors duration-150 hover:bg-[#1D1D21] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6F1EA]"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Ordenar por WhatsApp</span>
              </a>

              {cartCount > 0 && (
                <button
                  type="button"
                  onClick={onOpenCart}
                  className="inline-flex h-13 cursor-pointer items-center justify-center rounded-sm border border-[#F6F1EA]/70 px-6 text-sm font-semibold text-[#F6F1EA] transition-colors hover:bg-[#F6F1EA] hover:text-[#171513] whitespace-nowrap shrink-0"
                >
                  Ver carrito ({cartCount})
                </button>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Footer */}
      <footer
        id="contacto"
        className="border-t border-[#F6F1EA]/12 bg-[#0E0E10] pt-16 pb-10 text-[#F6F1EA]"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 pb-14 sm:grid-cols-2 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <a
                href="#inicio"
                className="font-display text-3xl font-extrabold tracking-[0.06em] text-[#F6F1EA]"
              >
                BRASA HOUSE
              </a>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#F6F1EA]/68">
                Pollo a la brasa, hamburguesas smash, alitas glaseadas y combos pensados para encender cada reunión.
              </p>
              <div className="mt-5 flex items-center gap-4 text-sm text-[#F6F1EA]/75">
                <a
                  href={`https://instagram.com`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#FF5714]"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                  <span>{RESTAURANT_INFO.instagram}</span>
                </a>
              </div>
            </div>

            {/* Address */}
            <div className="lg:col-span-3">
              <h3 className="flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-[#FF5714]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Dirección</span>
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#F6F1EA]/80">
                {RESTAURANT_INFO.address}
              </p>
              <p className="mt-1 text-sm text-[#F6F1EA]/60">
                {RESTAURANT_INFO.city}
              </p>
            </div>

            {/* Hours */}
            <div className="lg:col-span-3">
              <h3 className="flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-[#FF5714]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Horarios</span>
              </h3>
              <ul className="mt-3 space-y-1.5 text-sm text-[#F6F1EA]/80 tabular-nums">
                <li>{RESTAURANT_INFO.hoursMonday}</li>
                <li>{RESTAURANT_INFO.hoursWeekday}</li>
                <li>{RESTAURANT_INFO.hoursWeekend}</li>
              </ul>
            </div>

            {/* WhatsApp */}
            <div className="lg:col-span-2">
              <h3 className="flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-[#FF5714]">
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </h3>
              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 block text-sm font-semibold text-[#F6F1EA] transition-colors hover:text-[#FF5714] tabular-nums"
              >
                {RESTAURANT_INFO.whatsappDisplay}
              </a>
              <p className="mt-2 text-xs text-[#F6F1EA]/55">
                {RESTAURANT_INFO.email}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 border-t border-[#F6F1EA]/12 pt-6 text-xs text-[#F6F1EA]/50 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} BRASA HOUSE. Todos los derechos reservados.</p>
            <nav aria-label="Enlaces legales y rápidos" className="flex flex-wrap gap-5">
              <a href="#inicio" className="transition-colors hover:text-[#F6F1EA]">
                Inicio
              </a>
              <a href="#menu" className="transition-colors hover:text-[#F6F1EA]">
                Menú
              </a>
              <a href="#promociones" className="transition-colors hover:text-[#F6F1EA]">
                Promociones
              </a>
              <a href="#nosotros" className="transition-colors hover:text-[#F6F1EA]">
                Nosotros
              </a>
            </nav>
          </div>
        </div>
      </footer>

      {/* Subtle Floating WhatsApp Action */}
      <a
        href={directWhatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Ordenar por WhatsApp"
        className="fixed right-5 bottom-5 z-30 inline-flex h-12 items-center gap-2 rounded-full bg-[#25D366] px-4 text-sm font-bold text-[#0E0E10] shadow-lg shadow-black/40 transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6F1EA] sm:px-5"
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
      </a>
    </>
  );
}
