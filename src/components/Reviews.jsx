import { useMemo, useState } from 'react'
import { ArrowUpRight, ChevronDown, Star } from 'lucide-react'
import { REVIEWS } from '../data/reviews.js'
import GoogleLogo from './GoogleLogo.jsx'
import useReveal from '../lib/useReveal.js'

// Full Google reviews block (homepage, id="reviews"). Real reviews only, from
// src/data/reviews.js. Entrance = the shared CSS .reveal (no GSAP, see the
// StrictMode note in index.css).

// Past this length a quote gets clamped with a "Lees meer" toggle instead of
// stretching its card (and every card in its grid row) to match.
const QUOTE_CLAMP_THRESHOLD = 260

// Two full rows on desktop; the rest hides behind "Bekijk alle reviews".
const INITIAL_VISIBLE_COUNT = 6

export function StarRating({ rating, className = 'h-4 w-4' }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} van 5 sterren`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`${className} ${i < rating ? 'fill-ion text-ion' : 'fill-transparent text-platinum/30'}`}
          strokeWidth={1.5}
          aria-hidden="true"
        />
      ))}
    </div>
  )
}

function ReviewCard({ review }) {
  const [expanded, setExpanded] = useState(false)
  const isLong = review.quote.length > QUOTE_CLAMP_THRESHOLD

  return (
    <div className="flex flex-col rounded-[2rem] border border-platinum/15 bg-carbon p-6 md:p-7">
      <div className="flex items-center justify-between gap-3">
        <StarRating rating={review.rating} />
        <GoogleLogo className="h-5 w-5 shrink-0" />
      </div>
      <p
        className={`mt-5 text-[15px] leading-relaxed text-ice ${
          isLong && !expanded ? 'line-clamp-5' : ''
        }`}
      >
        “{review.quote}”
      </p>
      {isLong && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-2 self-start text-[14px] font-semibold text-ion transition-colors hover:text-ice"
        >
          {expanded ? 'Lees minder' : 'Lees meer'}
        </button>
      )}
      <div className="mt-6 flex flex-wrap items-end justify-between gap-x-3 gap-y-2 border-t border-platinum/15 pt-4">
        <div className="min-w-0">
          <p className="font-sora text-[15px] font-semibold text-ice">{review.name}</p>
          <p className="text-[14px] text-platinum">{review.business}</p>
        </div>
        {review.url && (
          <a
            href={review.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex shrink-0 items-center gap-1 text-[14px] font-semibold text-ion transition-colors hover:text-ice"
          >
            Bekijk site
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  )
}

export const AVERAGE_RATING = REVIEWS.length
  ? REVIEWS.reduce((sum, r) => sum + r.rating, 0) / REVIEWS.length
  : null

export default function Reviews() {
  const ref = useReveal()
  const [showAll, setShowAll] = useState(false)

  // Highest-rated reviews lead, newest breaks ties.
  const sortedReviews = useMemo(
    () =>
      [...REVIEWS].sort((a, b) => b.rating - a.rating || new Date(b.date) - new Date(a.date)),
    []
  )

  if (REVIEWS.length === 0) return null

  const hasOverflow = sortedReviews.length > INITIAL_VISIBLE_COUNT
  const visibleReviews = showAll ? sortedReviews : sortedReviews.slice(0, INITIAL_VISIBLE_COUNT)

  return (
    <section id="reviews" ref={ref} className="scroll-mt-6 px-5 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="reveal max-w-2xl">
          <h2 className="font-sora text-[30px] font-bold leading-tight tracking-[-0.03em] text-ice md:text-[42px]">
            Wat onze klanten zeggen
          </h2>
          <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <StarRating rating={Math.round(AVERAGE_RATING)} />
            <span className="font-sora text-[15px] font-semibold text-ice">
              {AVERAGE_RATING.toFixed(1).replace('.', ',')}
            </span>
            <span className="text-[15px] text-platinum">uit {REVIEWS.length} reviews op Google</span>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:mt-12 md:grid-cols-2 md:items-start md:gap-6 lg:grid-cols-3">
          {visibleReviews.map((review, i) => (
            // Cards added by "Bekijk alle" mount after the observer ran, so
            // only the first batch carries .reveal (otherwise they stay hidden).
            <div
              key={`${review.name}-${review.date}`}
              className={i < INITIAL_VISIBLE_COUNT ? 'reveal' : 'fade-in-up'}
              style={{ '--d': `${(i % 3) * 0.08}s` }}
            >
              <ReviewCard review={review} />
            </div>
          ))}
        </div>

        {hasOverflow && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="inline-flex items-center gap-2 rounded-full border border-ice/15 px-6 py-3 font-sora text-[15px] font-semibold text-ice transition-colors hover:border-ion hover:text-ion"
            >
              {showAll ? 'Toon minder' : `Bekijk alle ${sortedReviews.length} reviews`}
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-300 ${showAll ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
