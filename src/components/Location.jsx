import {
  ClockIcon,
  ExternalLinkIcon,
  MapPinIcon,
  PhoneIcon,
} from './Icons'
import Reveal from './Reveal'

export default function Location({ site }) {
  const loc = site.location || {}
  const hoursList = Array.isArray(site.hours)
    ? site.hours
    : site.hours
      ? [site.hours]
      : []
  const telHref = `tel:+${String(site.whatsappNumber || '').replace(/\D/g, '')}`

  return (
    <section
      id={loc.sectionId || 'ubicacion'}
      className="py-20 md:py-28 bg-surface/55 border-t border-border"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Address, Hours, Phone & Directions CTA */}
          <Reveal className="lg:col-span-5">
            {loc.eyebrow && (
              <span className="inline-block uppercase tracking-[0.18em] text-xs font-semibold text-badge">
                {loc.eyebrow}
              </span>
            )}
            <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl text-dark">
              {loc.title || 'Ubicación y horarios'}
            </h2>
            {loc.subtitle && (
              <p className="mt-3 text-muted text-base leading-relaxed">
                {loc.subtitle}
              </p>
            )}

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-3.5">
                <span className="w-10 h-10 rounded-full bg-bg border border-border flex items-center justify-center text-accent shrink-0">
                  <MapPinIcon className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] font-semibold text-muted">
                    {loc.addressLabel || 'Dirección'}
                  </p>
                  <p className="mt-1 text-base font-medium text-dark">
                    {site.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="w-10 h-10 rounded-full bg-bg border border-border flex items-center justify-center text-accent shrink-0">
                  <ClockIcon className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] font-semibold text-muted">
                    {loc.hoursLabel || 'Horarios de atención'}
                  </p>
                  {hoursList.map((line, i) => (
                    <p
                      key={line}
                      className={
                        i === 0
                          ? 'mt-1 text-base font-medium text-dark tabular-nums'
                          : 'text-sm text-muted tabular-nums mt-0.5'
                      }
                    >
                      {line}
                    </p>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="w-10 h-10 rounded-full bg-bg border border-border flex items-center justify-center text-accent shrink-0">
                  <PhoneIcon className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] font-semibold text-muted">
                    {loc.phoneLabel || 'Teléfono & WhatsApp'}
                  </p>
                  <a
                    href={telHref}
                    className="mt-1 inline-block text-base font-medium text-dark hover:text-accent transition-colors tabular-nums"
                  >
                    {site.phoneDisplay || `+${site.whatsappNumber}`}
                  </a>
                </div>
              </div>
            </div>

            {site.mapsUrl && (
              <div className="mt-9">
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-dark hover:bg-accent text-bg px-6 py-3.5 text-sm font-medium transition-colors"
                >
                  <span>{loc.mapsCtaLabel || 'Cómo llegar en Google Maps'}</span>
                  <ExternalLinkIcon className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5" />
                </a>
              </div>
            )}
          </Reveal>

          {/* Right Column: Rounded Google Maps Embed */}
          <Reveal delay={100} className="lg:col-span-7">
            <div className="rounded-2xl overflow-hidden border border-border bg-bg h-[340px] sm:h-[420px]">
              <iframe
                title={`Mapa de ubicación de ${site.name} en ${site.address}`}
                src={site.mapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
