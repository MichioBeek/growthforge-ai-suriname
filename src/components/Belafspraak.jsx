import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Globe,
  MessageCircle,
  PhoneCall,
} from 'lucide-react'
import { BELAFSPRAAK_API, buildWhatsAppLink } from '../constants.js'

// Call booking (Dec 2026), Calendly-style (Michio 2026-12-17: "more of a calendly look, not the
// Boekmij one"): an info pane, a month calendar, and the free times of the chosen day; a time
// splits into "Volgende", then a short form. Posts to /api/belafspraak (proxied to the lead bot,
// see netlify.toml), which puts the call under "Gepland" in the HQ Werkplek. Days and times come
// from the server, so a taken slot is never offered. If the server cannot be reached the block
// falls back to WhatsApp.

const ERRORS = {
  fields: 'Vul uw naam en de naam van uw zaak in.',
  phone: 'Dit nummer klopt niet. Vul uw WhatsApp-nummer in, bijvoorbeeld 8123456.',
  slot: 'Deze tijd kan niet meer. Kies een andere tijd.',
  taken: 'Deze tijd is net door iemand anders gekozen. Kies een andere tijd.',
  busy: 'Het is nu even druk. Probeer het over een minuut opnieuw.',
}

const MONTHS = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december']
const WEEKDAYS = ['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo']

// Same pattern as KortingForm: tell the Meta pixel, never break the form if it is not there.
function track(event, params) {
  if (typeof window.fbq === 'function') window.fbq('track', event, params)
}

const WA_FALLBACK = buildWhatsAppLink('Hoi, ik wil graag een belafspraak maken.')

