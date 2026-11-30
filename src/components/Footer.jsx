import { Link } from 'react-router-dom'
import { Mail, MessageCircle } from 'lucide-react'
import { CONTACT_EMAIL, WHATSAPP_LINK, WHATSAPP_NUMBER } from '../constants.js'
import Logo from './Logo.jsx'

const NAV_LINKS = [
  { label: 'Werkwijze', href: '/#werkwijze' },
  { label: 'Ons werk', href: '/#werk' },
  { label: 'Reviews', href: '/#reviews' },
]

const LEGAL_LINKS = [
  { label: 'Privacy', href: '/privacy' },
  { label: 'Voorwaarden', href: '/voorwaarden' },
]

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden rounded-t-[4rem] bg-void px-6 pb-8 pt-20 md:px-12 md:pt-24"
    >
      <div
        className="circuit-grid pointer-events-none absolute inset-0 opacity-[0.05]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.4fr_1fr_1fr] md:gap-8">
          <div>
            <div className="flex items-center gap-3">
              <Logo className="h-9 w-9 rounded-[12px]" />
              <span className="font-sora text-2xl font-bold tracking-[-0.02em] text-ice">
                omzetto
              </span>
            </div>
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-platinum opacity-90">
              Wij automatiseren hoe uw zaak loopt: bestellingen, personeel en betalingen. Voor
              zaken in Suriname.
            </p>
          </div>

          <div>
            <h4 className="font-sora text-[14px] font-semibold text-platinum">
              Pagina
            </h4>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="link-lift text-[15px] text-ice opacity-95">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-sora text-[14px] font-semibold text-platinum">
              Contact
            </h4>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-2 text-[15px] text-ice transition-colors hover:text-ion"
                >
                  <Mail className="h-4 w-4 text-platinum" aria-hidden="true" />
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-[15px] text-ice transition-colors hover:text-ion"
                >
                  <MessageCircle className="h-4 w-4 text-platinum" aria-hidden="true" />
                  {WHATSAPP_NUMBER}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse items-center justify-between gap-4 border-t border-platinum/10 pt-6 md:flex-row">
          <span className="text-[13px] text-platinum opacity-90">
            © {new Date().getFullYear()} Omzetto. Alle rechten voorbehouden.
          </span>
          <div className="flex items-center gap-6">
            {LEGAL_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="link-lift text-[13px] text-platinum opacity-90"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
