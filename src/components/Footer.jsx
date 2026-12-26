import { getWhatsAppLink } from '../utils/whatsapp'
import { DynamicIcon } from './Icons'

export default function Footer({ site }) {
  const year = new Date().getFullYear()
  const footer = site.footer || {}
  const whatsappUrl = getWhatsAppLink(site.whatsappNumber, site.defaultMessage)
  const heroHref = `#${site.hero?.sectionId || 'inicio'}`

  return (
    <footer className="bg-dark text-bg">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 md:py-16">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-bg/12">
          <div>
            <a
              href={heroHref}
              className="inline-flex items-center gap-2.5 text-bg"
            >
              <span className="w-8 h-8 rounded-full border border-bg/20 bg-bg/5 flex items-center justify-center text-accent">
                <DynamicIcon name={site.brandIcon} className="w-4 h-4" />
              </span>
              <span className="font-display text-2xl font-bold tracking-[0.06em]">
                {site.shortName || site.name}
              </span>
            </a>
            {footer.description && (
              <p className="mt-3 text-sm text-bg/65 max-w-sm leading-relaxed">
                {footer.description}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-bg/75">
            {(footer.links || []).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-bg transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {(footer.socials || []).map((social) => {
              const href =
                social.platform === 'whatsapp'
                  ? whatsappUrl
                  : social.url
              if (!href) return null

              return (
                <a
                  key={social.platform}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} de ${site.name}`}
                  className="w-10 h-10 rounded-full border border-bg/15 flex items-center justify-center text-bg/80 hover:border-accent hover:bg-accent hover:text-bg transition-colors"
                >
                  <DynamicIcon name={social.platform} className="w-4 h-4" />
                </a>
              )
            })}
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-bg/55">
          <p>
            © {year} {site.name}. {footer.rightsText || 'Todos los derechos reservados.'}
          </p>
          <p>
            {footer.creditPrefix || 'Diseñado por'}{' '}
            {footer.creditUrl ? (
              <a
                href={footer.creditUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-bg/30 hover:text-bg transition-colors"
              >
                {footer.creditName}
              </a>
            ) : (
              <span>{footer.creditName}</span>
            )}
          </p>
        </div>
      </div>
    </footer>
  )
}
