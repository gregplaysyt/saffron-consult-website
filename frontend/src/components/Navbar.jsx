import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Icon from './Icon.jsx'
import logoColor from '../assets/logo-color.png'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Destinations', to: '/destinations' },
  { label: 'Journal', to: '/travel-news' },
  { label: 'Forum', to: '/forum' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

// The client area (booking, accounts, chat) lives in a separate app at
// "sanctuary/". These are plain links, not react-router routes, so they leave
// this marketing site entirely.
const SANCTUARY_URL = 'sanctuary/'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  // Both apps share a browser origin, so the marketing navbar can read the
  // client app's sign-in token and swap the button to "Open portal".
  const [signedIn, setSignedIn] = useState(() => {
    try { return Boolean(localStorage.getItem('saffron_token')) } catch { return false }
  })

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    function onStorage() {
      try { setSignedIn(Boolean(localStorage.getItem('saffron_token'))) } catch { /* ignore */ }
    }
    window.addEventListener('storage', onStorage)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('storage', onStorage)
    }
  }, [])

  function close() {
    setOpen(false)
  }

  return (
    <header className={scrolled ? "nav is-scrolled" : "nav"}>
      <div className="container nav__inner">
        <Link to="/" className="nav__brand" onClick={close}>
          <img className="nav__logo" src={logoColor} alt="Saffron" />
        </Link>

        <nav className={`nav__links ${open ? 'is-open' : ''}`} aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}
              onClick={close}
            >
              {item.label}
            </NavLink>
          ))}
          <a href={SANCTUARY_URL} className="nav__link" onClick={close}>
            Retreats
          </a>
          <a href={SANCTUARY_URL} className="btn btn--primary btn--sm nav__cta" onClick={close}>
            {signedIn ? 'Open portal' : 'Sign in'}
          </a>
        </nav>

        <button
          type="button"
          className="nav__toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? 'close' : 'menu'} size={24} />
        </button>
      </div>
    </header>
  )
}
