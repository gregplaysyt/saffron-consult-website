import { Link, NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../auth.jsx'
import Icon from './Icon.jsx'

// The Sanctuary app has its own top bar, separate from the public site's
// navbar, so the client area reads as its own product rather than a set of
// pages bolted onto the marketing site.
const APP_LINKS = [
  { label: 'Dashboard', to: '/app', icon: 'grid', end: true },
  { label: 'My trips', to: '/app/trips', icon: 'calendar' },
  { label: 'Messages', to: '/app/messages', icon: 'mail' },
  { label: 'Wellness', to: '/app/wellness', icon: 'heart' },
]

export default function AppShell() {
  const { signOut } = useAuth()

  return (
    <div className="app-shell">
      <header className="app-shell__bar">
        <Link to="/app" className="app-shell__brand">
          <span className="app-shell__mark">S</span>
          <span className="app-shell__name">Saffron Sanctuary</span>
        </Link>

        <nav className="app-shell__nav" aria-label="Sanctuary">
          {APP_LINKS.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `app-shell__link${isActive ? ' is-active' : ''}`
              }
            >
              <Icon name={item.icon} size={18} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="app-shell__actions">
          <Link to="/" className="app-shell__back">
            <Icon name="arrowLeft" size={16} />
            <span className="app-shell__back-label">Back to website</span>
          </Link>
          <button type="button" className="btn btn--primary btn--sm" onClick={signOut}>
            Sign out
          </button>
        </div>
      </header>

      <main className="app-shell__main">
        <Outlet />
      </main>
    </div>
  )
}
