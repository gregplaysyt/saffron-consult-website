import { useEffect, useState } from 'react'
import logoMark from '../assets/logo-mark.png'

// Full-screen sign-in transition: the saffron mark pulses while three dots
// bounce, then the overlay fades out to reveal the dashboard underneath.
// `show` is turned into rendered state synchronously (during render) so the
// overlay appears in the same paint as the navigation, never flashing the
// dashboard underneath first.
export default function LoadingTransition({ show }) {
  const [prevShow, setPrevShow] = useState(show)
  const [leaving, setLeaving] = useState(false)

  // Adjust state during render so the overlay shows/hides without a one-frame gap.
  if (prevShow !== show) {
    setPrevShow(show)
    setLeaving(!show)
  }

  useEffect(() => {
    if (!leaving) return
    const timer = setTimeout(() => setLeaving(false), 450)
    return () => clearTimeout(timer)
  }, [leaving])

  if (!show && !leaving) return null

  return (
    <div className={`loading-transition${show ? '' : ' is-leaving'}`} aria-live="polite">
      <img src={logoMark} alt="Saffron Consult Portal" className="loading-transition__logo" />
      <div className="loading-transition__dots" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <p className="loading-transition__text">Preparing your portal...</p>
    </div>
  )
}
