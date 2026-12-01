import { useEffect, useRef, useState } from 'react'

// Split a value like "14", "38" or "4.9/5" into a number and a fixed suffix,
// so the number part can count up while the unit ("/5") stays put.
function parseValue(value) {
  const match = String(value).match(/^(\d+(?:\.\d+)?)(.*)$/)
  if (!match) return { end: 0, decimals: 0, suffix: String(value) }
  const number = match[1]
  const suffix = match[2]
  const decimals = number.includes('.') ? number.split('.')[1].length : 0
  return { end: parseFloat(number), decimals, suffix }
}

export default function Stat({ value, label }) {
  const { end, decimals, suffix } = parseValue(value)
  const [shown, setShown] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    // Respect the user's "reduce motion" setting: jump straight to the answer.
    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started.current) return
        started.current = true
        observer.unobserve(node)

        if (prefersReduced) {
          setShown(end)
          return
        }

        const duration = 1400
        const start = performance.now()
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1)
          // Ease-out cubic: fast start, gentle landing on the final number.
          const eased = 1 - Math.pow(1 - progress, 3)
          setShown(end * eased)
          if (progress < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [end])

  return (
    <div className="stat" ref={ref}>
      <div className="stat__value">
        {shown.toFixed(decimals)}
        {suffix}
      </div>
      <div className="stat__label">{label}</div>
    </div>
  )
}
