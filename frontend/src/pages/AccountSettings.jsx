import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import '../styles/account.css'

const TABS = [
  { id: 'account', label: 'Account', icon: 'users' },
  { id: 'preferences', label: 'Preferences', icon: 'settings' },
  { id: 'security', label: 'Security', icon: 'shield' },
  { id: 'billing', label: 'Billing', icon: 'wallet' },
]

const TRAVEL_INTERESTS = [
  { label: 'Spa and hydrotherapy', icon: 'drop' },
  { label: 'Meditation', icon: 'heart' },
  { label: 'Plant-forward dining', icon: 'leaf' },
  { label: 'Sleep and recovery', icon: 'moon' },
]

const INITIAL_PROFILE = {
  name: 'Nia Mensah',
  email: 'nia.mensah@email.com',
  phone: '+234 803 555 0142',
  city: 'Lagos, Nigeria',
}

export default function AccountSettings() {
  const [activeTab, setActiveTab] = useState('account')
  const [profile, setProfile] = useState(INITIAL_PROFILE)
  const initial = useRef(INITIAL_PROFILE)
  const [interests, setInterests] = useState(['Meditation', 'Sleep and recovery'])
  const [saved, setSaved] = useState(false)

  function updateProfile(field, value) {
    setProfile((prev) => ({ ...prev, [field]: value }))
  }

  function toggleInterest(label) {
    setInterests((prev) =>
      prev.includes(label) ? prev.filter((x) => x !== label) : [...prev, label],
    )
  }

  function discard() {
    setProfile(initial.current)
    setSaved(false)
  }

  function save() {
    setSaved(true)
    window.setTimeout(() => setSaved(false), 3000)
  }

  const activeLabel = TABS.find((t) => t.id === activeTab)?.label || 'Account'

  return (
    <section className="section acct">
      <div className="container">
        <Link to="/app" className="article-back">
          <Icon name="arrowLeft" size={16} /> Back to dashboard
        </Link>

        <div className="acct__head">
          <div>
            <h1>Account settings</h1>
            <p className="acct__sub">Manage your profile, preferences and privacy in one place.</p>
          </div>
          <div className="acct__actions">
            <button type="button" className="btn acct__discard" onClick={discard}>
              Discard
            </button>
            <button type="button" className="btn btn--primary" onClick={save}>
              Save changes
            </button>
          </div>
        </div>

        {saved && (
          <p className="acct__save-msg" role="status">
            <Icon name="check" size={14} /> Changes saved.
          </p>
        )}

        <div className="acct__layout">
          <nav className="acct-nav" aria-label="Account settings sections">
            <div className="acct-nav__list">
              {TABS.map((tab) => (
                <button
                  type="button"
                  key={tab.id}
                  className={`acct-nav__item ${activeTab === tab.id ? 'is-active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                  aria-current={activeTab === tab.id ? 'page' : undefined}
                >
                  <Icon name={tab.icon} size={18} />
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </nav>

          <div className="acct__main">
            {activeTab === 'account' ? (
              <>
                <div className="acct-card">
                  <div className="acct-card__head">
                    <div className="acct-profile">
                      <div className="acct-avatar" aria-hidden="true">NM</div>
                      <div>
                        <h2 className="acct-card__title">Profile</h2>
                        <p className="acct-card__hint">How we reach you about your journeys.</p>
                      </div>
                    </div>
                    <button type="button" className="btn acct-upload">
                      <Icon name="upload" size={16} /> Upload
                    </button>
                  </div>

                  <div className="acct-fields">
                    <label className="field">
                      <span className="field__label">Full name</span>
                      <input
                        className="field__input"
                        type="text"
                        value={profile.name}
                        onChange={(e) => updateProfile('name', e.target.value)}
                        autoComplete="name"
                      />
                    </label>
                    <label className="field">
                      <span className="field__label">Email</span>
                      <input
                        className="field__input"
                        type="email"
                        value={profile.email}
                        onChange={(e) => updateProfile('email', e.target.value)}
                        autoComplete="email"
                      />
                    </label>
                    <label className="field">
                      <span className="field__label">Phone</span>
                      <input
                        className="field__input"
                        type="tel"
                        value={profile.phone}
                        onChange={(e) => updateProfile('phone', e.target.value)}
                        autoComplete="tel"
                      />
                    </label>
                    <label className="field">
                      <span className="field__label">City</span>
                      <input
                        className="field__input"
                        type="text"
                        value={profile.city}
                        onChange={(e) => updateProfile('city', e.target.value)}
                      />
                    </label>
                  </div>
                </div>

                <div className="acct-card">
                  <h2 className="acct-card__title">What you travel for</h2>
                  <p className="acct-card__hint">
                    Pick everything that calls to you, and we will shape your trips around it.
                  </p>
                  <div className="acct-chips">
                    {TRAVEL_INTERESTS.map((item) => {
                      const selected = interests.includes(item.label)
                      return (
                        <button
                          type="button"
                          key={item.label}
                          className={`acct-chip ${selected ? 'is-active' : ''}`}
                          onClick={() => toggleInterest(item.label)}
                          aria-pressed={selected}
                        >
                          <Icon name={item.icon} size={16} />
                          {item.label}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className="acct-card acct-member">
                  <div className="acct-member__top">
                    <span className="acct-member__badge">Wellness member</span>
                    <span className="acct-member__since">Member since May 2024</span>
                  </div>
                  <p className="acct-member__copy">
                    Free consults, priority suites and the seasonal wellness letter.
                  </p>
                </div>

                <div className="acct-card acct-close">
                  <button type="button" className="acct-close__link">Close account</button>
                  <p className="acct-close__copy">
                    Your confirmed journeys stay valid. This cannot be undone.
                  </p>
                </div>
              </>
            ) : (
              <div className="acct-card">
                <h2 className="acct-card__title">{activeLabel}</h2>
                <p className="acct-card__hint">This section is on its way. Check back soon.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
