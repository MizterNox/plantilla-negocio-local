import { getWhatsAppLink } from '../utils/whatsapp'
import { WhatsAppIcon } from './Icons'

export default function WhatsAppFloat({ site }) {
  const whatsappUrl = getWhatsAppLink(site.whatsappNumber, site.defaultMessage)
  const tooltip = site.whatsappFloat?.tooltip || 'Pide por WhatsApp'
  const ariaLabel = site.whatsappFloat?.ariaLabel || tooltip

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 group">
      {/* Discreet Desktop Tooltip */}
      <span
        role="tooltip"
        className="hidden md:inline-flex items-center rounded-full bg-dark text-bg border border-bg/15 px-3.5 py-2 text-xs font-medium opacity-0 translate-x-2 pointer-events-none transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0"
      >
        {tooltip}
      </span>

      {/* Circular Button with Faint Ping Ring */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className="relative inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent hover:bg-accent-hover text-bg transition-colors shadow-sm"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-accent/40 animate-ping"
          style={{ animationDuration: '2.6s' }}
        />
        <WhatsAppIcon className="relative z-10 w-6 h-6" />
      </a>
    </div>
  )
}
