import { useEffect, useRef, useState } from 'react'

// A five-pointed star path, drawn to fill the whole 24x24 viewBox so the
// partial-fill clipping (width %) reads correctly left to right.
const STAR_PATH =
  'M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2z'

function Star({ fillPct, active, delay }) {
  return (
    <span
      className={`rating-star ${active ? 'is-on' : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
      aria-hidden="true"
    >
      <svg className="rating-star__base" viewBox="0 0 24 24" fill="currentColor">
        <path d={STAR_PATH} />
      </svg>
      <span
        className="rating-star__fill"
        style={{ width: `${Math.round(fillPct * 100)}%` }}
      >
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d={STAR_PATH} />
        </svg>
      </span>
    </span>
  )
}

// Animated star rating for the stats strip: each star pops in one after the
// other when scrolled into view, and the last star fills only partway to
// express a fractional score (e.g. 4.9 out of 5).
export default function RatingStars({ value = 4.9, outOf = 5, label = 'rating' }) {
  const [active, setActive] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      setActive(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setActive(true)
        observer.unobserve(node)
      },
      { threshold: 0.4 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const fills = Array.from({ length: outOf }, (_, i) =>
    Math.max(0, Math.min(1, value - i)),
  )

  return (
    <div className="stat" ref={ref}>
      <div
        className="rating-stars"
        role="img"
        aria-label={`${value} out of ${outOf} stars`}
      >
        {fills.map((fill, i) => (
          <Star key={i} fillPct={fill} active={active} delay={i * 90} />
        ))}
      </div>
      <div className="stat__label">
        {value.toFixed(1)} / {outOf} {label}
      </div>
    </div>
  )
}
