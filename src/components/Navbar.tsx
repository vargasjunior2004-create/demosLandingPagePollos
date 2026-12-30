import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#menu', label: 'Menú' },
  { href: '#promociones', label: 'Promociones' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#contacto', label: 'Contacto' },
];

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = '';
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
          scrolled || mobileOpen
            ? 'border-b border-[#F6F1EA]/12 bg-[#0E0E10]/95 backdrop-blur-md'
            : 'border-b border-[#F6F1EA]/10 bg-[#0E0E10]/80 backdrop-blur-sm lg:border-transparent lg:bg-transparent lg:bg-gradient-to-b lg:from-[#0E0E10]/90 lg:to-transparent lg:backdrop-blur-none'
        }`}
      >
        <div className="mx-auto flex h-[72px] w-full max-w-7xl items-center justify-between gap-3 px-4 sm:gap-6 sm:px-6 lg:gap-8 lg:px-10">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#inicio"
            onClick={() => setMobileOpen(false)}
            className="font-display text-xl font-extrabold tracking-[0.06em] text-[#F6F1EA] transition-colors hover:text-[#FF5714] sm:text-2xl whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5714]"
          >
            BRASA HOUSE
          </a>

          {/* Zone 2: Clean single-line navigation links (visible from 1024px+) */}
          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-6 lg:flex xl:gap-8"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative py-1 text-sm font-medium text-[#F6F1EA]/85 transition-colors hover:text-[#F6F1EA] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5714]"
              >
                {link.label}
                <span className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-[#FF5714] transition-transform duration-200 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action (+ hamburger toggle below 1024px) */}
          <div className="flex items-center gap-2 shrink-0 sm:gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCart();
              }}
              aria-label={`Abrir pedido${cartCount > 0 ? ` (${cartCount} productos)` : ''}`}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-sm bg-[#FF5714] px-3 text-sm font-semibold text-[#F6F1EA] transition-colors duration-150 hover:bg-[#E6480B] sm:px-4 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6F1EA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E0E10]"
            >
              <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="sm:hidden">Pedir</span>
              <span className="hidden sm:inline">Ordenar ahora</span>
              {cartCount > 0 && (
                <span className="tabular-nums font-bold text-[#F6F1EA]">
                  ({cartCount})
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-[#F6F1EA]/30 bg-[#161619]/90 text-[#F6F1EA] transition-colors hover:border-[#FF5714] hover:text-[#FF5714] lg:hidden shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5714]"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Drawer */}
      <div
        id="mobile-navigation-drawer"
        className={`fixed inset-0 z-40 overflow-y-auto bg-[#0E0E10]/98 pt-24 pb-10 transition-opacity duration-200 lg:hidden ${
          mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!mobileOpen}
      >
        <nav
          aria-label="Menú móvil"
          className="mx-auto flex w-full max-w-md flex-col gap-1 px-6"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="border-b border-[#F6F1EA]/12 py-4 font-display text-3xl font-bold tracking-wide text-[#F6F1EA] transition-colors hover:text-[#FF5714]"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenCart();
            }}
            className="mt-8 inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#FF5714] px-6 text-base font-semibold text-[#F6F1EA] transition-colors hover:bg-[#E6480B]"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span>
              Ver mi pedido{cartCount > 0 ? ` (${cartCount})` : ''}
            </span>
          </button>
        </nav>
      </div>
    </>
  );
}
