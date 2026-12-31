import { useEffect, useState } from 'react';
import { Flame, Menu, ShoppingBag, X } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: '#inicio', id: 'inicio', label: 'Inicio' },
  { href: '#menu', id: 'menu', label: 'Menú' },
  { href: '#promociones', id: 'promociones', label: 'Promociones' },
  { href: '#nosotros', id: 'nosotros', label: 'Nosotros' },
  { href: '#contacto', id: 'contacto', label: 'Contacto' },
];

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);

      const probe = window.scrollY + 140;
      let current = 'inicio';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= probe) current = link.id;
      }
      setActiveSection(current);
    };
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
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled || mobileOpen
            ? 'border-b border-[#F7F1E7]/10 bg-[#0E0C0B]/92 backdrop-blur-xl'
            : 'border-b border-transparent bg-gradient-to-b from-[#0E0C0B]/85 via-[#0E0C0B]/35 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-[76px] w-full max-w-7xl items-center justify-between gap-3 px-5 sm:px-8 lg:px-10">
          {/* Brand */}
          <a
            href="#inicio"
            onClick={() => setMobileOpen(false)}
            className="flex shrink-0 items-center gap-2.5 focus-visible:outline-none"
            aria-label="BRASA HOUSE — Inicio"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FF5A1F] text-[#1B1512]">
              <Flame className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="font-display text-[1.15rem] leading-none tracking-[0.02em] text-[#F7F1E7] sm:text-[1.3rem]">
              BRASA HOUSE
            </span>
          </a>

          {/* Desktop navigation */}
          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative rounded-full px-4 py-2 text-[15px] font-medium transition-colors ${
                    isActive
                      ? 'text-[#F7F1E7]'
                      : 'text-[#F7F1E7]/65 hover:text-[#F7F1E7]'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-4 -bottom-0.5 h-[2px] rounded-full bg-[#FF5A1F] transition-transform duration-200 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Order action + mobile toggle */}
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCart();
              }}
              aria-label={`Abrir pedido${cartCount > 0 ? ` (${cartCount} productos)` : ''}`}
              className="btn btn-ember h-11 cursor-pointer px-4 text-sm sm:px-5"
            >
              <ShoppingBag className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
              <span className="sm:hidden">Pedir</span>
              <span className="hidden sm:inline">Ordenar ahora</span>
              {cartCount > 0 && (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#1B1512] px-1.5 text-xs font-bold text-[#F7F1E7] tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#F7F1E7]/20 bg-[#161311]/80 text-[#F7F1E7] transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F] lg:hidden"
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

      {/* Mobile & tablet navigation */}
      <div
        id="mobile-navigation-drawer"
        className={`fixed inset-0 z-40 overflow-y-auto bg-[#0E0C0B]/98 pt-24 pb-10 backdrop-blur-xl transition-opacity duration-200 lg:hidden ${
          mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!mobileOpen}
      >
        <nav
          aria-label="Menú móvil"
          className="mx-auto flex w-full max-w-md flex-col px-6"
        >
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              tabIndex={mobileOpen ? 0 : -1}
              className="group flex items-baseline gap-4 border-b border-[#F7F1E7]/10 py-4 transition-colors"
            >
              <span className="font-sans text-xs font-bold text-[#FF5A1F] tabular-nums">
                0{idx + 1}
              </span>
              <span className="font-display text-[2rem] leading-none text-[#F7F1E7] transition-colors group-hover:text-[#FF5A1F]">
                {link.label}
              </span>
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenCart();
            }}
            tabIndex={mobileOpen ? 0 : -1}
            className="btn btn-ember mt-8 h-13 w-full cursor-pointer gap-2 text-base"
          >
            <ShoppingBag className="h-[18px] w-[18px]" aria-hidden="true" />
            <span>Ver mi pedido{cartCount > 0 ? ` (${cartCount})` : ''}</span>
          </button>
          <p className="mt-6 text-center text-sm text-[#F7F1E7]/45">
            Parrilla al carbón · Santa Cruz de la Sierra
          </p>
        </nav>
      </div>
    </>
  );
}
