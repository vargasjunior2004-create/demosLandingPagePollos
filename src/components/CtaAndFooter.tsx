import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Clock,
  Flame,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  ShoppingBag,
} from 'lucide-react';
import { buildWhatsAppUrl, RESTAURANT_INFO } from '../data/menu';
import { Reveal } from './Reveal';

interface CtaAndFooterProps {
  onOpenCart: () => void;
  cartCount: number;
}

const MARQUEE_ITEMS = [
  'Pollo a la brasa',
  'Alitas BBQ',
  'Hamburguesas smash',
  'Combos para compartir',
  'Papas rústicas',
  'Pide por WhatsApp',
];

const FOOTER_LINKS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#menu', label: 'Menú' },
  { href: '#promociones', label: 'Promociones' },
  { href: '#nosotros', label: 'Nosotros' },
];

function Marquee() {
  return (
    <div
      aria-hidden="true"
      className="marquee overflow-hidden border-t border-[#F7F1E7]/10 bg-[#0E0C0B] py-5"
    >
      <div className="marquee-track flex w-max items-center">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {MARQUEE_ITEMS.map((text) => (
              <span key={`${copy}-${text}`} className="flex items-center">
                <span className="whitespace-nowrap px-6 font-display text-[1.45rem] leading-none text-[#F7F1E7] sm:px-8 sm:text-[1.85rem]">
                  {text}
                </span>
                <Flame className="h-4 w-4 shrink-0 text-[#FF5A1F]" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function CtaAndFooter({ onOpenCart, cartCount }: CtaAndFooterProps) {
  const [showFloat, setShowFloat] = useState(false);

  const directWhatsappUrl = buildWhatsAppUrl(
    'Hola BRASA HOUSE, quiero hacer un pedido ahora mismo.',
  );

  useEffect(() => {
    const onScroll = () => {
      setShowFloat(window.scrollY > window.innerHeight * 0.72);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* High-impact CTA */}
      <section
        aria-labelledby="cta-heading"
        className="relative overflow-hidden bg-[#FF5A1F] py-20 text-[#1B1512] sm:py-24"
      >
        <Flame
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-10 h-[26rem] w-[26rem] rotate-12 text-[#1B1512]/[0.07]"
        />
        <Flame
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 right-28 hidden h-72 w-72 -rotate-12 text-[#F7F1E7]/10 lg:block"
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-bold text-[#1B1512]">
                Pide en línea o por WhatsApp
              </p>
              <h2
                id="cta-heading"
                className="mt-3 font-display text-[clamp(2.9rem,6.8vw,5.5rem)] leading-[0.96] text-[#1B1512] text-balance"
              >
                ¿Ya tienes hambre?
              </h2>
              <p className="mt-4 max-w-xl text-lg font-medium text-[#1B1512]/85">
                Tu próximo antojo sale de la brasa directo a tu mesa.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col xl:flex-row">
              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ink h-14 gap-2.5 px-7 text-base font-bold"
              >
                <MessageCircle className="h-5 w-5 shrink-0 text-[#FF7A42]" aria-hidden="true" />
                <span>Pedir por WhatsApp</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 opacity-70" aria-hidden="true" />
              </a>

              {cartCount > 0 && (
                <button
                  type="button"
                  onClick={onOpenCart}
                  className="btn h-14 cursor-pointer gap-2 rounded-2xl border-2 border-[#1B1512]/30 bg-transparent px-6 text-base font-bold text-[#1B1512] hover:border-[#1B1512] hover:bg-[#1B1512] hover:text-[#F7F1E7]"
                >
                  <ShoppingBag className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>Ver mi pedido ({cartCount})</span>
                </button>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <Marquee />

      {/* Footer */}
      <footer id="contacto" className="bg-[#0E0C0B] pt-16 text-[#F7F1E7]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 pb-14 sm:grid-cols-2 lg:grid-cols-12">
            {/* Brand */}
            <div className="lg:col-span-4">
              <a
                href="#inicio"
                className="inline-flex items-center gap-2.5"
                aria-label="BRASA HOUSE — Inicio"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FF5A1F] text-[#1B1512]">
                  <Flame className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="font-display text-[1.35rem] leading-none tracking-[0.02em] text-[#F7F1E7]">
                  BRASA HOUSE
                </span>
              </a>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#F7F1E7]/62">
                Pollo a la brasa, hamburguesas smash, alitas glaseadas y combos pensados para encender cada reunión.
              </p>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex h-10 items-center gap-2 rounded-full border border-[#F7F1E7]/15 px-4 text-sm font-medium text-[#F7F1E7]/80 transition-colors hover:border-[#FF5A1F] hover:text-[#FF7A42]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                <span>{RESTAURANT_INFO.instagram}</span>
              </a>
            </div>

            {/* Address */}
            <div className="lg:col-span-3">
              <h3 className="flex items-center gap-2 font-sans text-[13px] font-bold text-[#FF5A1F]">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Dirección</span>
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#F7F1E7]/78">
                {RESTAURANT_INFO.address}
              </p>
              <p className="mt-1 text-sm text-[#F7F1E7]/50">{RESTAURANT_INFO.city}</p>
            </div>

            {/* Hours */}
            <div className="lg:col-span-3">
              <h3 className="flex items-center gap-2 font-sans text-[13px] font-bold text-[#FF5A1F]">
                <Clock className="h-4 w-4" aria-hidden="true" />
                <span>Horarios</span>
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-[#F7F1E7]/78 tabular-nums">
                <li>{RESTAURANT_INFO.hoursMonday}</li>
                <li>{RESTAURANT_INFO.hoursWeekday}</li>
                <li>{RESTAURANT_INFO.hoursWeekend}</li>
              </ul>
            </div>

            {/* WhatsApp */}
            <div className="lg:col-span-2">
              <h3 className="flex items-center gap-2 font-sans text-[13px] font-bold text-[#FF5A1F]">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </h3>
              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 block text-sm font-bold text-[#F7F1E7] transition-colors hover:text-[#FF7A42] tabular-nums"
              >
                {RESTAURANT_INFO.whatsappDisplay}
              </a>
              <p className="mt-2 break-all text-xs text-[#F7F1E7]/55">
                {RESTAURANT_INFO.email}
              </p>
            </div>
          </div>

          {/* Oversized wordmark */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none overflow-hidden border-t border-[#F7F1E7]/10 pt-6"
          >
            <p className="whitespace-nowrap text-center font-display text-[clamp(2rem,9.8vw,9.2rem)] leading-[0.9] text-[#F7F1E7]/[0.06]">
              BRASA HOUSE
            </p>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 border-t border-[#F7F1E7]/10 py-6 pb-28 text-xs text-[#F7F1E7]/55 sm:flex-row sm:items-center sm:pb-6 sm:pr-44">
            <p>© {new Date().getFullYear()} BRASA HOUSE. Todos los derechos reservados.</p>
            <nav aria-label="Enlaces rápidos" className="flex flex-wrap gap-5">
              {FOOTER_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="transition-colors hover:text-[#F7F1E7]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp: appears once the hero is out of view */}
      <a
        href={directWhatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Ordenar por WhatsApp"
        aria-hidden={!showFloat}
        tabIndex={showFloat ? 0 : -1}
        className={`fixed right-5 bottom-5 z-40 inline-flex h-13 items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-0 text-sm font-bold text-[#0B2E1A] shadow-[0_16px_36px_-12px_rgba(0,0,0,0.75)] ring-1 ring-black/10 transition-[opacity,transform] duration-300 hover:scale-[1.03] sm:right-6 sm:bottom-6 sm:px-5 ${
          showFloat
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <span className="flex h-13 w-13 items-center justify-center">
          <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        </span>
        <span className="hidden pr-1 sm:inline">WhatsApp</span>
      </a>
    </>
  );
}
