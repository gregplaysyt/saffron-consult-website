import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../auth.jsx'
import Icon from './Icon.jsx'
import logoColor from '../assets/logo-color.png'

// The Sanctuary app has its own sidebar, separate from the marketing site's
// navbar, so the client area is its own product rather than pages bolted on.
const APP_LINKS = [
  { label: 'Dashboard', short: 'Home', to: '/app', icon: 'grid', end: true },
  { label: 'Discover retreats', short: 'Discover', to: '/retreats', icon: 'compass' },
  { label: 'Destinations', short: 'Destinations', to: '/destinations', icon: 'globe' },
  { label: 'My trips', short: 'Trips', to: '/app/trips', icon: 'calendar' },
  { label: 'Messages', short: 'Messages', to: '/app/messages', icon: 'mail' },
  { label: 'Wellness', short: 'Wellness', to: '/app/wellness', icon: 'heart' },
]

export default function AppShell() {
  const { signOut } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  // Close the drawer whenever the route changes (navigating from the drawer).
  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <div className="sanctuary">
      {/* Mobile top bar: logo plus a menu button that opens the side drawer. */}
      <header className="sanctuary__topbar">
        <Link to="/app" className="sanctuary__brand">
          <img src={logoColor} alt="Saffron Consult Portal" className="sanctuary__logo" />
        </Link>
        <button
          type="button"
          className="sanctuary__menu-btn"
          aria-label="Open menu"
          onClick={() => setMenuOpen(true)}
        >
          <Icon name="menu" size={22} />
        </button>
      </header>

      {/* Dim the page behind the open drawer; clicking it closes the drawer. */}
      <div
        className={`sanctuary__scrim${menuOpen ? ' is-open' : ''}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      {/* The sidebar: static on desktop, a slide-out drawer on mobile. */}
      <aside className={`sanctuary__side${menuOpen ? ' is-open' : ''}`}>
        <div className="sanctuary__side-head">
          <Link to="/app" className="sanctuary__brand">
            <img src={logoColor} alt="Saffron Consult Portal" className="sanctuary__logo" />
          </Link>
          <button
            type="button"
            className="sanctuary__close-btn"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          >
            <Icon name="close" size={20} />
          </button>
        </div>

        <nav className="sanctuary__nav" aria-label="Sanctuary">
          {APP_LINKS.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `sanctuary__link${isActive ? ' is-active' : ''}`
              }
            >
              <Icon name={item.icon} size={18} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="sanctuary__foot">
          <NavLink to="/app/settings" className="sanctuary__back">
            <Icon name="settings" size={16} />
            Settings
          </NavLink>
          <a href="../" className="sanctuary__back">
            <Icon name="arrowLeft" size={16} />
            Back to website
          </a>
          <button type="button" className="sanctuary__signout" onClick={signOut}>
            Sign out
          </button>
        </div>
      </aside>

      <main className="sanctuary__main">
        <div className="page-enter" key={location.pathname}>
          <Outlet />
        </div>
      </main>

      {/* Mobile bottom navigation. */}
      <nav className="sanctuary__bottom" aria-label="Sanctuary">
        {APP_LINKS.map((item) => (
          <NavLink
            key={item.label}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `sanctuary__bottom-link${isActive ? ' is-active' : ''}`
            }
          >
            <Icon name={item.icon} size={22} />
            <span>{item.short}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
