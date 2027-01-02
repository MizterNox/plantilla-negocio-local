import { useEffect, useState } from 'react'
import { getWhatsAppLink } from '../utils/whatsapp'
import {
  CloseIcon,
  DynamicIcon,
  MenuIcon,
  ShoppingBagIcon,
  WhatsAppIcon,
} from './Icons'

export default function Navbar({ site, cartCount = 0, onOpenCart }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const whatsappUrl = getWhatsAppLink(site.whatsappNumber, site.defaultMessage)
  const links = site.navbar?.links || []
  const heroHref = `#${site.hero?.sectionId || 'inicio'}`

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-bg/92 backdrop-blur-md border-b border-border text-dark'
          : 'bg-dark/25 backdrop-blur-md border-b border-bg/10 text-bg'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8 h-18 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand Wordmark */}
        <a
          href={heroHref}
          className="inline-flex items-center gap-2 sm:gap-2.5 group focus:outline-none shrink-0"
          aria-label={`${site.name} — Inicio`}
        >
          <span
            className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center border transition-colors ${
              scrolled || mobileOpen
                ? 'border-border bg-surface text-accent'
                : 'border-bg/25 bg-bg/10 text-bg'
            }`}
          >
            <DynamicIcon name={site.brandIcon} className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </span>
          <span className="font-display text-lg sm:text-2xl font-bold tracking-[0.06em]">
            {site.shortName || site.name}
          </span>
        </a>

        {/* Desktop Centered Links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-9"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                scrolled
                  ? 'text-muted hover:text-dark'
                  : 'text-bg/85 hover:text-bg'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {onOpenCart && (
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Abrir carrito (${cartCount} productos)`}
              className={`relative inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border transition-colors cursor-pointer ${
                scrolled || mobileOpen
                  ? 'border-border bg-surface text-dark hover:border-accent'
                  : 'border-bg/25 bg-bg/10 text-bg hover:bg-bg/20'
              }`}
            >
              <ShoppingBagIcon className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-accent text-bg text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>
          )}

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-accent hover:bg-accent-hover text-bg px-3 sm:px-6 py-2 sm:py-3 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span>{site.navbar?.ctaLabel || 'Pedir ahora'}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              mobileOpen
                ? site.navbar?.closeMenuLabel || 'Cerrar menú'
                : site.navbar?.openMenuLabel || 'Abrir menú'
            }
            aria-expanded={mobileOpen}
            className={`md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors ${
              scrolled || mobileOpen
                ? 'border-border text-dark hover:bg-surface'
                : 'border-bg/25 text-bg hover:bg-bg/10'
            }`}
          >
            {mobileOpen ? (
              <CloseIcon className="w-5 h-5" />
            ) : (
              <MenuIcon className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <nav
          aria-label="Navegación móvil"
          className="md:hidden border-t border-border bg-bg px-5 py-5"
        >
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-3 px-3 rounded-xl text-base font-medium text-dark hover:bg-surface transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
