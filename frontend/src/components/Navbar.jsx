import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Icon from './Icon.jsx'
import logoColor from '../assets/logo-color.png'

// "Retreats" has no dedicated route: it points at the retreats section on the
// Home page, so it renders as a plain Link with a hash target rather than a
// NavLink with an active state.
const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Destinations', to: '/destinations' },
  { label: 'Retreats', to: '/', hash: '#retreats' },
  { label: 'Journal', to: '/travel-news' },
  { label: 'Forum', to: '/forum' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  function close() {
    setOpen(false)
  }

  return (
    <header className="nav">
      <div className="container nav__inner">
        <Link to="/" className="nav__brand" onClick={close}>
          <img className="nav__logo" src={logoColor} alt="Saffron" />
        </Link>

        <nav className={`nav__links ${open ? 'is-open' : ''}`} aria-label="Primary">
          {NAV_LINKS.map((item) => {
            if (item.hash) {
              return (
                <Link
                  key={item.label}
                  className="nav__link"
                  to={{ pathname: item.to, hash: item.hash }}
                  onClick={close}
                >
                  {item.label}
                </Link>
              )
            }
            return (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}
                onClick={close}
              >
                {item.label}
              </NavLink>
            )
          })}
          <Link to="/contact" className="btn btn--primary btn--sm nav__cta" onClick={close}>
            Plan a retreat
          </Link>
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
