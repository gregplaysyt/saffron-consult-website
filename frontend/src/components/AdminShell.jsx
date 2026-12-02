import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'

// Navigation model for the manager console. Payments and Settings reuse the
// bookings route until their own pages are built.
const NAV_ITEMS = [
  { key: 'dashboard', label: 'Dashboard', icon: 'grid', to: '/admin' },
  { key: 'bookings', label: 'Bookings', icon: 'calendar', to: '/admin/bookings' },
  { key: 'retreats', label: 'Retreats', icon: 'leaf', to: '/admin/retreats' },
  { key: 'consultants', label: 'Consultants', icon: 'users', to: '/admin/consultants' },
  { key: 'payments', label: 'Payments', icon: 'wallet', to: '/admin/bookings' },
  { key: 'settings', label: 'Settings', icon: 'settings', to: '/admin/bookings' },
]

// Full-height admin layout: a navy sidebar on the left and the page content on
// the right. On narrow screens the sidebar collapses into a horizontal top bar.
export default function AdminShell({ children, active = 'dashboard' }) {
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Link to="/admin" className="admin-sidebar__brand">
          <span className="admin-brand-mark">
            <Icon name="leaf" size={18} />
          </span>
          <span className="admin-brand-name">Saffron</span>
        </Link>

        <span className="admin-console-badge">Manager console</span>

        <nav className="admin-nav" aria-label="Admin navigation">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.key}
              to={item.to}
              className={`admin-nav__link ${active === item.key ? 'is-active' : ''}`}
            >
              <span className="admin-nav__icon">
                <Icon name={item.icon} size={18} />
              </span>
              <span className="admin-nav__label">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="admin-manager">
          <span className="admin-manager__avatar">AO</span>
          <div className="admin-manager__meta">
            <strong className="admin-manager__name">Ade Okonkwo</strong>
            <span className="admin-manager__role">Operations manager</span>
          </div>
        </div>
      </aside>

      <main className="admin-main">{children}</main>
    </div>
  )
}
