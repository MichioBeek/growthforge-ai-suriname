import { useEffect, useState } from 'react'
import {
  MessageCircle,
  ArrowUpRight,
  ArrowDown,
  Check,
  ShoppingBag,
  CalendarCheck,
  CalendarDays,
  LayoutDashboard,
  Clock,
  BellRing,
  Star,
  Globe,
} from 'lucide-react'
import Logo from '../components/Logo.jsx'
import Footer from '../components/Footer.jsx'
import Reviews, { StarRating, AVERAGE_RATING } from '../components/Reviews.jsx'
import { LOGO_ITEMS } from '../components/TrustedBy.jsx'
import { REVIEWS } from '../data/reviews.js'
import { buildWhatsAppLink } from '../constants.js'
import GoogleLogo from '../components/GoogleLogo.jsx'
import useReveal from '../lib/useReveal.js'
import Belafspraak from '../components/Belafspraak.jsx'

// Omzetto homepage, "Tijd om uw zaak te upgraden" (Dec 2026). Continues the
// Upgrade-funnel Meta ads (vault: Marketing/Plan - Meta ads Upgrade-funnel):
// owners of running businesses with staff where everything still goes via
// the owner. Entry offer = a free adviesgesprek (the SRD 1000 was dropped 2026-12-17). Websites and the
// booking bot stay for sale to anyone, as a quiet section near the end.
// The $25 korting popup/band is intentionally NOT on this page; /korting
// itself still works.

// The lead bot detects this exact text. Do not change it.
const UPGRADE_TEXT = 'Hoi, ik heb een zaak met personeel en wil mijn zaak upgraden.'
const WA_LINK = buildWhatsAppLink(UPGRADE_TEXT)
const WA_LINK_LOS = buildWhatsAppLink('Hoi, ik wil een website of een WhatsApp boekingsbot.')

// Real count, from the vault (clients with status active or churned, 2026-11-30).
const ZAKEN_COUNT = 17

function WaButton({ children, href = WA_LINK, tone = 'ion', className = '' }) {
  const tones = {
    ion: 'bg-ion text-white hover:bg-[#0b6747]',
    mint: 'bg-plasma text-forest hover:bg-[#5fe4b0]',
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-4 font-sora text-[16px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ion ${tones[tone]} ${className}`}
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      {children}
    </a>
  )
}

// Navbar scrolls away as normal; only the logo stays. Once the page scrolls, a
// small frosted chip with the logo sits in the same top-left spot.
function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <>
    <a
      href="#top"
      aria-hidden={!scrolled}
      tabIndex={scrolled ? 0 : -1}
      onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0 }) }}
      className={`fixed left-3 top-3 z-40 flex items-center gap-2 rounded-full bg-void/80 py-2 pl-2.5 pr-4 shadow-[0_1px_8px_rgba(20,32,26,0.08)] backdrop-blur-md transition-opacity duration-300 sm:left-4 ${
        scrolled ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <Logo bare className="h-6 w-6 text-ion" />
      <span className="font-sora text-[18px] font-bold tracking-[-0.03em] text-ice">omzetto</span>
    </a>
    <header id="top" className="relative z-10" style={{ height: 'var(--nav-h)' }}>
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-5 sm:px-6">
        <a href="/" className="flex items-center gap-2" aria-label="Omzetto, naar de homepage">
          <Logo bare className="h-7 w-7 text-ion" />
          <span className="font-sora text-[21px] font-bold tracking-[-0.03em] text-ice">omzetto</span>
        </a>
        <nav className="flex items-center gap-7">
          {[
            ['Werkwijze', '#werkwijze'],
            ['Ons werk', '#werk'],
            ['Reviews', '#reviews'],
            ['Belafspraak', '#bellen'],
          ].map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="hidden text-[15px] font-medium text-platinum transition-colors hover:text-ice lg:block"
            >
              {label}
            </a>
          ))}
          <a
            href={WA_LINK}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-ice px-5 py-2.5 text-[15px] font-semibold text-void transition-colors hover:bg-ion"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp
          </a>
        </nav>
      </div>
    </header>
    </>
  )
}

const HERO_SECONDARY =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-ice/15 bg-white/70 px-3 py-[15px] font-sora text-[14px] font-semibold text-ice transition-colors hover:border-ion hover:text-ion focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ion sm:px-6 sm:text-[15px]'

