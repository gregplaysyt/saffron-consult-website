import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { getStoredSettings, setStoredSettings } from '../api.js'
import { useAuth } from '../auth.jsx'
import Icon from '../components/Icon.jsx'

// Activity levels used both here and in the wellness questionnaire.
const ACTIVITY = [
  { key: 'gentle', label: 'Gentle', hint: 'Slow mornings, easy movement' },
  { key: 'moderate', label: 'Moderate', hint: 'A balance of rest and activity' },
  { key: 'active', label: 'Active', hint: 'Daily sessions and exploring' },
]

const DIETS = [
  { value: 'none', label: 'No restrictions' },
  { value: 'vegetarian', label: 'Vegetarian' },
  { value: 'vegan', label: 'Vegan' },
  { value: 'pescatarian', label: 'Pescatarian' },
  { value: 'halal', label: 'Halal' },
  { value: 'gluten-free', label: 'Gluten free' },
]

const CONTACT_TIMES = [
  { value: 'morning', label: 'Morning' },
  { value: 'afternoon', label: 'Afternoon' },
  { value: 'evening', label: 'Evening' },
]

const NOTIFICATIONS = [
  { key: 'emailUpdates', label: 'Email updates', hint: 'New retreats and travel inspiration.' },
  { key: 'tripReminders', label: 'Trip reminders', hint: 'A nudge before check-in and payment dates.' },
  { key: 'offers', label: 'Special offers', hint: 'Early access to discounted retreat dates.' },
]

export default function Settings() {
  const { user, loading, updateProfile } = useAuth()
  const [settings, setSettings] = useState(getStoredSettings)
  const [name, setName] = useState('')
  const [saved, setSaved] = useState(false)

  // Sync the name from the signed-in account once it loads.
  useEffect(() => {
    if (user?.name) setName(user.name)
  }, [user?.name])

  if (loading) {
    return (
      <section className="section section--white">
        <div className="container"><p>Loading your settings...</p></div>
      </section>
    )
  }

  if (!user) return <Navigate to="/login" replace />

  function set(key, value) {
    setSettings((s) => ({ ...s, [key]: value }))
  }

  function onSubmit(e) {
    e.preventDefault()
    const trimmed = name.trim()
    if (trimmed && trimmed !== user.name) {
      updateProfile({ name: trimmed })
    }
    setStoredSettings(settings)
    setSaved(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setTimeout(() => setSaved(false), 3200)
  }

  return (
    <section className="section section--white">
      <div className="container">
        <form className="settings" onSubmit={onSubmit}>
          <div className="settings__head">
            <span className="eyebrow">Saffron Consult Portal</span>
            <h1>Settings</h1>
            <p className="settings__sub">
              Tune your profile and how the Sanctuary works for you. Everything saves
              to this device.
            </p>
          </div>

          {saved && (
            <div className="settings__notice" role="status">
              <Icon name="check" size={18} /> Your changes have been saved.
            </div>
          )}

          {/* Profile ---------------------------------------------------- */}
          <div className="settings__section">
            <div className="settings__section-head">
              <div className="icon-tile">
                <Icon name="users" size={20} />
              </div>
              <div>
                <h2>Profile</h2>
                <p>How we address you and reach you.</p>
              </div>
            </div>

            <div className="settings__grid">
              <label className="field">
                <span className="field__label">Full name</span>
                <input
                  className="field__input"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  autoComplete="name"
                />
              </label>

              <label className="field">
                <span className="field__label">Email address</span>
                <input
                  className="field__input"
                  type="email"
                  value={user.email || ''}
                  disabled
                  title="Your email is used to sign in and cannot be changed here."
                />
              </label>

              <label className="field">
                <span className="field__label">Phone number</span>
                <input
                  className="field__input"
                  type="tel"
                  value={settings.phone}
                  onChange={(e) => set('phone', e.target.value)}
                  placeholder="Optional, for travel updates"
                  autoComplete="tel"
                />
              </label>
            </div>
          </div>

          {/* Preferences ------------------------------------------------ */}
          <div className="settings__section">
            <div className="settings__section-head">
              <div className="icon-tile">
                <Icon name="leaf" size={20} />
              </div>
              <div>
                <h2>Wellness preferences</h2>
                <p>Defaults we use to tailor retreats to you.</p>
              </div>
            </div>

            <div className="field" style={{ marginBottom: 20 }}>
              <span className="field__label">Preferred pace</span>
              <div className="segmented">
                {ACTIVITY.map((a) => (
                  <button
                    type="button"
                    key={a.key}
                    className={`segmented__opt${settings.activity === a.key ? ' is-active' : ''}`}
                    onClick={() => set('activity', a.key)}
                  >
                    <strong>{a.label}</strong>
                    <span>{a.hint}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="settings__grid">
              <label className="field">
                <span className="field__label">Dietary preference</span>
                <select
                  className="field__input"
                  value={settings.diet}
                  onChange={(e) => set('diet', e.target.value)}
                >
                  {DIETS.map((d) => (
                    <option key={d.value} value={d.value}>{d.label}</option>
                  ))}
                </select>
              </label>

              <label className="field">
                <span className="field__label">Best time to reach you</span>
                <select
                  className="field__input"
                  value={settings.contactTime}
                  onChange={(e) => set('contactTime', e.target.value)}
                >
                  {CONTACT_TIMES.map((t) => (
                    <option key={t.value} value={t.value}>{t.label}</option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          {/* Notifications ---------------------------------------------- */}
          <div className="settings__section">
            <div className="settings__section-head">
              <div className="icon-tile">
                <Icon name="bell" size={20} />
              </div>
              <div>
                <h2>Notifications</h2>
                <p>Choose what we are allowed to send you.</p>
              </div>
            </div>

            <div className="toggle-list">
              {NOTIFICATIONS.map((n) => (
                <div className="toggle-row" key={n.key}>
                  <div className="toggle-row__body">
                    <strong>{n.label}</strong>
                    <span>{n.hint}</span>
                  </div>
                  <label className="toggle">
                    <input
                      type="checkbox"
                      checked={settings[n.key]}
                      onChange={(e) => set(n.key, e.target.checked)}
                    />
                    <span className="toggle__track">
                      <span className="toggle__thumb" />
                    </span>
                  </label>
                </div>
              ))}
            </div>
          </div>

          <button type="submit" className="btn btn--primary settings__save">
            Save changes <Icon name="arrowRight" size={18} />
          </button>
        </form>
      </div>
    </section>
  )
}
