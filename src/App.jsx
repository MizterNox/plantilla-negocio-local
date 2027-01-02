import { useEffect, useMemo, useState } from 'react'
import siteData from './config/siteData.json'
import CartDrawer from './components/CartDrawer'
import Catalog from './components/Catalog'
import Footer from './components/Footer'
import Hero from './components/Hero'
import { ShoppingBagIcon } from './components/Icons'
import ItemCustomizeModal from './components/ItemCustomizeModal'
import Location from './components/Location'
import Navbar from './components/Navbar'
import Reviews from './components/Reviews'
import TrustBar from './components/TrustBar'
import WhatsAppFloat from './components/WhatsAppFloat'

const CART_STORAGE_KEY = 'brava-cart-v1'

function loadInitialCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export default function App() {
  const [cartItems, setCartItems] = useState(loadInitialCart)
  const [cartOpen, setCartOpen] = useState(false)
  const [customizingItem, setCustomizingItem] = useState(null)
  const [toastMsg, setToastMsg] = useState('')

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems))
    } catch {
      // Ignore storage errors in private mode
    }
  }, [cartItems])

  useEffect(() => {
    if (!toastMsg) return
    const timer = setTimeout(() => setToastMsg(''), 2400)
    return () => clearTimeout(timer)
  }, [toastMsg])

  const cartCount = useMemo(
    () => cartItems.reduce((sum, entry) => sum + entry.quantity, 0),
    [cartItems]
  )

  const cartSubtotal = useMemo(
    () => cartItems.reduce((sum, entry) => sum + entry.unitPrice * entry.quantity, 0),
    [cartItems]
  )

  function addEntryToCart(newEntry) {
    setCartItems((prev) => {
      const idx = prev.findIndex((entry) => entry.key === newEntry.key)
      if (idx >= 0) {
        return prev.map((entry, i) =>
          i === idx
            ? { ...entry, quantity: entry.quantity + newEntry.quantity }
            : entry
        )
      }
      return [...prev, newEntry]
    })
    setToastMsg(`Agregado: ${newEntry.name}`)
  }

  function handleSelectCatalogItem(item) {
    if (Array.isArray(item.optionGroups) && item.optionGroups.length > 0) {
      setCustomizingItem(item)
      return
    }
    const unitPrice =
      typeof item.priceValue === 'number'
        ? item.priceValue
        : Number.parseFloat(String(item.price).replace(/[^\d.]/g, '')) || 0

    addEntryToCart({
      key: `${item.id}::default`,
      itemId: item.id,
      name: item.name,
      image: item.image,
      alt: item.alt || item.name,
      optionSummary: '',
      unitPrice,
      quantity: 1,
    })
  }

  function handleUpdateQty(key, nextQty) {
    if (nextQty <= 0) {
      setCartItems((prev) => prev.filter((entry) => entry.key !== key))
      return
    }
    setCartItems((prev) =>
      prev.map((entry) =>
        entry.key === key ? { ...entry, quantity: nextQty } : entry
      )
    )
  }

  function handleRemoveItem(key) {
    setCartItems((prev) => prev.filter((entry) => entry.key !== key))
  }

  function handleClearCart() {
    setCartItems([])
  }

  const symbol = siteData.cart?.currencySymbol || 'S/'

  return (
    <div className="min-h-screen bg-bg text-dark overflow-x-hidden">
      <Navbar
        site={siteData}
        cartCount={cartCount}
        onOpenCart={siteData.cart?.enabled ? () => setCartOpen(true) : undefined}
      />
      <main>
        <Hero site={siteData} />
        <TrustBar site={siteData} />
        <Catalog site={siteData} onSelectItem={handleSelectCatalogItem} />
        <Reviews site={siteData} />
        <Location site={siteData} />
      </main>
      <Footer site={siteData} />
      <WhatsAppFloat site={siteData} />

      {/* Floating Cart Pill when items exist */}
      {siteData.cart?.enabled && cartCount > 0 && !cartOpen && (
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-dark hover:bg-accent text-bg border border-bg/15 px-4 sm:px-5 py-3 text-xs sm:text-sm font-medium shadow-md transition-colors cursor-pointer"
        >
          <ShoppingBagIcon className="w-4 h-4 text-accent shrink-0" />
          <span>Ver pedido ({cartCount})</span>
          <span className="font-semibold tabular-nums border-l border-bg/20 pl-2.5">
            {symbol} {cartSubtotal.toFixed(2)}
          </span>
        </button>
      )}

      {/* Discreet Added Toast */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-22 left-1/2 -translate-x-1/2 z-40 rounded-full bg-dark text-bg border border-bg/15 px-4 py-2 text-xs font-medium shadow-sm whitespace-nowrap"
        >
          {toastMsg}
        </div>
      )}

      <ItemCustomizeModal
        item={customizingItem}
        currencySymbol={symbol}
        onClose={() => setCustomizingItem(null)}
        onConfirm={addEntryToCart}
      />

      <CartDrawer
        site={siteData}
        open={cartOpen}
        cartItems={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  )
}
