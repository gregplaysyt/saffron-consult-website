import AdminShell from '../../components/AdminShell.jsx'
import Icon from '../../components/Icon.jsx'

const CHIPS = [
  { value: '4', label: 'Live properties' },
  { value: '1', label: 'Sold out this month' },
  { value: '3', label: 'Awaiting content' },
  { value: '82%', label: 'Avg occupancy' },
]

// status can be 'live' (green), 'soldout' (gray), or null (no badge).
const RETREATS = [
  { name: 'Hammam and Stillness', location: 'Palmeraie, Marrakech, 5 nights', price: '₦11,145,600', availability: '6 rooms left', status: 'live' },
  { name: 'Kerala Ayurveda Reset', location: 'Varkala, Kerala, 7 nights', price: '₦8,940,000', availability: 'Waitlist 4', status: 'soldout' },
  { name: 'Kyoto Forest Bathing', location: 'Arashiyama, Japan, 6 nights', price: '₦13,720,000', availability: '9 rooms left', status: null },
  { name: 'Ocean Sleep Reset', location: 'Paje, Zanzibar, 6 nights', price: '₦9,240,000', availability: '3 rooms left', status: null },
]

function StatusBadge({ status }) {
  if (status === 'live') return <span className="admin-badge admin-badge--live">Live</span>
  if (status === 'soldout') return <span className="admin-badge admin-badge--soldout">Sold out</span>
  return null
}

export default function AdminRetreats() {
  return (
    <AdminShell active="retreats">
      <div className="admin-content">
        <div className="admin-topbar">
          <div>
            <h1 className="admin-topbar__title">12 properties, 4 accepting bookings</h1>
          </div>
        </div>

        <div className="admin-toolbar">
          <div className="admin-search">
            <Icon name="search" size={16} className="admin-search__icon" />
            <input
              className="admin-search__input"
              type="text"
              placeholder="Search retreats"
              aria-label="Search retreats"
            />
          </div>
          <button type="button" className="admin-btn admin-btn--primary">
            <Icon name="plus" size={16} /> Add retreat
          </button>
        </div>

        <div className="admin-stat-chips">
          {CHIPS.map((chip) => (
            <div className="admin-stat-chip" key={chip.label}>
              <div className="admin-stat-chip__value">{chip.value}</div>
              <div className="admin-stat-chip__label">{chip.label}</div>
            </div>
          ))}
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Retreat</th>
                <th>Status</th>
                <th>Location</th>
                <th>Price</th>
                <th>Availability</th>
              </tr>
            </thead>
            <tbody>
              {RETREATS.map((r) => (
                <tr key={r.name}>
                  <td className="admin-table__strong">{r.name}</td>
                  <td><StatusBadge status={r.status} /></td>
                  <td className="admin-table__muted">{r.location}</td>
                  <td className="admin-table__value">{r.price}</td>
                  <td>{r.availability}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  )
}
