import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  formatBs,
  RESTAURANT_INFO,
  type ProductItem,
} from '../data/menu';
import { FoodImage } from './FoodImage';

export interface CartEntry {
  product: ProductItem;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartEntry[];
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

type FulfillmentMode = 'delivery' | 'recojo';

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [mode, setMode] = useState<FulfillmentMode>('delivery');
  const [customerName, setCustomerName] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const subtotal = useMemo(
    () => items.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0),
    [items],
  );

  const deliveryFee = useMemo(() => {
    if (items.length === 0 || mode === 'recojo') return 0;
    return subtotal >= RESTAURANT_INFO.deliveryFreeFrom ? 0 : 15;
  }, [items.length, mode, subtotal]);

  const total = subtotal + deliveryFee;

  const remainingForFreeDelivery = Math.max(
    0,
    RESTAURANT_INFO.deliveryFreeFrom - subtotal,
  );

  const orderMessage = useMemo(() => {
    const lines = [
      'Hola BRASA HOUSE, quiero realizar el siguiente pedido:',
      '',
      ...items.map(
        (entry) =>
          `• ${entry.quantity}x ${entry.product.name} — ${formatBs(
            entry.product.price * entry.quantity,
          )}`,
      ),
      '',
      `Modalidad: ${mode === 'delivery' ? 'Delivery' : 'Recojo en local'}`,
      ...(customerName.trim() ? [`Nombre: ${customerName.trim()}`] : []),
      ...(mode === 'delivery' && address.trim()
        ? [`Dirección: ${address.trim()}`]
        : []),
      ...(notes.trim() ? [`Notas: ${notes.trim()}`] : []),
      `Subtotal: ${formatBs(subtotal)}`,
      mode === 'delivery'
        ? `Envío: ${deliveryFee === 0 ? 'Gratis' : formatBs(deliveryFee)}`
        : 'Envío: Sin costo (recojo)',
      `Total estimado: ${formatBs(total)}`,
    ];
    return lines.join('\n');
  }, [address, customerName, deliveryFee, items, mode, notes, subtotal, total]);

  const whatsappUrl = buildWhatsAppUrl(orderMessage);

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(orderMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className={`fixed inset-0 z-[60] transition-opacity duration-200 ${
        isOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!isOpen}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#0E0E10]/75 backdrop-blur-xs"
      />

      {/* Drawer Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Tu pedido en BRASA HOUSE"
        className={`absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-[#F6F1EA]/12 bg-[#141416] text-[#F6F1EA] shadow-2xl transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#F6F1EA]/12 px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#FF5714]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-bold tracking-wide text-[#F6F1EA]">
              Tu pedido
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar carrito"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-sm text-[#F6F1EA]/70 transition-colors hover:bg-[#1D1D21] hover:text-[#F6F1EA]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <ShoppingBag className="h-10 w-10 text-[#F6F1EA]/25" aria-hidden="true" />
              <p className="mt-4 font-display text-2xl font-bold text-[#F6F1EA]">
                Tu pedido está vacío
              </p>
              <p className="mt-2 max-w-xs text-sm text-[#F6F1EA]/65">
                Agrega pollos a la brasa, hamburguesas, alitas o promociones del menú para armar tu pedido.
              </p>
              <a
                href="#menu"
                onClick={onClose}
                className="mt-6 inline-flex h-10 items-center justify-center rounded-sm bg-[#FF5714] px-5 text-sm font-semibold text-[#F6F1EA] transition-colors hover:bg-[#E6480B]"
              >
                Ver menú
              </a>
            </div>
          ) : (
            <>
              {/* Fulfillment Mode */}
              <div className="grid grid-cols-2 gap-1.5 rounded-sm bg-[#0E0E10] p-1">
                <button
                  type="button"
                  onClick={() => setMode('delivery')}
                  className={`h-9 cursor-pointer rounded-sm text-xs font-semibold transition-colors ${
                    mode === 'delivery'
                      ? 'bg-[#FF5714] text-[#F6F1EA]'
                      : 'text-[#F6F1EA]/70 hover:text-[#F6F1EA]'
                  }`}
                >
                  Delivery
                </button>
                <button
                  type="button"
                  onClick={() => setMode('recojo')}
                  className={`h-9 cursor-pointer rounded-sm text-xs font-semibold transition-colors ${
                    mode === 'recojo'
                      ? 'bg-[#FF5714] text-[#F6F1EA]'
                      : 'text-[#F6F1EA]/70 hover:text-[#F6F1EA]'
                  }`}
                >
                  Recojo en local
                </button>
              </div>

              {mode === 'delivery' && (
                <p className="mt-3 text-xs text-[#F6F1EA]/68 tabular-nums">
                  {remainingForFreeDelivery > 0
                    ? `Te faltan ${formatBs(remainingForFreeDelivery)} para tener delivery gratis.`
                    : '¡Tu pedido califica para delivery gratis!'}
                </p>
              )}

              {/* Items List */}
              <ul className="mt-5 divide-y divide-[#F6F1EA]/10 border-y border-[#F6F1EA]/10">
                {items.map(({ product, quantity }) => (
                  <li key={product.id} className="flex gap-3.5 py-4">
                    <div className="h-16 w-20 shrink-0 overflow-hidden rounded-sm bg-[#1D1D21]">
                      <FoodImage
                        src={product.image}
                        alt={product.name}
                        fallbackTitle={product.categoryLabel}
                        className={product.imageClassName}
                      />
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="truncate text-sm font-semibold text-[#F6F1EA]">
                          {product.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          aria-label={`Quitar ${product.name}`}
                          className="cursor-pointer text-[#F6F1EA]/45 transition-colors hover:text-[#FF5714]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-auto flex items-center justify-between pt-2">
                        <div className="inline-flex items-center rounded-sm border border-[#F6F1EA]/18">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, -1)}
                            aria-label={`Disminuir cantidad de ${product.name}`}
                            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center text-[#F6F1EA]/80 transition-colors hover:bg-[#1D1D21] hover:text-[#F6F1EA]"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-7 text-center text-xs font-semibold tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, 1)}
                            aria-label={`Aumentar cantidad de ${product.name}`}
                            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center text-[#F6F1EA]/80 transition-colors hover:bg-[#1D1D21] hover:text-[#F6F1EA]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <span className="text-sm font-bold text-[#F6F1EA] tabular-nums">
                          {formatBs(product.price * quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Optional Order Details */}
              <div className="mt-6 space-y-3.5">
                <div>
                  <label
                    htmlFor="order-name"
                    className="block text-xs font-medium text-[#F6F1EA]/70"
                  >
                    Tu nombre
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ej. Carlos Méndez"
                    className="mt-1.5 h-10 w-full rounded-sm border border-[#F6F1EA]/18 bg-[#0E0E10] px-3 text-sm text-[#F6F1EA] placeholder:text-[#F6F1EA]/35 focus:border-[#FF5714] focus:outline-none"
                  />
                </div>

                {mode === 'delivery' && (
                  <div>
                    <label
                      htmlFor="order-address"
                      className="block text-xs font-medium text-[#F6F1EA]/70"
                    >
                      Dirección o referencia
                    </label>
                    <input
                      id="order-address"
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Barrio, calle, número o ubicación"
                      className="mt-1.5 h-10 w-full rounded-sm border border-[#F6F1EA]/18 bg-[#0E0E10] px-3 text-sm text-[#F6F1EA] placeholder:text-[#F6F1EA]/35 focus:border-[#FF5714] focus:outline-none"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="order-notes"
                    className="block text-xs font-medium text-[#F6F1EA]/70"
                  >
                    Indicaciones adicionales
                  </label>
                  <input
                    id="order-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Salsas extra, sin cebolla, pago con QR..."
                    className="mt-1.5 h-10 w-full rounded-sm border border-[#F6F1EA]/18 bg-[#0E0E10] px-3 text-sm text-[#F6F1EA] placeholder:text-[#F6F1EA]/35 focus:border-[#FF5714] focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={onClearCart}
                className="mt-5 cursor-pointer text-xs font-medium text-[#F6F1EA]/50 underline-offset-4 transition-colors hover:text-[#FF5714] hover:underline"
              >
                Vaciar pedido
              </button>
            </>
          )}
        </div>

        {/* Footer Totals & WhatsApp Checkout */}
        {items.length > 0 && (
          <div className="border-t border-[#F6F1EA]/12 bg-[#0E0E10] px-6 py-5">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#F6F1EA]/70">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatBs(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#F6F1EA]/70">
                <span>{mode === 'delivery' ? 'Envío' : 'Recojo en local'}</span>
                <span className="tabular-nums">
                  {deliveryFee === 0 ? 'Gratis' : formatBs(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#F6F1EA]/12 pt-2.5 text-base font-bold text-[#F6F1EA]">
                <span>Total estimado</span>
                <span className="tabular-nums">{formatBs(total)}</span>
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-sm bg-[#FF5714] px-4 text-sm font-semibold text-[#F6F1EA] transition-colors hover:bg-[#E6480B]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Enviar por WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleCopyMessage}
                aria-label="Copiar detalle del pedido"
                title="Copiar pedido"
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-[#F6F1EA]/20 text-[#F6F1EA]/80 transition-colors hover:border-[#FF5714] hover:text-[#FF5714]"
              >
                {copied ? <Check className="h-4 w-4 text-[#4ADE80]" /> : <Copy className="h-4 w-4" />}
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
