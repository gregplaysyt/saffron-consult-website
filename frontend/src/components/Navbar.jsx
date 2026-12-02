import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../auth.jsx'
import Icon from './Icon.jsx'
import logoColor from '../assets/logo-color.png'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Retreats', to: '/retreats' },
  { label: 'Destinations', to: '/destinations' },
  { label: 'Journal', to: '/travel-news' },
  { label: 'Forum', to: '/forum' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const { user, signOut } = useAuth()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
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
          {user ? (
            <div className="nav__account">
              <Link to="/app" className="nav__link" onClick={close}>
                Open my Sanctuary
              </Link>
              <button type="button" className="btn btn--primary btn--sm nav__cta" onClick={() => { signOut(); close() }}>
                Sign out
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn btn--primary btn--sm nav__cta" onClick={close}>
              Sign in
            </Link>
          )}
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