// Hero = one screen minus the navbar. Type sizes follow the viewport HEIGHT
// as well as the width (min of vw/svh), so a short laptop screen (1000x531)
// still shows the whole hero above the fold.
function Hero() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ height: 'calc(100svh - var(--nav-h))', minHeight: '440px' }}
    >
      <svg
        viewBox="0 0 72 72"
        aria-hidden="true"
        className="ring-ambient pointer-events-none absolute -right-20 top-[1%] h-[300px] w-[300px] opacity-[0.16] md:-right-24 md:top-[8%] md:h-[min(66svh,580px)] md:w-[min(66svh,580px)] md:opacity-[0.13]"
      >
        <g transform="translate(4,6)">
          <path d="M 32 4 A 28 28 0 1 0 59.5 36" fill="none" stroke="#0e7a55" strokeWidth="6" strokeLinecap="round" />
          <path d="M 47 10 L 63 4 L 60 21" fill="none" stroke="#0e7a55" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>

      <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-center px-5 pb-[4svh] sm:px-6">
        <h1
          className="hero-enter font-sora font-bold text-ice"
          style={{
            '--d': '0.05s',
            fontSize: 'clamp(38px, min(10.4vw, 12.6svh), 124px)',
            lineHeight: 1.0,
            letterSpacing: '-0.045em',
          }}
        >
          Tijd om uw zaak
          <br />
          te <span className="text-ion">upgraden.</span>
        </h1>
        <p
          className="hero-enter max-w-[34rem] text-platinum"
          style={{
            '--d': '0.18s',
            marginTop: 'clamp(16px, 3.6svh, 34px)',
            fontSize: 'clamp(17px, min(4.6vw, 3.1svh), 21px)',
            lineHeight: 1.5,
          }}
        >
          Uw zaak draait, maar alles loopt nog via u. Wij zetten uw bestellingen, personeel en
          betalingen in één systeem.
        </p>
        <div
          className="hero-enter flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3"
          style={{ '--d': '0.3s', marginTop: 'clamp(20px, 4.6svh, 44px)' }}
        >
          <WaButton className="w-full sm:w-auto">Stuur ons een WhatsApp</WaButton>
          <div className="grid grid-cols-2 gap-2.5 sm:flex sm:gap-3">
            <a href="#reviews" className={HERO_SECONDARY}>
              <GoogleLogo className="h-[18px] w-[18px] shrink-0" />
              {AVERAGE_RATING.toFixed(1).replace('.', ',')} op Google
            </a>
            <a href="#werk" className={HERO_SECONDARY}>
              Bekijk ons werk
            </a>
          </div>
        </div>
        <p
          className="hero-enter text-[14px] leading-snug text-platinum"
          style={{ '--d': '0.4s', marginTop: 'clamp(12px, 2.4svh, 20px)' }}
        >
          Voor zaken met 3 of meer mensen in dienst.
        </p>
      </div>
    </section>
  )
}

