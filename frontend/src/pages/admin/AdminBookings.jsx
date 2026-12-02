import AdminShell from '../../components/AdminShell.jsx'
import Icon from '../../components/Icon.jsx'

const BOOKINGS = [
  { reference: 'SC-2481', client: 'Nia Mensah', retreat: 'Marrakech Hammam', dates: '2 Apr 2026', consultant: 'Yara S.', value: '₦10,368,000', status: 'confirmed' },
  { reference: 'SC-2480', client: 'Chidi Eze', retreat: 'Kerala Ayurveda', dates: '28 Mar 2026', consultant: 'Kwame O.', value: '₦8,940,000', status: 'pending' },
  { reference: 'SC-2479', client: 'Amara Nwosu', retreat: 'Kyoto Forest Bathing', dates: '15 Apr 2026', consultant: 'Amara D.', value: '₦13,720,000', status: 'confirmed' },
  { reference: 'SC-2478', client: 'Tunde Bakare', retreat: 'Ocean Sleep Reset', dates: '9 Apr 2026', consultant: 'Yara S.', value: '₦9,240,000', status: 'pending' },
]

function StatusBadge({ status }) {
  const label = status === 'confirmed' ? 'Confirmed' : 'Pending'
  return <span className={`admin-badge admin-badge--${status}`}>{label}</span>
}

export default function AdminBookings() {
  return (
    <AdminShell active="bookings">
      <div className="admin-content">
        <div className="admin-topbar">
          <div>
            <h1 className="admin-topbar__title">36 bookings in March 2026</h1>
          </div>
        </div>

        <div className="admin-toolbar">
          <div className="admin-search">
            <Icon name="search" size={16} className="admin-search__icon" />
            <input
              className="admin-search__input"
              type="text"
              placeholder="Search reference or client"
              aria-label="Search reference or client"
            />
          </div>
          <button type="button" className="admin-btn admin-btn--primary">
            <Icon name="plus" size={16} /> New booking
          </button>
          <select className="admin-select" aria-label="Filter by status" defaultValue="Status: All">
            <option>Status: All</option>
            <option>Confirmed</option>
            <option>Pending</option>
          </select>
          <select className="admin-select" aria-label="Filter by consultant" defaultValue="Consultant: All">
            <option>Consultant: All</option>
            <option>Yara S.</option>
            <option>Kwame O.</option>
            <option>Amara D.</option>
          </select>
          <select className="admin-select" aria-label="Filter by retreat" defaultValue="Retreat: All">
            <option>Retreat: All</option>
            <option>Marrakech Hammam</option>
            <option>Kerala Ayurveda</option>
            <option>Kyoto Forest Bathing</option>
            <option>Ocean Sleep Reset</option>
          </select>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Reference</th>
                <th>Client</th>
                <th>Retreat</th>
                <th>Dates</th>
                <th>Consultant</th>
                <th>Value</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {BOOKINGS.map((b) => (
                <tr key={b.reference}>
                  <td className="admin-table__strong">{b.reference}</td>
                  <td>{b.client}</td>
                  <td className="admin-table__muted">{b.retreat}</td>
                  <td>{b.dates}</td>
                  <td>{b.consultant}</td>
                  <td className="admin-table__value">{b.value}</td>
                  <td><StatusBadge status={b.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  )
}