const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s)
const plus30 = (t) => {
  const m = +t.slice(0, 2) * 60 + +t.slice(3, 5) + 30
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`
}
const ym = (date) => date.slice(0, 7) // "2026-12"

// The cells of one month, Monday first: null for the blanks before day 1.
function monthCells(key) {
  const [y, m] = key.split('-').map(Number)
  const first = (new Date(Date.UTC(y, m - 1, 1)).getUTCDay() + 6) % 7
  const len = new Date(Date.UTC(y, m, 0)).getUTCDate()
  const cells = Array(first).fill(null)
  for (let d = 1; d <= len; d++) cells.push(`${key}-${String(d).padStart(2, '0')}`)
  return cells
}

const todayYmd = () => new Date(Date.now() - 3 * 3600e3).toISOString().slice(0, 10) // Paramaribo, UTC-3

export default function Belafspraak() {
  const [days, setDays] = useState(null) // null = loading, [] = none / failed
  const [failed, setFailed] = useState(false)
  const [month, setMonth] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [step, setStep] = useState('pick') // pick | details
  const [name, setName] = useState('')
  const [business, setBusiness] = useState('')
  const [phone, setPhone] = useState('')
  const [hp, setHp] = useState('')
  const [state, setState] = useState('idle') // idle | sending | done
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)

  // Only days with at least one free time are bookable; taken times are simply not shown.
  const open = useMemo(() => {
    const map = new Map()
    for (const d of days || []) {
      const free = (d.slots || []).filter((s) => s.free).map((s) => s.time)
      if (free.length) map.set(d.date, { ...d, free })
    }
    return map
  }, [days])
  const months = useMemo(() => [...new Set([...open.keys()].map(ym))].sort(), [open])

  const load = (keep) =>
    fetch(BELAFSPRAAK_API)
      .then((r) => r.json())
      .then((j) => {
        if (!j.ok || !Array.isArray(j.days)) throw new Error('bad')
        setDays(j.days)
        setFailed(false)
        const still = keep && j.days.find((d) => d.date === keep && d.slots.some((s) => s.free))
        const first = j.days.find((d) => d.slots.some((s) => s.free))
        const pick = still ? keep : first?.date || ''
        setDate(pick)
        setMonth(pick ? ym(pick) : '')
      })
      .catch(() => {
        setDays([])
        setFailed(true)
      })

  useEffect(() => {
    load('')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const day = open.get(date)

  async function submit(e) {
    e.preventDefault()
    if (state === 'sending') return
    if (!date || !time) return setError('Kies eerst een dag en een tijd.')
    if (!name.trim() || !business.trim()) return setError(ERRORS.fields)
    if (phone.replace(/\D/g, '').length < 7) return setError(ERRORS.phone)
    setError('')
    setState('sending')
    try {
      const r = await fetch(BELAFSPRAAK_API, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ name, business, phone, date, time, hp, page: window.location.pathname }),
      })
      const j = await r.json().catch(() => ({}))
      if (!r.ok || !j.ok) {
        setError(ERRORS[j.error] || 'Er ging iets mis. Probeer het nog een keer.')
        setState('idle')
        if (j.error === 'taken' || j.error === 'slot') {
          setTime('')
          setStep('pick')
          load(date)
        }
        return
      }
      track('Schedule', { content_name: 'belafspraak' })
      setResult(j)
      setState('done')
    } catch {
      setError('Geen verbinding. Controleer uw internet en probeer het opnieuw.')
      setState('idle')
    }
  }

  const field =
    'w-full rounded-lg border border-ice/20 bg-white px-4 py-3 text-[16px] text-ice placeholder:text-platinum/70 focus:border-ion focus:outline-none focus:ring-2 focus:ring-ion/20'
  const card = 'overflow-hidden rounded-2xl border border-ice/10 bg-white shadow-[0_1px_8px_rgba(20,32,26,0.08)]'

  // ---------- states without the calendar ----------
  if (state === 'done' && result) {
    return (
      <div className={`${card} px-6 py-12 text-center sm:px-10`}>
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-ion text-white">
          <Check className="h-7 w-7" aria-hidden="true" />
        </span>
        <h3 className="mt-5 font-sora text-[24px] font-bold tracking-[-0.02em] text-ice">U bent ingepland</h3>
        <p className="mx-auto mt-2 max-w-sm text-[16px] leading-relaxed text-platinum">Wij bellen u op het nummer dat u gaf.</p>
        <div className="mx-auto mt-6 max-w-sm rounded-xl border border-ice/10 px-5 py-4 text-left">
          <p className="font-sora text-[16px] font-semibold text-ice">Gratis belafspraak met Omzetto</p>
          <p className="mt-2 flex items-center gap-2.5 text-[15px] text-platinum">
            <CalendarDays className="h-4 w-4 flex-none" aria-hidden="true" />
            {result.time}–{plus30(result.time)}, {result.label}
          </p>
          <p className="mt-1.5 flex items-center gap-2.5 text-[15px] text-platinum">
            <Globe className="h-4 w-4 flex-none" aria-hidden="true" />
            Paramaribo-tijd
          </p>
        </div>
        <p className="mx-auto mt-5 max-w-sm text-[14px] leading-relaxed text-platinum">
          Komt het toch niet uit? Kies gewoon een nieuwe tijd met hetzelfde nummer.
        </p>
        <button
          type="button"
          onClick={() => {
            setState('idle')
            setResult(null)
            setTime('')
            setStep('pick')
            load(date)
          }}
          className="mt-4 text-[15px] font-semibold text-ion underline underline-offset-4"
        >
          Andere tijd kiezen
        </button>
      </div>
    )
  }

  if (days === null) {
    return <div className={`${card} h-[520px] animate-pulse !bg-carbon`} aria-label="Tijden laden" />
  }

  if (failed || open.size === 0) {
    return (
      <div className={`${card} px-6 py-10 text-center sm:px-10`}>
        <p className="font-sora text-[20px] font-semibold text-ice">
          {failed ? 'De tijden laden nu niet.' : 'Er zijn nu geen vrije tijden.'}
        </p>
        <p className="mt-2 text-[15px] text-platinum">Stuur ons een WhatsApp, dan spreken wij samen een tijd af.</p>
        <a
          href={WA_FALLBACK}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-ion px-6 py-3.5 text-[16px] font-semibold text-white"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          Stuur ons een WhatsApp
        </a>
      </div>
    )
  }

  // ---------- the booking card ----------
  const mi = months.indexOf(month)
  const [my, mm] = (month || months[0]).split('-').map(Number)
  const today = todayYmd()

  const info = (
    <div className="border-b border-ice/10 px-6 py-6 lg:w-[290px] lg:flex-none lg:border-b-0 lg:border-r lg:py-8">
      {step === 'details' && (
        <button
          type="button"
          onClick={() => {
            setStep('pick')
            setError('')
          }}
          aria-label="Terug naar de kalender"
          className="mb-5 flex h-10 w-10 items-center justify-center rounded-full border border-ice/15 text-ion transition-colors hover:bg-ion/5"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </button>
      )}
      <p className="text-[15px] font-medium text-platinum">Omzetto</p>
      <h3 className="mt-1 font-sora text-[24px] font-bold leading-tight tracking-[-0.02em] text-ice">Gratis belafspraak</h3>
      <ul className="mt-4 space-y-2.5 text-[15px] font-medium text-platinum">
        <li className="flex items-center gap-2.5">
          <Clock className="h-[18px] w-[18px] flex-none" aria-hidden="true" />
          30 min
        </li>
        <li className="flex items-center gap-2.5">
          <PhoneCall className="h-[18px] w-[18px] flex-none" aria-hidden="true" />
          Wij bellen u
        </li>
        {step === 'details' && day && time ? (
          <li className="flex items-start gap-2.5 text-ice">
            <CalendarDays className="mt-0.5 h-[18px] w-[18px] flex-none" aria-hidden="true" />
            <span>
              {time}–{plus30(time)}, {day.label} {my}
            </span>
          </li>
        ) : null}
        <li className="flex items-center gap-2.5">
          <Globe className="h-[18px] w-[18px] flex-none" aria-hidden="true" />
          Paramaribo-tijd
        </li>
      </ul>
      <p className="mt-5 hidden text-[15px] leading-relaxed text-platinum lg:block">
        U vertelt wat er in uw zaak speelt. Wij kijken samen of wij het kunnen oplossen. U hoeft niets voor te bereiden.
      </p>
    </div>
  )

  if (step === 'details') {
    return (
      <form onSubmit={submit} noValidate className={`${card} lg:flex`}>
        {info}
        <div className="flex-1 px-6 py-6 lg:px-8 lg:py-8">
          <p className="font-sora text-[19px] font-bold text-ice">Uw gegevens</p>
          <div className="mt-5 grid gap-4">
            <div>
              <label className="mb-1.5 block text-[14px] font-semibold text-ice" htmlFor="bel-naam">Uw naam</label>
              <input id="bel-naam" className={field} autoComplete="name" value={name} onChange={(e) => { setName(e.target.value); setError('') }} maxLength={60} />
            </div>
            <div>
              <label className="mb-1.5 block text-[14px] font-semibold text-ice" htmlFor="bel-zaak">Naam van uw zaak</label>
              <input id="bel-zaak" className={field} autoComplete="organization" value={business} onChange={(e) => { setBusiness(e.target.value); setError('') }} maxLength={80} />
            </div>
            <div>
              <label className="mb-1.5 block text-[14px] font-semibold text-ice" htmlFor="bel-nummer">Uw WhatsApp-nummer</label>
              <input id="bel-nummer" className={field} placeholder="Bijvoorbeeld 8123456" type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={(e) => { setPhone(e.target.value); setError('') }} maxLength={20} />
              <p className="mt-1.5 text-[13px] text-platinum">Op dit nummer bellen wij u.</p>
            </div>
            {/* honeypot: real visitors never see or fill this */}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} className="hidden" aria-hidden="true" />
          </div>

          {error && (
            <p role="alert" className="mt-4 rounded-lg bg-[#fde8e4] px-4 py-3 text-[15px] text-[#8f2d1f]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={state === 'sending'}
            className="mt-6 w-full rounded-full bg-ion px-7 py-3.5 font-sora text-[16px] font-semibold text-white transition-colors hover:bg-[#0b6a4a] disabled:opacity-60 sm:w-auto"
          >
            {state === 'sending' ? 'Even geduld…' : 'Belafspraak vastzetten'}
          </button>
        </div>
      </form>
    )
  }

  return (
    <div className={`${card} lg:flex`}>
      {info}

      <div className="flex-1 px-5 py-6 sm:px-6 lg:px-8 lg:py-8">
        <p className="font-sora text-[19px] font-bold text-ice">Kies een dag en tijd</p>

        <div className="mt-5 flex flex-col gap-7 md:flex-row">
          {/* month calendar */}
          <div className="md:flex-1">
            <div className="flex items-center justify-center gap-6">
              <button
                type="button"
                aria-label="Vorige maand"
                disabled={mi <= 0}
                onClick={() => setMonth(months[mi - 1])}
                className="flex h-9 w-9 items-center justify-center rounded-full text-ion transition-colors hover:bg-ion/10 disabled:text-platinum/30 disabled:hover:bg-transparent"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <p className="min-w-[150px] text-center text-[16px] font-semibold text-ice">
                {cap(MONTHS[mm - 1])} {my}
              </p>
              <button
                type="button"
                aria-label="Volgende maand"
                disabled={mi >= months.length - 1}
                onClick={() => setMonth(months[mi + 1])}
                className="flex h-9 w-9 items-center justify-center rounded-full text-ion transition-colors hover:bg-ion/10 disabled:text-platinum/30 disabled:hover:bg-transparent"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 grid grid-cols-7 gap-y-1.5 text-center">
              {WEEKDAYS.map((w) => (
                <span key={w} className="pb-2 text-[12px] font-medium uppercase tracking-wide text-platinum">
                  {w}
                </span>
              ))}
              {monthCells(month || months[0]).map((d, i) => {
                if (!d) return <span key={`b${i}`} />
                const can = open.has(d)
                const on = d === date
                return (
                  <div key={d} className="flex justify-center">
                    <button
                      type="button"
                      disabled={!can}
                      aria-pressed={on}
                      aria-label={can ? cap(open.get(d).label) : undefined}
                      onClick={() => {
                        setDate(d)
                        setTime('')
                        setError('')
                      }}
                      className={`relative flex h-11 w-11 items-center justify-center rounded-full text-[15px] transition-colors ${
                        on
                          ? 'bg-ion font-bold text-white'
                          : can
                            ? 'bg-ion/10 font-bold text-ion hover:bg-ion/20'
                            : 'cursor-default text-platinum/45'
                      }`}
                    >
                      {+d.slice(8)}
                      {d === today && (
                        <span className={`absolute bottom-1.5 h-1 w-1 rounded-full ${on ? 'bg-white' : 'bg-platinum/60'}`} />
                      )}
                    </button>
                  </div>
                )
              })}
            </div>
          </div>

          {/* times of the chosen day */}
          {day && (
            <div className="md:w-[210px] md:flex-none">
              <p className="text-[15px] font-medium text-ice">{cap(day.label)}</p>
              <div className="mt-3 grid max-h-[360px] grid-cols-2 gap-2 overflow-y-auto pr-1 md:grid-cols-1" role="radiogroup" aria-label="Tijd">
                {day.free.map((t) =>
                  t === time ? (
                    <div key={t} className="col-span-2 flex gap-2 md:col-span-1">
                      <span className="flex flex-1 items-center justify-center rounded-lg bg-platinum/80 py-3 text-[15px] font-semibold text-white">
                        {t}
                      </span>
                      <button
                        type="button"
                        onClick={() => setStep('details')}
                        className="flex-1 rounded-lg bg-ion py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#0b6a4a]"
                      >
                        Volgende
                      </button>
                    </div>
                  ) : (
                    <button
                      key={t}
                      type="button"
                      role="radio"
                      aria-checked={false}
                      onClick={() => {
                        setTime(t)
                        setError('')
                      }}
                      className="rounded-lg border border-ion/50 py-3 text-[15px] font-semibold text-ion transition-colors hover:border-ion hover:bg-ion/5"
                    >
                      {t}
                    </button>
                  ),
                )}
              </div>
            </div>
          )}
        </div>

        {error && (
          <p role="alert" className="mt-4 rounded-lg bg-[#fde8e4] px-4 py-3 text-[15px] text-[#8f2d1f]">
            {error}
          </p>
        )}
      </div>
    </div>
  )
}
