import { useState } from 'react'
import { getWhatsAppLink } from '../utils/whatsapp'
import {
  ArrowRightIcon,
  PlusIcon,
  ShoppingBagIcon,
  WhatsAppIcon,
} from './Icons'
import Reveal from './Reveal'

export default function Catalog({ site, onSelectItem }) {
  const categories = site.catalogCategories || []
  const items = site.items || []
  const cartEnabled = Boolean(site.cart?.enabled && onSelectItem)
  const [activeCategory, setActiveCategory] = useState(
    categories[0]?.id || 'all'
  )

  const filteredItems =
    activeCategory === 'all' || categories.length === 0
      ? items
      : items.filter((item) => item.category === activeCategory)

  const messagePrefix =
    site.catalogMessagePrefix || `Hola ${site.name}, quiero pedir:`

  return (
    <section
      id={site.catalogSectionId || 'menu'}
      className="py-20 md:py-28 bg-surface/55 border-y border-border"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header + Category Filter */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl">
            {site.catalogEyebrow && (
              <span className="inline-block uppercase tracking-[0.18em] text-xs font-semibold text-badge">
                {site.catalogEyebrow}
              </span>
            )}
            <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl md:text-[42px] text-dark">
              {site.catalogTitle}
            </h2>
            {site.catalogSubtitle && (
              <p className="mt-3 text-muted text-base leading-relaxed">
                {site.catalogSubtitle}
              </p>
            )}
          </div>

          {categories.length > 1 && (
            <div
              role="group"
              aria-label="Filtrar catálogo por categoría"
              className="flex flex-wrap gap-2"
            >
              {categories.map((cat) => {
                const isActive = activeCategory === cat.id
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-dark text-bg'
                        : 'bg-bg text-muted border border-border hover:border-dark/40 hover:text-dark'
                    }`}
                  >
                    {cat.label}
                  </button>
                )
              })}
            </div>
          )}
        </Reveal>

        {/* Product / Service Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
          {filteredItems.map((item, index) => {
            const orderMessage = `${messagePrefix} ${item.name} (${item.price}).`
            const orderUrl = getWhatsAppLink(site.whatsappNumber, orderMessage)
            const hasOptions = Array.isArray(item.optionGroups) && item.optionGroups.length > 0

            return (
              <Reveal key={item.id || item.name} delay={(index % 3) * 70}>
                <article className="group h-full flex flex-col rounded-2xl bg-bg border border-border overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-accent/40">
                  {/* Image Container with Fixed 4:3 Aspect Ratio */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-surface">
                    <img
                      src={item.image}
                      alt={item.alt || item.name}
                      loading="lazy"
                      className="w-full h-full aspect-[4/3] object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    {item.badge && (
                      <span className="absolute top-3.5 left-3.5 rounded-full bg-badge text-bg px-3 py-1 uppercase tracking-[0.18em] text-[10px] font-semibold">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-col flex-1 p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display font-semibold text-xl text-dark leading-snug">
                        {item.name}
                      </h3>
                      <span className="font-body font-semibold text-base text-dark tabular-nums whitespace-nowrap pt-0.5">
                        {item.price}
                      </span>
                    </div>

                    <p className="mt-2.5 text-sm text-muted leading-relaxed flex-1">
                      {item.description}
                    </p>

                    <div className="mt-6 pt-4 border-t border-border/80 flex items-center gap-2">
                      {cartEnabled ? (
                        <>
                          <button
                            type="button"
                            onClick={() => onSelectItem(item)}
                            className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-accent hover:bg-accent-hover text-bg px-5 py-3 text-sm font-medium transition-colors cursor-pointer"
                          >
                            {hasOptions ? (
                              <ShoppingBagIcon className="w-4 h-4 shrink-0" />
                            ) : (
                              <PlusIcon className="w-4 h-4 shrink-0" />
                            )}
                            <span>
                              {hasOptions
                                ? 'Personalizar y agregar'
                                : site.catalogOrderLabel || 'Agregar al pedido'}
                            </span>
                          </button>
                          <a
                            href={orderUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Pedir ${item.name} directo por WhatsApp`}
                            title="Pedir directo por WhatsApp"
                            className="w-11 h-11 rounded-full border border-border bg-surface hover:border-accent text-dark hover:text-accent inline-flex items-center justify-center shrink-0 transition-colors"
                          >
                            <WhatsAppIcon className="w-4 h-4" />
                          </a>
                        </>
                      ) : (
                        <a
                          href={orderUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-accent hover:bg-accent-hover text-bg px-6 py-3 text-sm font-medium transition-colors"
                        >
                          <WhatsAppIcon className="w-4 h-4 shrink-0" />
                          <span>{site.catalogOrderLabel || 'Pedir por WhatsApp'}</span>
                          <ArrowRightIcon className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
