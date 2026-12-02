import { Link } from 'react-router-dom'
import AdminShell from '../../components/AdminShell.jsx'
import Icon from '../../components/Icon.jsx'

const STATS = [
  { label: 'Revenue', value: '₦48.2M', meta: '+12.4% vs Feb', metaUp: true, icon: 'wallet' },
  { label: 'Bookings', value: '36', meta: '8 new this month', icon: 'calendar' },
  { label: 'Avg booking value', value: '₦3.4M', meta: '+2.1%', metaUp: true, icon: 'compass' },
  { label: 'Retreat occupancy', value: '82%', meta: 'March average', icon: 'leaf' },
]

const RECENT_BOOKINGS = [
  { reference: 'SC-2481', client: 'Nia Mensah', retreat: 'Marrakech Hammam', value: '₦10,368,000', status: 'confirmed' },
  { reference: 'SC-2480', client: 'Chidi Eze', retreat: 'Kerala Ayurveda', value: '₦8,940,000', status: 'pending' },
  { reference: 'SC-2479', client: 'Amara Nwosu', retreat: 'Kyoto Forest Bathing', value: '₦13,720,000', status: 'confirmed' },
  { reference: 'SC-2478', client: 'Tunde Bakare', retreat: 'Ocean Sleep Reset', value: '₦9,240,000', status: 'pending' },
]

function StatusBadge({ status }) {
  const label = status === 'confirmed' ? 'Confirmed' : 'Pending'
  return <span className={`admin-badge admin-badge--${status}`}>{label}</span>
}

export default function AdminDashboard() {
  return (
    <AdminShell active="dashboard">
      <div className="admin-content">
        <div className="admin-topbar">
          <div>
            <h1 className="admin-topbar__title">Operations overview</h1>
            <p className="admin-topbar__sub">Saffron Consult, Lagos office</p>
          </div>
          <div className="admin-topbar__actions">
            <span className="admin-chip">
              <Icon name="calendar" size={15} /> 1 - 31 March 2026
            </span>
            <button type="button" className="admin-btn admin-btn--secondary">
              <Icon name="download" size={16} /> Export
            </button>
          </div>
        </div>

        <div className="admin-stats">
          {STATS.map((stat) => (
            <div className="admin-stat" key={stat.label}>
              <span className="admin-stat__icon">
                <Icon name={stat.icon} size={20} />
              </span>
              <div className="admin-stat__body">
                <div className="admin-stat__label">{stat.label}</div>
                <div className="admin-stat__value">{stat.value}</div>
                <div className={`admin-stat__meta ${stat.metaUp ? 'admin-delta--up' : ''}`}>
                  {stat.meta}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="admin-panel">
          <div className="admin-panel__head">
            <h2 className="admin-panel__title">Recent bookings</h2>
            <Link to="/admin/bookings" className="admin-panel__link">
              View all <Icon name="arrowRight" size={14} />
            </Link>
          </div>
          <div className="admin-recent">
            <div className="admin-recent__head">
              <span>Reference</span>
              <span>Client</span>
              <span>Retreat</span>
              <span>Value</span>
              <span>Status</span>
            </div>
            {RECENT_BOOKINGS.map((b) => (
              <div className="admin-recent__row" key={b.reference}>
                <span className="admin-recent__ref">{b.reference}</span>
                <span className="admin-recent__client">{b.client}</span>
                <span className="admin-recent__retreat">{b.retreat}</span>
                <span className="admin-recent__value">{b.value}</span>
                <span><StatusBadge status={b.status} /></span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminShell>
  )
}
