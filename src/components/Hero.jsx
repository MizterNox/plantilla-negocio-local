import { getWhatsAppLink } from '../utils/whatsapp'
import { ArrowRightIcon, WhatsAppIcon } from './Icons'

export default function Hero({ site }) {
  const { hero } = site
  const whatsappUrl = getWhatsAppLink(site.whatsappNumber, site.defaultMessage)

  return (
    <section
      id={hero.sectionId || 'inicio'}
      className="relative min-h-[88vh] md:min-h-[92vh] bg-dark text-bg flex items-center overflow-hidden pt-24 pb-16 md:pt-28 md:pb-20"
    >
      {/* Background Photography with fixed aspect framing & lazy loading */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={hero.image}
          alt={hero.imageAlt}
          loading="lazy"
          className="w-full h-full aspect-[16/9] object-cover object-center scale-[1.01]"
        />
      </div>

      {/* Warm Editorial Gradient Overlays for Mobile & Desktop Readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-dark/95 via-dark/75 to-dark/35 md:from-dark/92 md:via-dark/65 md:to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-dark/85 via-transparent to-dark/45"
      />

      {/* Hero Foreground Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 w-full">
        <div className="max-w-2xl">
          {/* Eyebrow Badge */}
          {hero.badge && (
            <div className="inline-flex items-center gap-2.5 rounded-full bg-badge/90 border border-bg/15 px-4 py-1.5 mb-7">
              <span className="w-1.5 h-1.5 rounded-full bg-bg" aria-hidden="true" />
              <span className="uppercase tracking-[0.18em] text-[11px] sm:text-xs font-semibold text-bg">
                {hero.badge}
              </span>
            </div>
          )}

          <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight leading-[1.08] text-bg">
            {hero.title}
          </h1>

          <p className="mt-6 text-base sm:text-lg text-bg/80 leading-relaxed max-w-xl">
            {hero.subtitle}
          </p>

          {/* Primary & Secondary Pill CTAs */}
          <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-accent hover:bg-accent-hover text-bg px-6 py-3.5 text-sm sm:text-base font-medium transition-colors"
            >
              <WhatsAppIcon className="w-5 h-5 shrink-0" />
              <span>{hero.primaryCtaLabel}</span>
              <ArrowRightIcon className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            {hero.secondaryCtaLabel && (
              <a
                href={hero.secondaryCtaHref || `#${site.catalogSectionId || 'menu'}`}
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-bg/35 bg-dark/40 hover:bg-bg/10 text-bg px-6 py-3.5 text-sm sm:text-base font-medium backdrop-blur-sm transition-colors"
              >
                <span>{hero.secondaryCtaLabel}</span>
                <ArrowRightIcon className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            )}
          </div>

          {/* Optional Editorial Meta Strip */}
          {Array.isArray(hero.metrics) && hero.metrics.length > 0 && (
            <div className="mt-12 pt-7 border-t border-bg/15 grid grid-cols-3 gap-4 sm:gap-8 max-w-lg">
              {hero.metrics.map((metric) => (
                <div key={metric.label}>
                  <p className="font-display text-xl sm:text-2xl font-semibold text-bg tabular-nums">
                    {metric.value}
                  </p>
                  <p className="text-xs sm:text-sm text-bg/70 mt-1">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
