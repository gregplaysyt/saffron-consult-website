import { useEffect, useState } from 'react'
import logoMark from '../assets/logo-mark.png'

// Full-screen sign-in transition: the saffron mark pulses while three dots
// bounce, then the overlay fades out to reveal the dashboard underneath.
export default function LoadingTransition({ show }) {
  const [mounted, setMounted] = useState(false)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    if (show) {
      setMounted(true)
      setLeaving(false)
      return
    }
    if (!mounted) return
    // Fade out, then remove from the page so it doesn't block clicks.
    setLeaving(true)
    const timer = setTimeout(() => setMounted(false), 450)
    return () => clearTimeout(timer)
  }, [show, mounted])

  if (!mounted) return null

  return (
    <div className={`loading-transition${leaving ? ' is-leaving' : ''}`} aria-live="polite">
      <img src={logoMark} alt="Saffron Sanctuary" className="loading-transition__logo" />
      <div className="loading-transition__dots" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <p className="loading-transition__text">Preparing your sanctuary...</p>
    </div>
  )
}
