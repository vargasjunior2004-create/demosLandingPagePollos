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
  const freeDeliveryProgress = Math.min(
    1,
    subtotal / RESTAURANT_INFO.deliveryFreeFrom,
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
        className="absolute inset-0 bg-[#0E0C0B]/78 backdrop-blur-sm"
      />

      {/* Drawer panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Tu pedido en BRASA HOUSE"
        className={`absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-[#F7F1E7]/10 bg-[#161311] text-[#F7F1E7] shadow-2xl transition-transform duration-300 ease-out sm:rounded-l-3xl ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#F7F1E7]/10 px-6 py-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF5A1F] text-[#1B1512]">
              <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-[1.55rem] leading-none text-[#F7F1E7]">
                Tu pedido
              </h2>
              <p className="mt-1 text-xs text-[#F7F1E7]/50">
                {items.length === 0
                  ? 'Aún no agregaste nada'
                  : `${items.length} ${items.length === 1 ? 'producto' : 'productos'} en la bolsa`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar carrito"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#F7F1E7]/12 text-[#F7F1E7]/75 transition-colors hover:border-[#F7F1E7]/30 hover:text-[#F7F1E7]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <span className="flex h-20 w-20 items-center justify-center rounded-3xl bg-[#F7F1E7]/6 text-[#F7F1E7]/30">
                <ShoppingBag className="h-9 w-9" aria-hidden="true" />
              </span>
              <p className="mt-5 font-display text-[1.6rem] leading-tight text-[#F7F1E7]">
                Tu pedido está vacío
              </p>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#F7F1E7]/60">
                Agrega pollos a la brasa, hamburguesas, alitas o promociones del menú para armar tu pedido.
              </p>
              <a
                href="#menu"
                onClick={onClose}
                className="btn btn-ember mt-6 px-6 text-sm font-bold"
              >
                Ver el menú
              </a>
            </div>
          ) : (
            <>
              {/* Fulfillment mode */}
              <div className="grid grid-cols-2 gap-1 rounded-xl bg-[#0E0C0B] p-1">
                <button
                  type="button"
                  onClick={() => setMode('delivery')}
                  aria-pressed={mode === 'delivery'}
                  className={`h-10 cursor-pointer rounded-lg text-[13px] font-bold transition-colors ${
                    mode === 'delivery'
                      ? 'bg-[#FF5A1F] text-[#1B1512]'
                      : 'text-[#F7F1E7]/65 hover:text-[#F7F1E7]'
                  }`}
                >
                  Delivery
                </button>
                <button
                  type="button"
                  onClick={() => setMode('recojo')}
                  aria-pressed={mode === 'recojo'}
                  className={`h-10 cursor-pointer rounded-lg text-[13px] font-bold transition-colors ${
                    mode === 'recojo'
                      ? 'bg-[#FF5A1F] text-[#1B1512]'
                      : 'text-[#F7F1E7]/65 hover:text-[#F7F1E7]'
                  }`}
                >
                  Recojo en local
                </button>
              </div>

              {mode === 'delivery' && (
                <div className="mt-4">
                  <p className="text-xs text-[#F7F1E7]/68 tabular-nums">
                    {remainingForFreeDelivery > 0
                      ? `Te faltan ${formatBs(remainingForFreeDelivery)} para tener delivery gratis`
                      : 'Tu pedido ya tiene delivery gratis'}
                  </p>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#F7F1E7]/10">
                    <div
                      className="h-full origin-left rounded-full bg-[#FF5A1F] transition-transform duration-300"
                      style={{ transform: `scaleX(${Math.max(0.03, freeDeliveryProgress)})` }}
                    />
                  </div>
                </div>
              )}

              {/* Items list */}
              <ul className="mt-5 divide-y divide-[#F7F1E7]/8 border-y border-[#F7F1E7]/8">
                {items.map(({ product, quantity }) => (
                  <li key={product.id} className="flex gap-3.5 py-4">
                    <div className="h-[68px] w-[84px] shrink-0 overflow-hidden rounded-xl bg-[#211B17]">
                      <FoodImage
                        src={product.image}
                        alt={product.name}
                        fallbackTitle={product.categoryLabel}
                        className={product.imageClassName}
                      />
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="truncate font-sans text-sm font-bold text-[#F7F1E7]">
                          {product.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          aria-label={`Quitar ${product.name}`}
                          className="cursor-pointer text-[#F7F1E7]/40 transition-colors hover:text-[#FF7A42]"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-auto flex items-center justify-between pt-2">
                        <div className="inline-flex items-center rounded-lg border border-[#F7F1E7]/15">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, -1)}
                            aria-label={`Disminuir cantidad de ${product.name}`}
                            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center text-[#F7F1E7]/80 transition-colors hover:text-[#FF7A42]"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="w-7 text-center text-[13px] font-bold tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, 1)}
                            aria-label={`Aumentar cantidad de ${product.name}`}
                            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center text-[#F7F1E7]/80 transition-colors hover:text-[#FF7A42]"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <span className="text-sm font-bold text-[#F7F1E7] tabular-nums">
                          {formatBs(product.price * quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Optional order details */}
              <div className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="order-name"
                    className="block text-xs font-semibold text-[#F7F1E7]/65"
                  >
                    Tu nombre
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ej. Carlos Méndez"
                    className="mt-1.5 h-11 w-full rounded-xl border border-[#F7F1E7]/12 bg-[#0E0C0B] px-3.5 text-sm text-[#F7F1E7] placeholder:text-[#F7F1E7]/40 focus:border-[#FF5A1F]"
                  />
                </div>

                {mode === 'delivery' && (
                  <div>
                    <label
                      htmlFor="order-address"
                      className="block text-xs font-semibold text-[#F7F1E7]/65"
                    >
                      Dirección o referencia
                    </label>
                    <input
                      id="order-address"
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Barrio, calle, número o ubicación"
                      className="mt-1.5 h-11 w-full rounded-xl border border-[#F7F1E7]/12 bg-[#0E0C0B] px-3.5 text-sm text-[#F7F1E7] placeholder:text-[#F7F1E7]/40 focus:border-[#FF5A1F]"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="order-notes"
                    className="block text-xs font-semibold text-[#F7F1E7]/65"
                  >
                    Indicaciones adicionales
                  </label>
                  <input
                    id="order-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Salsas extra, sin cebolla, pago con QR..."
                    className="mt-1.5 h-11 w-full rounded-xl border border-[#F7F1E7]/12 bg-[#0E0C0B] px-3.5 text-sm text-[#F7F1E7] placeholder:text-[#F7F1E7]/40 focus:border-[#FF5A1F]"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={onClearCart}
                className="mt-5 cursor-pointer text-xs font-medium text-[#F7F1E7]/45 underline-offset-4 transition-colors hover:text-[#FF7A42] hover:underline"
              >
                Vaciar pedido
              </button>
            </>
          )}
        </div>

        {/* Totals & WhatsApp checkout */}
        {items.length > 0 && (
          <div className="border-t border-[#F7F1E7]/10 bg-[#0E0C0B] px-6 py-5 sm:rounded-bl-3xl">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#F7F1E7]/62">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatBs(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#F7F1E7]/62">
                <span>{mode === 'delivery' ? 'Envío' : 'Recojo en local'}</span>
                <span className="tabular-nums">
                  {deliveryFee === 0 ? 'Gratis' : formatBs(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#F7F1E7]/10 pt-2.5 text-base font-bold text-[#F7F1E7]">
                <span>Total estimado</span>
                <span className="tabular-nums">{formatBs(total)}</span>
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ember h-12 flex-1 gap-2 px-4 text-[14.5px] font-bold"
              >
                <MessageCircle className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                <span>Enviar por WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleCopyMessage}
                aria-label="Copiar detalle del pedido"
                title="Copiar pedido"
                className="inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-[0.875rem] border border-[#F7F1E7]/15 text-[#F7F1E7]/80 transition-colors hover:border-[#FF5A1F] hover:text-[#FF7A42]"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-[#4ADE80]" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
