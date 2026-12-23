// Scroll feel of the homepage (2026-12-23). The hero is left alone on purpose.
// Without JS, or with "reduce motion" on, the page is simply complete and still.
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const one = (s, r = document) => r.querySelector(s)
const all = (s, r = document) => [...r.querySelectorAll(s)]
const topH = () => one('.top').offsetHeight

// Split a line of text into words that can move on their own.
function words(el, clip) {
  const parts = el.textContent.trim().split(/\s+/)
  el.textContent = ''
  return parts.map((w, i) => {
    const out = document.createElement('span')
    const inn = document.createElement('span')
    if (clip) out.className = 'wclip'
    inn.className = 'win'
    inn.textContent = w
    out.append(inn)
    el.append(out)
    if (i < parts.length - 1) el.append(' ')
    return inn
  })
}

if (!calm) {
  gsap.registerPlugin(ScrollTrigger)
  ScrollTrigger.config({ ignoreMobileResize: true })

  // 1. Weight: a soft glide with the mouse wheel. Phones keep their own native scroll.
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.documentElement.style.scrollBehavior = 'auto'
    const lenis = new Lenis({ lerp: 0.1 })
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add((t) => lenis.raf(t * 1000))
    gsap.ticker.lagSmoothing(0)
    all('a[href^="#"]').forEach((a) =>
      a.addEventListener('click', (e) => {
        const id = a.getAttribute('href')
        const el = id === '#top' ? null : one(id)
        if (id !== '#top' && !el) return
        e.preventDefault()
        lenis.scrollTo(el || 0, { offset: el ? -topH() : 0, duration: 1.2 })
      }),
    )
  }

  // 2. Headings come up out of the line, word by word.
  all('.big-h').forEach((h) => {
    h.classList.remove('reveal')
    const lines = all(':scope > span', h)
    const w = lines.length ? lines.flatMap((l) => words(l, true)) : words(h, true)
    gsap.from(w, {
      yPercent: 115,
      duration: 1,
      ease: 'power4.out',
      stagger: 0.07,
      scrollTrigger: { trigger: h, start: 'top 88%', once: true },
    })
  })

  // 3. Client panels: the one behind sinks back and darkens while the next slides over it.
  const cases = all('.case')
  const docked = () => 'top ' + (topH() + 14)
  cases.forEach((c, i) => {
    const next = cases[i + 1]
    if (next) {
      gsap.to(c, {
        scale: 0.93,
        y: -11,
        '--dim': 0.6,
        ease: 'none',
        transformOrigin: '50% 0%',
        scrollTrigger: { trigger: next, start: 'top bottom', end: docked, scrub: true, invalidateOnRefresh: true },
      })
    }
    gsap.fromTo(one('.bg', c), { yPercent: -7 }, {
      yPercent: 0, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: docked, scrub: true },
    })
    gsap.fromTo(one('.shots', c), { y: 90 }, {
      y: 0, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: docked, scrub: true },
    })
  })

  // 4. The big review lights up word by word while you scroll past it.
  const shout = one('.shout')
  shout.classList.remove('reveal')
  gsap.fromTo(words(one('blockquote', shout), false), { opacity: 0.16 }, {
    opacity: 1, ease: 'none', stagger: 0.5,
    scrollTrigger: { trigger: shout, start: 'top 82%', end: 'top 38%', scrub: true },
  })

  // The founder cut-out rises from behind the edge.
  gsap.fromTo('.founder .me', { y: () => Math.min(170, innerHeight * 0.2) }, {
    y: 0, ease: 'none',
    scrollTrigger: { trigger: '.founder', start: 'top 80%', end: 'top 15%', scrub: true, invalidateOnRefresh: true },
  })

  // Small text only fades in softly.
  const soft = [['.does', '.do'], ['.founder .bio', '.founder .bio p']]
  soft.forEach(([trigger, el]) =>
    gsap.from(el, {
      y: 22, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.09,
      scrollTrigger: { trigger, start: 'top 86%', once: true },
    }),
  )

  one('.more')?.addEventListener('click', () => requestAnimationFrame(() => ScrollTrigger.refresh()))
  document.fonts?.ready.then(() => ScrollTrigger.refresh())
}