// Static logo row + one honest sentence. No marquee, no counter.
function Klanten() {
  return (
    <section className="border-y border-ice/10 bg-white/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-9 sm:px-6 lg:flex-row lg:justify-between lg:gap-10">
        <p className="max-w-[17rem] text-center text-[16px] leading-snug text-ice lg:text-left">
          Wij bouwden al voor {ZAKEN_COUNT} zaken in Suriname.
        </p>
        <ul className="grid grid-cols-4 items-center justify-items-center gap-x-6 gap-y-5 sm:flex sm:flex-wrap sm:justify-center sm:gap-x-10 lg:flex-nowrap lg:gap-x-9">
          {LOGO_ITEMS.map((item) => (
            <li key={item.label}>
              <img
                src={item.logo}
                alt={item.label}
                width={item.w}
                height={item.h}
                loading="lazy"
                className="h-9 w-auto max-w-[84px] object-contain opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0 sm:h-10 sm:max-w-[110px]"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const STRIP_NAMES = ['Raimil George', 'Sen Studios', 'Jenerino Homoet']

function ReviewStrip() {
  const quotes = STRIP_NAMES.map((n) => REVIEWS.find((r) => r.name === n)).filter(Boolean)
  return (
    <section className="mx-auto max-w-6xl px-5 pt-10 sm:px-6 md:pt-12">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-10">
        <div className="shrink-0 lg:w-[11.5rem]">
          <StarRating rating={Math.round(AVERAGE_RATING)} />
          <p className="mt-2 text-[14px] leading-snug text-platinum">
            {AVERAGE_RATING.toFixed(1).replace('.', ',')} uit {REVIEWS.length} reviews op Google
          </p>
          <a
            href="#reviews"
            className="mt-2 inline-flex items-center gap-1 text-[14px] font-semibold text-ion hover:text-ice"
          >
            Meer reviews
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
        <div className="grid flex-1 grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
          {quotes.map((r, i) => (
            <figure key={r.name} className={`border-l-2 border-ion/30 pl-4 ${i === 2 ? 'hidden lg:block' : ''}`}>
              <blockquote className="text-[15px] leading-relaxed text-ice">“{r.quote}”</blockquote>
              <figcaption className="mt-2 text-[13px] text-platinum">
                {r.name === r.business ? r.name : `${r.name}, ${r.business}`}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

// The messages from the T1 ad, so the page picks up where the video stopped.
const BERICHTEN = [
  { van: 'Chauffeur', tekst: 'Baas, waar moet ik vandaag heen?', tijd: '20:41' },
  { van: 'Klant', tekst: 'Is mijn bestelling klaar?', tijd: '20:47' },
  { van: 'Klant', tekst: 'Ik heb betaald, ziet u het?', tijd: '20:52' },
  { van: 'Personeel', tekst: 'Mag ik morgen vrij?', tijd: '21:03' },
]

const MET_DE_HAND = [
  'Bestellingen schrijft u over van WhatsApp naar een schrift.',
  'U belt zelf na wie al betaald heeft.',
  'De uren van uw personeel staan op papier.',
  'Elke WhatsApp beantwoordt u zelf, ook om 9 uur in de avond.',
]

function Herkenning() {
  const ref = useReveal()
  return (
    <section ref={ref} className="mx-auto max-w-6xl px-5 pb-20 pt-24 sm:px-6 md:pb-28 md:pt-32">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <h2 className="reveal font-sora text-[32px] font-bold leading-[1.08] tracking-[-0.035em] text-ice md:text-[46px]">
            Alles loopt nog via u?
          </h2>
          <p className="reveal mt-5 max-w-xl text-[17px] leading-relaxed text-platinum" style={{ '--d': '0.06s' }}>
            Uw zaak is gegroeid. U heeft personeel en vaste klanten. Maar het werk achter de
            schermen gaat nog net als in het begin.
          </p>
          <ul className="mt-8 space-y-3.5">
            {MET_DE_HAND.map((t, i) => (
              <li
                key={t}
                className="reveal flex items-start gap-3 text-[17px] leading-snug text-ice"
                style={{ '--d': `${0.1 + i * 0.06}s` }}
              >
                <span className="mt-[3px] flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ion/10 text-ion">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                </span>
                {t}
              </li>
            ))}
          </ul>
          <p className="reveal mt-8 max-w-xl text-[17px] leading-relaxed text-platinum" style={{ '--d': '0.4s' }}>
            Dat kost u elke dag uren. En als u een dag niet kan, blijft het werk liggen. Dit kan
            allemaal automatisch.
          </p>
        </div>

        {/* Phone-style card: the evening messages still landing on the owner */}
        <div className="reveal mx-auto w-full max-w-[400px]" style={{ '--d': '0.1s' }}>
          <div className="rounded-[2.25rem] bg-forest p-3 shadow-[0_30px_60px_-30px_rgba(13,31,24,0.55)]">
            <div className="rounded-[1.7rem] bg-[#12291f] px-4 pb-5 pt-4">
              <div className="flex items-center justify-between px-1 text-[12px] text-[#9db8ac]">
                <span>Uw telefoon</span>
                <span>21:03</span>
              </div>
              <div className="mt-4 space-y-2.5">
                {BERICHTEN.map((b, i) => (
                  <div
                    key={b.tekst}
                    className="reveal max-w-[88%] rounded-2xl rounded-tl-md bg-white px-3.5 py-2.5"
                    style={{ '--d': `${0.25 + i * 0.18}s` }}
                  >
                    <p className="text-[12px] font-semibold text-ion">{b.van}</p>
                    <p className="text-[15px] leading-snug text-ice">{b.tekst}</p>
                    <p className="mt-0.5 text-right text-[11px] text-platinum">{b.tijd}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Only services we have really built (vault: SOP - Client Build Playbooks).
// Betalingsherinneringen = our own HQ dunning ladder (built 2026-10-03).
const DIENSTEN = [
  {
    icon: ShoppingBag,
    naam: 'WhatsApp-bot voor bestellingen',
    tekst: 'Neemt bestellingen aan via WhatsApp, met de juiste prijzen, en zet ze meteen in uw systeem.',
  },
  {
    icon: CalendarCheck,
    naam: 'WhatsApp-bot voor afspraken',
    tekst: 'Klanten maken zelf een afspraak via WhatsApp, ook als u aan het werk bent.',
  },
  {
    icon: CalendarDays,
    naam: 'Online boeken',
    tekst: 'Klanten kiezen online een tijd en een medewerker. De afspraak staat meteen in de agenda.',
  },
  {
    icon: LayoutDashboard,
    naam: 'Eigenaarspaneel',
    tekst: "Al uw bestellingen op één scherm. U past zelf uw menu, prijzen en foto's aan.",
  },
  {
    icon: Clock,
    naam: 'Personeel inklokken',
    tekst: 'Uw personeel klokt in op de werkplek. U ziet wie er was, waar en hoe lang.',
  },
  {
    icon: BellRing,
    naam: 'Betalingsherinneringen',
    tekst: 'Klanten krijgen vanzelf een herinnering via WhatsApp als er nog iets open staat.',
  },
  {
    icon: Star,
    naam: 'Google reviews',
    tekst: 'Na elke afspraak krijgt de klant vanzelf de vraag om een review achter te laten.',
  },
  {
    icon: Globe,
    naam: 'Website',
    tekst: 'Een eigen website waar klanten zien wat u doet en u meteen via WhatsApp bereiken.',
  },
]

function Diensten() {
  const ref = useReveal()
  return (
    <section id="diensten" ref={ref} className="mx-auto max-w-6xl scroll-mt-6 px-5 pb-20 sm:px-6 md:pb-28">
      <div className="reveal max-w-2xl">
        <h2 className="font-sora text-[32px] font-bold leading-[1.08] tracking-[-0.035em] text-ice md:text-[46px]">
          Wat wij voor uw zaak bouwen
        </h2>
        <p className="mt-4 text-[17px] leading-relaxed text-platinum">
          U kiest wat uw zaak nodig heeft. In het adviesgesprek kijken wij samen wat eerst moet.
        </p>
      </div>
      <ul className="mt-10 grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-4 md:mt-12">
        {DIENSTEN.map(({ icon: Icon, naam, tekst }, i) => (
          <li
            key={naam}
            className="reveal flex gap-4 border-t border-ice/10 py-6 lg:flex-col lg:gap-0 lg:pb-8"
            style={{ '--d': `${(i % 4) * 0.06}s` }}
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-ion/10 text-ion">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="lg:mt-5">
              <h3 className="font-sora text-[18px] font-semibold leading-snug tracking-[-0.01em] text-ice">{naam}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-platinum">{tekst}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

const STAPPEN = [
  {
    titel: 'Adviesgesprek',
    tekst: 'Wij komen bij u op de zaak en kijken een uur hoe alles loopt, van bestelling tot betaling.',
    extra: 'Dit gesprek is gratis.',
  },
  {
    titel: 'Plan op papier',
    tekst:
      'Binnen 2 dagen heeft u een plan: wat wij automatiseren, wat het kost en wat het u oplevert. Wij lopen het samen met u door.',
  },
  {
    titel: 'Wij bouwen het',
    tekst: 'Wij beginnen met wat u nu de meeste tijd kost. U test het eerst in uw eigen zaak.',
  },
  {
    titel: 'Elke maand',
    tekst:
      'Het systeem blijft draaien voor een vast bedrag per maand. Wij helpen als er iets is en kijken met u naar de volgende stap.',
  },
]

function Werkwijze() {
  const ref = useReveal()
  return (
    <section id="werkwijze" ref={ref} className="scroll-mt-6 bg-carbon/70 px-5 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="reveal max-w-2xl">
          <h2 className="font-sora text-[32px] font-bold leading-[1.08] tracking-[-0.035em] text-ice md:text-[46px]">
            Zo gaan wij te werk
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-platinum">
            Het begint met een gesprek bij u op de zaak. Daarna weet u precies wat er kan en wat
            het kost.
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {STAPPEN.map((s, i) => {
            const eerste = i === 0
            return (
              <li
                key={s.titel}
                className={`reveal flex flex-col rounded-[1.75rem] p-7 ${
                  eerste ? 'bg-forest' : 'border border-ice/10 bg-void'
                }`}
                style={{ '--d': `${i * 0.08}s` }}
              >
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full font-sora text-[15px] font-bold ${
                    eerste ? 'bg-plasma text-forest' : 'bg-ion/10 text-ion'
                  }`}
                >
                  {i + 1}
                </span>
                <h3
                  className={`mt-5 font-sora text-[21px] font-bold tracking-[-0.02em] ${
                    eerste ? 'text-void' : 'text-ice'
                  }`}
                >
                  {s.titel}
                </h3>
                <p className={`mt-2.5 text-[16px] leading-relaxed ${eerste ? 'text-[#c4d6cd]' : 'text-platinum'}`}>
                  {s.tekst}
                </p>
                {s.extra && (
                  <p className="mt-5 border-t border-white/15 pt-4 text-[15px] leading-snug text-plasma">
                    {s.extra}
                  </p>
                )}
              </li>
            )
          })}
        </ol>

        <div className="reveal mt-10 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-6">
          <WaButton>Plan een adviesgesprek</WaButton>
          <p className="text-[14px] text-platinum">Wij komen bij u langs, of wij spreken af in een café.</p>
        </div>
      </div>
    </section>
  )
}

// Real client work only. Videos = the client clips from the Omzetto TikTok
// (public/videos), screenshots = the live client sites (public/work): SPF and
// R Flow taken 2026-11-30, Hoezoo and Mel's Handwerk 2026-12-16.
const VIDEOS = [
  { src: '/videos/spfcatering.mp4', naam: 'SPF Catering', wat: 'Bestellen via de website en via WhatsApp' },
  { src: '/videos/squadcuts.mp4', naam: 'Squad Cuts', wat: 'Afspraken maken via WhatsApp' },
  { src: '/videos/quietconfidence.mp4', naam: 'Quiet Confidence', wat: 'Website met online boeken' },
]

const SITES = [
  {
    img: '/work/spf-catering.webp',
    naam: 'SPF Catering',
    wat: 'Bestelsite met een eigen paneel, waar de eigenaar alle bestellingen op één scherm ziet.',
    url: 'https://akirastraat.com',
    host: 'akirastraat.com',
  },
  {
    img: '/work/hoezoo.webp',
    naam: 'Hoezoo',
    wat: 'Webshop voor telefoonhoesjes, waar klanten hun hoesje kiezen en meteen bestellen.',
    url: 'https://hoezoo.com',
    host: 'hoezoo.com',
  },
  {
    img: '/work/mels-handwerk.webp',
    naam: "Mel's Handwerk",
    wat: 'Webshop voor handgemaakte kleding, waar klanten hun maat kiezen en online betalen.',
    url: 'https://melshandwerk.com',
    host: 'melshandwerk.com',
  },
  {
    img: '/work/r-flow.webp',
    naam: 'R Flow Plumbing',
    wat: 'Website voor een loodgietersbedrijf, waar klanten meteen via WhatsApp een offerte vragen.',
    url: 'https://rflowplumbing.com',
    host: 'rflowplumbing.com',
  },
]

// Shown only after "Meer werk bekijken", so the section stays short.
const MEER_SITES = [
  {
    img: '/work/ls-constructie.webp',
    naam: 'LS Constructie',
    wat: 'Website voor een las- en constructiebedrijf, waar klanten via WhatsApp een offerte vragen.',
    url: 'https://lsconstructienv.com',
    host: 'lsconstructienv.com',
  },
  {
    img: '/work/quiet-confidence.webp',
    naam: 'Quiet Confidence',
    wat: 'Website voor een barbershop, waar klanten zelf online hun afspraak boeken.',
    url: 'https://quiteconfidence.net',
    host: 'quiteconfidence.net',
  },
  {
    img: '/work/cassies-taxi.webp',
    naam: "Cassie's Taxie",
    wat: 'Website voor een taxibedrijf, waar klanten via WhatsApp of telefoon een rit regelen.',
    url: 'https://cassiestaxi.com',
    host: 'cassiestaxi.com',
  },
]

function SiteCard({ s, i = 0, reveal = true }) {
  return (
    <figure className={`${reveal ? 'reveal ' : ''}min-w-0`} style={{ '--d': `${i * 0.08}s` }}>
      <a
        href={s.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group block overflow-hidden rounded-[1.25rem] border border-ice/10 bg-white shadow-[0_18px_40px_-28px_rgba(13,31,24,0.5)]"
      >
        <div className="border-b border-ice/10 bg-carbon px-4 py-2.5">
          <span className="block truncate text-[12px] text-platinum">{s.host}</span>
        </div>
        <img
          src={s.img}
          alt={`Website van ${s.naam}`}
          width={1440}
          height={810}
          loading="lazy"
          className="block aspect-[16/9] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </a>
      <figcaption className="mt-4">
        <p className="font-sora text-[17px] font-semibold text-ice">{s.naam}</p>
        <p className="mt-1 text-[15px] leading-relaxed text-platinum">{s.wat}</p>
        <a
          href={s.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center gap-1 text-[14px] font-semibold text-ion hover:text-ice"
        >
          Bekijk de site
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </figcaption>
    </figure>
  )
}

function OnsWerk() {
  const ref = useReveal()
  const [meer, setMeer] = useState(false)

  // Mobile: compact tiles without inline controls; tapping one plays it
  // fullscreen (webkitEnterFullscreen = iOS Safari). sm+: inline controls.
  const expand = (e) => {
    if (window.matchMedia('(min-width: 640px)').matches) return
    const video = e.currentTarget.querySelector('video')
    if (!video) return
    video.play()
    if (video.webkitEnterFullscreen) video.webkitEnterFullscreen()
    else video.requestFullscreen?.()
  }

  return (
    <section id="werk" ref={ref} className="scroll-mt-6 px-5 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="reveal max-w-2xl">
          <h2 className="font-sora text-[32px] font-bold leading-[1.08] tracking-[-0.035em] text-ice md:text-[46px]">
            Wat wij al bouwden
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-platinum">
            Dit draait nu bij zaken in Suriname. Tik op een video om te kijken.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-6 md:mt-12">
          {VIDEOS.map((v, i) => (
            <figure key={v.src} className="reveal min-w-0" style={{ '--d': `${i * 0.08}s` }}>
              <div
                onClick={expand}
                className="relative cursor-pointer overflow-hidden rounded-2xl bg-forest sm:cursor-auto sm:rounded-[1.75rem]"
                style={{ aspectRatio: '9 / 16' }}
              >
                <video
                  src={`${v.src}#t=0.1`}
                  playsInline
                  preload="metadata"
                  controls={false}
                  aria-label={`Video: ${v.naam}, ${v.wat}`}
                  className="pointer-events-none h-full w-full object-cover sm:pointer-events-auto"
                  ref={(el) => {
                    if (el) el.controls = window.matchMedia('(min-width: 640px)').matches
                  }}
                />
                <span className="absolute inset-0 flex items-center justify-center sm:hidden" aria-hidden="true">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-black/45 backdrop-blur-sm">
                    <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5 fill-white">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </span>
              </div>
              <figcaption className="mt-3 text-[12px] leading-snug sm:text-[15px]">
                <span className="block font-semibold text-ice">{v.naam}</span>
                <span className="mt-0.5 hidden text-platinum sm:block">{v.wat}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-x-6 md:gap-y-12">
          {SITES.map((s, i) => (
            <SiteCard key={s.url} s={s} i={i} />
          ))}
          {meer && MEER_SITES.map((s) => <SiteCard key={s.url} s={s} reveal={false} />)}
        </div>

        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => setMeer((v) => !v)}
            aria-expanded={meer}
            className="group inline-flex items-center gap-3 rounded-full bg-ion px-7 py-4 font-sora text-[17px] font-semibold text-white shadow-[0_14px_30px_-14px_rgba(12,111,78,0.8)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            {meer ? 'Minder tonen' : `Bekijk nog ${MEER_SITES.length} websites`}
            <span className="grid h-7 w-7 place-items-center rounded-full bg-white/20">
              <ArrowDown className={`h-4 w-4 transition-transform ${meer ? 'rotate-180' : 'group-hover:translate-y-0.5'}`} aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>
    </section>
  )
}

// Track 1: fixed-price products, for sale to anyone. Kept quiet on purpose.
// No prices on the site (Michio 2026-12-03): the price comes in the call.
function LosseProducten() {
  const ref = useReveal()
  return (
    <section ref={ref} className="px-5 pb-20 sm:px-6 md:pb-28">
      <div className="reveal mx-auto max-w-6xl rounded-[2rem] border border-ice/10 p-7 md:p-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-12">
          <div>
            <h2 className="font-sora text-[24px] font-bold leading-tight tracking-[-0.025em] text-ice md:text-[28px]">
              Alleen een website of een boekingsbot?
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-platinum">
              Die verkopen wij ook los, aan elke zaak, voor een vaste prijs.
            </p>
            <a
              href={WA_LINK_LOS}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-ion hover:text-ice"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Vraag het via WhatsApp
            </a>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-[1.5rem] bg-carbon p-6">
              <h3 className="font-sora text-[18px] font-semibold text-ice">Website</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-platinum">
                Van een paar pagina's tot volledig maatwerk. Wij kijken samen wat bij uw zaak past.
              </p>
            </div>
            <div className="rounded-[1.5rem] bg-carbon p-6">
              <h3 className="font-sora text-[18px] font-semibold text-ice">WhatsApp boekingsbot</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-platinum">
                Klanten maken zelf een afspraak via WhatsApp, ook als u druk bent. U betaalt de rest pas
                als het werkt.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// Call booking: the visitor picks the moment, Omzetto calls. Calendly-style card (2026-12-17).
function Bellen() {
  const ref = useReveal()
  return (
    <section id="bellen" ref={ref} className="scroll-mt-6 px-5 pb-20 sm:px-6 md:pb-28">
      <div className="mx-auto max-w-5xl">
        <div className="reveal max-w-2xl">
          <h2 className="font-sora text-[32px] font-bold leading-[1.08] tracking-[-0.035em] text-ice md:text-[44px]">
            Liever even bellen?
          </h2>
          <p className="mt-5 text-[17px] leading-relaxed text-platinum">
            Kies zelf een dag en een tijd. Wij bellen u op dat moment en bespreken samen wat er in uw zaak beter kan.
            Het gesprek is gratis, maandag tot en met zaterdag van 9 tot 5 uur.
          </p>
        </div>
        <div className="reveal mt-10 min-w-0" style={{ '--d': '0.08s' }}>
          <Belafspraak />
        </div>
      </div>
    </section>
  )
}

function SlotCTA() {
  const ref = useReveal()
  return (
    <section ref={ref} className="px-5 pb-24 sm:px-6 md:pb-32">
      <div className="reveal mx-auto max-w-6xl rounded-[2.5rem] bg-forest px-7 py-14 text-center md:px-12 md:py-20">
        <h2 className="mx-auto max-w-3xl font-sora text-[32px] font-bold leading-[1.08] tracking-[-0.035em] text-void md:text-[50px]">
          Tijd om uw zaak te upgraden?
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-[17px] leading-relaxed text-[#b3cabf]">
          Stuur ons een WhatsApp. Wij stellen u een paar korte vragen en bellen u daarna om een dag
          te kiezen voor het adviesgesprek.
        </p>
        <div className="mt-9 flex justify-center">
          <WaButton tone="mint">Stuur ons een WhatsApp</WaButton>
        </div>
        <a href="#bellen" className="mt-5 inline-block text-[15px] font-semibold text-plasma underline underline-offset-4">
          Of kies zelf een tijd voor een belafspraak
        </a>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <div className="omz-home relative overflow-x-clip bg-void">
      <Nav />
      <Hero />
      <Klanten />
      <ReviewStrip />
      <Herkenning />
      <Diensten />
      <Werkwijze />
      <OnsWerk />
      <Reviews />
      <LosseProducten />
      <Bellen />
      <SlotCTA />
      <Footer />
    </div>
  )
}
