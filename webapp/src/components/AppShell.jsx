import { Link, NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../auth.jsx'
import Icon from './Icon.jsx'
import logoColor from '../assets/logo-color.png'

// The Sanctuary app has its own sidebar, separate from the marketing site's
// navbar, so the client area is its own product rather than pages bolted on.
const APP_LINKS = [
  { label: 'Dashboard', to: '/app', icon: 'grid', end: true },
  { label: 'Discover retreats', to: '/retreats', icon: 'compass' },
  { label: 'My trips', to: '/app/trips', icon: 'calendar' },
  { label: 'Messages', to: '/app/messages', icon: 'mail' },
  { label: 'Wellness', to: '/app/wellness', icon: 'heart' },
]

export default function AppShell() {
  const { signOut } = useAuth()

  return (
    <div className="sanctuary">
      <aside className="sanctuary__side">
        <Link to="/app" className="sanctuary__brand">
          <img src={logoColor} alt="Saffron Sanctuary" className="sanctuary__logo" />
        </Link>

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
        <Outlet />
      </main>
    </div>
  )
}
