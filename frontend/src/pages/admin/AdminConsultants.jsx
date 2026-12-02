import AdminShell from '../../components/AdminShell.jsx'
import Icon from '../../components/Icon.jsx'

// status: 'online' (green), 'off' (gray), or null (no status shown).
const CONSULTANTS = [
  { initials: 'YS', name: 'Yara Suleiman', email: 'yara@saffronconsult.com', speciality: 'Hammam, spa', trips: 14, revenue: '₦18,600,000', status: 'online' },
  { initials: 'KO', name: 'Kwame Osei', email: 'kwame@saffronconsult.com', speciality: 'Forest, slow', trips: 9, revenue: '₦12,400,000', status: null },
  { initials: 'AD', name: 'Amara Diallo', email: 'amara@saffronconsult.com', speciality: 'Nutrition, sleep', trips: 7, revenue: '₦9,800,000', status: 'off' },
]

function Status({ status }) {
  if (status === 'online') {
    return (
      <span className="admin-status is-online">
        <span className="admin-status__dot" /> Online
      </span>
    )
  }
  if (status === 'off') {
    return (
      <span className="admin-status is-offline">
        <span className="admin-status__dot" /> Off today
      </span>
    )
  }
  return null
}

export default function AdminConsultants() {
  return (
    <AdminShell active="consultants">
      <div className="admin-content">
        <div className="admin-topbar">
          <div>
            <h1 className="admin-topbar__title">4 consultants, 2 online now</h1>
            <p className="admin-topbar__sub">Team performance, March 2026</p>
          </div>
        </div>

        <div className="admin-toolbar">
          <div className="admin-search">
            <Icon name="search" size={16} className="admin-search__icon" />
            <input
              className="admin-search__input"
              type="text"
              placeholder="Search people"
              aria-label="Search people"
            />
          </div>
          <button type="button" className="admin-btn admin-btn--primary">
            <Icon name="plus" size={16} /> Invite
          </button>
          <button type="button" className="admin-btn admin-btn--secondary">
            <Icon name="download" size={16} /> Export
          </button>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Consultant</th>
                <th>Speciality</th>
                <th>Trips</th>
                <th>Revenue</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {CONSULTANTS.map((c) => (
                <tr key={c.email}>
                  <td>
                    <div className="admin-person">
                      <span className="admin-avatar">{c.initials}</span>
                      <div>
                        <span className="admin-person__name">{c.name}</span>
                        <span className="admin-person__email">{c.email}</span>
                      </div>
                    </div>
                  </td>
                  <td className="admin-table__muted">{c.speciality}</td>
                  <td>{c.trips}</td>
                  <td className="admin-table__value">{c.revenue}</td>
                  <td><Status status={c.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  )
}
