import { useMemo, useState } from 'react'
import { getWhatsAppLink } from '../utils/whatsapp'
import {
  CloseIcon,
  MinusIcon,
  PlusIcon,
  ShoppingBagIcon,
  TrashIcon,
  WhatsAppIcon,
} from './Icons'

function formatMoney(amount, symbol = 'S/') {
  return `${symbol} ${Number(amount || 0).toFixed(2)}`
}

export default function CartDrawer({
  site,
  open,
  cartItems,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) {
  const cartConfig = site.cart || {}
  const symbol = cartConfig.currencySymbol || 'S/'
  const zones = cartConfig.deliveryZones || []
  const paymentMethods = cartConfig.paymentMethods || ['Yape', 'Plin', 'Efectivo']

  const [fulfillment, setFulfillment] = useState('delivery')
  const [zoneId, setZoneId] = useState(zones[0]?.id || '')
  const [paymentMethod, setPaymentMethod] = useState(paymentMethods[0] || 'Yape')
  const [customerName, setCustomerName] = useState('')
  const [address, setAddress] = useState('')
  const [note, setNote] = useState('')
  const [validationMsg, setValidationMsg] = useState('')

  const selectedZone = useMemo(
    () => zones.find((z) => z.id === zoneId) || zones[0] || null,
    [zones, zoneId]
  )

  const subtotal = useMemo(
    () => cartItems.reduce((sum, entry) => sum + entry.unitPrice * entry.quantity, 0),
    [cartItems]
  )

  const deliveryFee =
    fulfillment === 'delivery' && cartItems.length > 0
      ? selectedZone?.fee || 0
      : 0

  const total = subtotal + deliveryFee

  if (!open) return null

  function buildOrderMessage() {
    const lines = [
      `Hola ${site.name}, quiero realizar el siguiente pedido:`,
      '',
      ...cartItems.map((entry) => {
        const lineSum = formatMoney(entry.unitPrice * entry.quantity, symbol)
        const details = entry.optionSummary ? ` (${entry.optionSummary})` : ''
        return `• ${entry.quantity}x ${entry.name}${details} — ${lineSum}`
      }),
      '',
      `Subtotal: ${formatMoney(subtotal, symbol)}`,
      fulfillment === 'delivery'
        ? `Envío (${selectedZone?.label || 'Delivery'}): ${formatMoney(deliveryFee, symbol)}`
        : 'Modalidad: Recojo en tienda (Gratis)',
      `Total a pagar: ${formatMoney(total, symbol)}`,
      `Método de pago: ${paymentMethod}`,
    ]

    if (customerName.trim()) {
      lines.push(`Nombre: ${customerName.trim()}`)
    }
    if (fulfillment === 'delivery' && address.trim()) {
      lines.push(`Dirección: ${address.trim()}`)
    }
    if (note.trim()) {
      lines.push(`Nota: ${note.trim()}`)
    }

    return lines.join('\n')
  }

  function handleCheckout() {
    setValidationMsg('')
    if (cartItems.length === 0) return
    if (customerName.trim().length < 2) {
      setValidationMsg('Ingresa tu nombre para preparar tu pedido.')
      return
    }
    if (fulfillment === 'delivery' && address.trim().length < 5) {
      setValidationMsg('Ingresa tu dirección exacta para el delivery.')
      return
    }

    const url = getWhatsAppLink(site.whatsappNumber, buildOrderMessage())
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Tu pedido"
      className="fixed inset-0 z-50 flex justify-end bg-dark/60 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="w-full max-w-md h-full bg-bg border-l border-border text-dark flex flex-col">
        {/* Header */}
        <div className="px-5 sm:px-6 h-16 border-b border-border flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5">
            <ShoppingBagIcon className="w-5 h-5 text-accent" />
            <h2 className="font-display font-bold text-xl text-dark">
              Tu pedido
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {cartItems.length > 0 && (
              <button
                type="button"
                onClick={onClearCart}
                className="text-xs font-medium text-muted hover:text-dark px-2.5 py-1.5 rounded-full hover:bg-surface transition-colors cursor-pointer"
              >
                Vaciar
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar carrito"
              className="w-9 h-9 rounded-full border border-border bg-surface hover:border-dark/30 inline-flex items-center justify-center text-dark transition-colors cursor-pointer"
            >
              <CloseIcon className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-6">
          {cartItems.length === 0 ? (
            <div className="py-16 text-center">
              <div className="w-12 h-12 rounded-full bg-surface border border-border mx-auto flex items-center justify-center text-muted mb-4">
                <ShoppingBagIcon className="w-5 h-5" />
              </div>
              <p className="font-display font-semibold text-lg text-dark">
                Tu carrito está vacío
              </p>
              <p className="mt-1.5 text-sm text-muted max-w-xs mx-auto">
                Agrega tus cafés y pastelería favorita desde la carta para armar tu
                pedido completo.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 rounded-full bg-dark hover:bg-accent text-bg px-6 py-3 text-sm font-medium transition-colors cursor-pointer"
              >
                Explorar la carta
              </button>
            </div>
          ) : (
            <>
              {/* Cart Items */}
              <ul className="space-y-3.5">
                {cartItems.map((entry) => (
                  <li
                    key={entry.key}
                    className="rounded-2xl bg-surface border border-border p-3.5 flex gap-3.5"
                  >
                    <img
                      src={entry.image}
                      alt={entry.alt}
                      loading="lazy"
                      className="w-18 h-18 rounded-xl aspect-square object-cover shrink-0 bg-bg"
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display font-semibold text-base text-dark leading-snug">
                          {entry.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(entry.key)}
                          aria-label={`Quitar ${entry.name}`}
                          className="text-muted hover:text-accent p-1 transition-colors cursor-pointer shrink-0"
                        >
                          <TrashIcon className="w-4 h-4" />
                        </button>
                      </div>

                      {entry.optionSummary && (
                        <p className="mt-0.5 text-xs text-muted leading-snug">
                          {entry.optionSummary}
                        </p>
                      )}

                      <div className="mt-3 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center rounded-full border border-border bg-bg p-0.5">
                          <button
                            type="button"
                            aria-label={`Disminuir ${entry.name}`}
                            onClick={() => onUpdateQty(entry.key, entry.quantity - 1)}
                            className="w-7 h-7 rounded-full inline-flex items-center justify-center text-dark hover:bg-surface cursor-pointer"
                          >
                            <MinusIcon className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-7 text-center text-xs font-semibold tabular-nums">
                            {entry.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Aumentar ${entry.name}`}
                            onClick={() => onUpdateQty(entry.key, entry.quantity + 1)}
                            className="w-7 h-7 rounded-full inline-flex items-center justify-center text-dark hover:bg-surface cursor-pointer"
                          >
                            <PlusIcon className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold text-dark tabular-nums">
                          {formatMoney(entry.unitPrice * entry.quantity, symbol)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Fulfillment Toggle */}
              <div>
                <p className="uppercase tracking-[0.16em] text-[11px] font-semibold text-badge mb-2.5">
                  Modalidad de entrega
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setFulfillment('delivery')}
                    className={`rounded-xl py-2.5 px-3 text-xs font-semibold border transition-colors cursor-pointer ${
                      fulfillment === 'delivery'
                        ? 'bg-dark text-bg border-dark'
                        : 'bg-surface text-muted border-border hover:text-dark'
                    }`}
                  >
                    Delivery
                  </button>
                  <button
                    type="button"
                    onClick={() => setFulfillment('pickup')}
                    className={`rounded-xl py-2.5 px-3 text-xs font-semibold border transition-colors cursor-pointer ${
                      fulfillment === 'pickup'
                        ? 'bg-dark text-bg border-dark'
                        : 'bg-surface text-muted border-border hover:text-dark'
                    }`}
                  >
                    Recojo en tienda
                  </button>
                </div>

                {fulfillment === 'delivery' && zones.length > 0 && (
                  <div className="mt-3">
                    <label
                      htmlFor="cart-zone"
                      className="block text-xs text-muted mb-1.5"
                    >
                      Zona de envío
                    </label>
                    <select
                      id="cart-zone"
                      value={zoneId}
                      onChange={(e) => setZoneId(e.target.value)}
                      className="w-full rounded-xl bg-surface border border-border px-3.5 py-2.5 text-sm text-dark focus:outline-none focus:border-accent"
                    >
                      {zones.map((z) => (
                        <option key={z.id} value={z.id}>
                          {z.label} (+ {formatMoney(z.fee, symbol)})
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              {/* Payment Method */}
              <div>
                <p className="uppercase tracking-[0.16em] text-[11px] font-semibold text-badge mb-2.5">
                  Método de pago
                </p>
                <div className="flex flex-wrap gap-2">
                  {paymentMethods.map((method) => {
                    const active = paymentMethod === method
                    return (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                          active
                            ? 'bg-dark text-bg border-dark'
                            : 'bg-surface text-muted border-border hover:text-dark'
                        }`}
                      >
                        {method}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Customer Info */}
              <div className="space-y-3">
                <p className="uppercase tracking-[0.16em] text-[11px] font-semibold text-badge">
                  Datos para tu pedido
                </p>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Tu nombre *"
                  className="w-full rounded-xl bg-surface border border-border px-3.5 py-2.5 text-sm text-dark placeholder:text-muted/70 focus:outline-none focus:border-accent"
                />
                {fulfillment === 'delivery' && (
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Dirección y referencia exacta *"
                    className="w-full rounded-xl bg-surface border border-border px-3.5 py-2.5 text-sm text-dark placeholder:text-muted/70 focus:outline-none focus:border-accent"
                  />
                )}
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Nota opcional (ej. sin azúcar, poca hielo)"
                  className="w-full rounded-xl bg-surface border border-border px-3.5 py-2.5 text-sm text-dark placeholder:text-muted/70 focus:outline-none focus:border-accent"
                />
              </div>

              {validationMsg && (
                <p
                  role="alert"
                  className="rounded-xl bg-accent/10 border border-accent/30 px-3.5 py-2.5 text-xs font-medium text-dark"
                >
                  {validationMsg}
                </p>
              )}
            </>
          )}
        </div>

        {/* Sticky Footer Summary */}
        {cartItems.length > 0 && (
          <div className="px-5 sm:px-6 py-4 border-t border-border bg-surface shrink-0 space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-muted">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatMoney(subtotal, symbol)}</span>
              </div>
              <div className="flex justify-between text-muted">
                <span>
                  {fulfillment === 'delivery' ? 'Delivery' : 'Recojo en tienda'}
                </span>
                <span className="tabular-nums">
                  {deliveryFee > 0 ? formatMoney(deliveryFee, symbol) : 'Gratis'}
                </span>
              </div>
              <div className="flex justify-between font-display font-bold text-lg text-dark pt-2 border-t border-border">
                <span>Total</span>
                <span className="tabular-nums text-accent">
                  {formatMoney(total, symbol)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-accent hover:bg-accent-hover text-bg px-6 py-3.5 text-sm font-medium transition-colors cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Enviar pedido por WhatsApp</span>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
