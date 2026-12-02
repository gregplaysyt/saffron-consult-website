import { useEffect, useState } from 'react'
import { Link, NavLink, useParams } from 'react-router-dom'
import { getBooking } from '../api.js'
import Icon from '../components/Icon.jsx'
import '../styles/portal.css'

// Fallback booking used when the backend is offline and the reference is not
// in local storage, so the portal still renders something sensible. It mirrors
// the demo booking seeded on demo sign-in (Ocean Calm Retreat).
const DEMO_BOOKING = {
  reference: 'SFN-DEMO01',
  retreat_name: 'Ocean Calm Retreat',
  check_in: '2026-11-06',
  party_size: 1,
  total: 185000,
  status: 'confirmed',
  contact_name: 'Demo Traveller',
  location: 'Lekki, Lagos',
}

const ACTIVITY_LABEL = {
  gentle: 'Gentle',
  moderate: 'Moderate',
  active: 'Active',
}

const ngn = new Intl.NumberFormat('en-NG', {
  style: 'currency',
  currency: 'NGN',
  maximumFractionDigits: 0,
})
const formatNgn = (n) => ngn.format(n)

const NAV_ITEMS = [
  { label: 'Overview', to: '/app', icon: 'grid' },
  { label: 'Discover', to: '/retreats', icon: 'compass' },
  { label: 'My bookings', to: '/app/trips', icon: 'calendar' },
  { label: 'Saved trips', to: '/app/trips', icon: 'heart' },
  { label: 'Messages', to: '/app/messages', icon: 'mail' },
]

const TABS = [
  { key: 'itinerary', label: 'Itinerary' },
  { key: 'payments', label: 'Payments' },
  { key: 'documents', label: 'Documents' },
  { key: 'travellers', label: 'Travellers' },
  { key: 'wellness', label: 'Wellness' },
]

const DAYS = [
  { day: 'Day 01', title: 'Arrival & settle in', desc: 'Transfer to the retreat, a welcome drink on arrival and a quiet first evening.' },
  { day: 'Day 02', title: 'Wellness ritual & rest', desc: 'A gentle morning session, then an unhurried afternoon by the pool or garden.' },
  { day: 'Day 03', title: 'Morning meditation', desc: 'Guided meditation before a slow, long breakfast.' },
  { day: 'Day 04', title: 'A slow excursion', desc: 'An easy outing nearby, with lunch at a quiet local spot.' },
  { day: 'Day 05', title: 'Slow morning & departure', desc: 'A long breakfast and an unhurried checkout before your transfer.' },
]

const DOCUMENTS = [
  { title: 'Passport', meta: 'Valid for the full stay', status: 'Ready', statusKey: 'ready', icon: 'document' },
  { title: 'Travel insurance', meta: 'Covers the full stay', status: 'Ready', statusKey: 'ready', icon: 'shield' },
  { title: 'Visa', meta: 'Entry requirements for your trip', status: 'Needs attention', statusKey: 'attention', icon: 'globe' },
  { title: 'Emergency contacts', meta: 'Who to reach in an emergency', status: 'Pending', statusKey: 'pending', icon: 'phone' },
]

const TRAVELLERS = [
  {
    name: 'Nia Mensah',
    role: 'Lead traveller, booked this journey',
    complete: true,
    dob: '12 June 1990',
    passport: 'A0 283 471',
    dietary: 'Vegetarian',
  },
  {
    name: 'Chidi Eze',
    role: 'Traveller',
    complete: false,
    dob: '3 November 1987',
    passport: 'B1 144 829',
    dietary: 'No restrictions',
  },
]

function parseDate(iso) {
  return new Date(`${iso}T00:00:00`)
}

function formatShort(iso) {
  return parseDate(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
}

// Start date plus five nights gives the check-out day.
function formatRange(iso) {
  const start = parseDate(iso)
  const end = new Date(start.getTime())
  end.setDate(end.getDate() + 5)
  const endLabel = end.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
  return `${formatShort(iso)} - ${endLabel}`
}

function initials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export default function TripPortal() {
  const { reference } = useParams()
  const [booking, setBooking] = useState(null)
  const [tab, setTab] = useState('itinerary')

  useEffect(() => {
    let alive = true
    async function load() {
      try {
        const found = await getBooking(reference)
        if (alive) setBooking(found || DEMO_BOOKING)
      } catch {
        if (alive) setBooking(DEMO_BOOKING)
      }
    }
    load()
    return () => {
      alive = false
    }
  }, [reference])

  if (!booking) {
    return (
      <div className="portal portal--loading">
        <p className="portal__loading">Loading your trip...</p>
      </div>
    )
  }

  const shortName = booking.location
    ? booking.location.split(',').pop().trim()
    : (booking.retreat_name || '').split(' ')[0]

  const partySize = booking.party_size || 1
  const suites = Math.ceil(partySize / 2)
  const dateRange = booking.check_in ? formatRange(booking.check_in) : 'Dates to be confirmed'
  const total = Number(booking.total) || 0
  const balance = total * 0.9
  const deposit = total - balance
  const forms = booking.consultation_forms || []
  const consultationDone = booking.consultation_status === 'submitted'

  const travellers = Array.from({ length: Math.min(partySize, 2) }, (_, i) => {
    const base = TRAVELLERS[i] || TRAVELLERS[0]
    return {
      ...base,
      // The booking's contact is always the lead traveller.
      name: i === 0 ? booking.contact_name || base.name : base.name,
    }
  })

  return (
    <div className="portal">
      <aside className="portal-sidebar">
        <div className="portal-brand">
          <span className="portal-brand__mark">S</span>
          <span className="portal-brand__name">Saffron Consult</span>
        </div>

        <nav className="portal-nav" aria-label="Portal">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              className={({ isActive }) =>
                `portal-nav__link${isActive ? ' is-active' : ''}`
              }
            >
              <Icon name={item.icon} size={18} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="portal-help">
          <p className="portal-help__title">Need a hand?</p>
          <p className="portal-help__text">Yara replies within about 2 hours.</p>
          <Link to="/app/messages" className="portal-help__link">
            Message Yara <Icon name="arrowRight" size={14} />
          </Link>
        </div>
      </aside>

      <main className="portal-main">
        <header className="portal-header">
          <div className="portal-header__top">
            <div className="portal-header__ref">
              <span className="portal-header__code">{booking.reference}</span>
              <span className="portal-header__place">{shortName}</span>
            </div>
            <div className="portal-header__actions">
              <span className={`portal-badge portal-badge--${booking.status}`}>
                {booking.status === 'confirmed' ? 'Confirmed' : 'Pending'}
              </span>
              <button type="button" className="portal-btn portal-btn--ghost">
                <Icon name="share" size={16} /> Share
              </button>
            </div>
          </div>

          <h1 className="portal-header__title">{booking.retreat_name}</h1>
          <p className="portal-header__meta">
            <span className="portal-header__meta-item">
              <Icon name="calendar" size={16} /> {dateRange}
            </span>
            <span className="portal-header__meta-item">
              <Icon name="location" size={16} /> {booking.location || shortName}
            </span>
            <span className="portal-header__meta-item">
              <Icon name="users" size={16} /> {partySize} adult{partySize === 1 ? '' : 's'}, {suites} suite{suites === 1 ? '' : 's'}
            </span>
          </p>
        </header>

        <div className="portal-tabs" role="tablist">
          {TABS.map((t) => (
            <button
              type="button"
              role="tab"
              aria-selected={tab === t.key}
              key={t.key}
              className={`portal-tab${tab === t.key ? ' is-active' : ''}`}
              onClick={() => setTab(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="portal-panel">
          {tab === 'itinerary' && (
            <>
              <div className="portal-panel__head">
                <div>
                  <h2>Day by day</h2>
                  <p>Confirmed with the retreat for your stay</p>
                </div>
                <button type="button" className="portal-btn portal-btn--ghost">
                  <Icon name="download" size={16} /> Download
                </button>
              </div>

              <div className="portal-timeline">
                {DAYS.map((d) => (
                  <div className="portal-day" key={d.day}>
                    <span className="portal-day__label">{d.day}</span>
                    <h3 className="portal-day__title">{d.title}</h3>
                    <p className="portal-day__desc">{d.desc}</p>
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === 'payments' && (
            <>
              <div className="portal-panel__head">
                <div>
                  <h2>Balance due</h2>
                  <p>What is left to pay before your check-in.</p>
                </div>
              </div>

              <div className="portal-pay">
                <p className="portal-pay__label">Outstanding balance</p>
                <p className="portal-pay__amount">{formatNgn(balance)}</p>
                <p className="portal-pay__due">Due 17 March 2026</p>
                <p className="portal-pay__note">
                  Pay in full to keep your suite. Free cancellation until 3 March.
                </p>
                <button type="button" className="portal-btn portal-btn--primary">
                  See plan <Icon name="arrowRight" size={16} />
                </button>
              </div>

              <div className="portal-schedule">
                <div className="portal-schedule__row">
                  <span className="portal-schedule__name portal-schedule__name--paid">
                    <Icon name="check" size={16} /> Deposit paid
                  </span>
                  <span className="portal-schedule__amount">{formatNgn(deposit)}</span>
                  <span className="portal-schedule__date">4 February 2026</span>
                </div>
                <div className="portal-schedule__row">
                  <span className="portal-schedule__name">Final balance due</span>
                  <span className="portal-schedule__amount">{formatNgn(balance)}</span>
                  <span className="portal-schedule__date">17 March 2026</span>
                </div>
              </div>
            </>
          )}

          {tab === 'documents' && (
            <>
              <div className="portal-panel__head">
                <div>
                  <h2>Travel documents</h2>
                  <p>2 of 4 ready, 1 needs your attention</p>
                </div>
                <button type="button" className="portal-btn portal-btn--ghost">
                  <Icon name="upload" size={16} /> Upload
                </button>
              </div>

              <div className="portal-docs">
                {DOCUMENTS.map((doc) => (
                  <div className="portal-doc" key={doc.title}>
                    <span className="portal-doc__icon">
                      <Icon name={doc.icon} size={20} />
                    </span>
                    <div className="portal-doc__body">
                      <p className="portal-doc__title">{doc.title}</p>
                      <p className="portal-doc__meta">{doc.meta}</p>
                    </div>
                    <span className={`portal-doc__status portal-doc__status--${doc.statusKey}`}>
                      {doc.status}
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === 'travellers' && (
            <>
              <div className="portal-panel__head">
                <div>
                  <h2>Travellers</h2>
                  <p>Who is on this trip, and how complete their details are.</p>
                </div>
              </div>

              <div className="portal-travellers">
                {travellers.map((t) => (
                  <div className="portal-traveller" key={t.name}>
                    <div className="portal-traveller__head">
                      <span className="portal-traveller__avatar">{initials(t.name)}</span>
                      <div className="portal-traveller__identity">
                        <p className="portal-traveller__name">{t.name}</p>
                        <p className="portal-traveller__role">{t.role}</p>
                      </div>
                      <span className={`portal-badge portal-badge--${t.complete ? 'complete' : 'incomplete'}`}>
                        {t.complete ? 'Complete' : 'Incomplete'}
                      </span>
                    </div>

                    <div className="portal-fields">
                      <div className="portal-field">
                        <span className="portal-field__label">Full name as on passport</span>
                        <span className="portal-field__value">{t.name}</span>
                      </div>
                      <div className="portal-field">
                        <span className="portal-field__label">Date of birth</span>
                        <span className="portal-field__value">{t.dob}</span>
                      </div>
                      <div className="portal-field">
                        <span className="portal-field__label">Passport number</span>
                        <span className="portal-field__value">{t.passport}</span>
                      </div>
                      <div className="portal-field">
                        <span className="portal-field__label">Dietary needs</span>
                        <span className="portal-field__value">{t.dietary}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === 'wellness' && (
            <>
              <div className="portal-panel__head">
                <div>
                  <h2>Wellness questionnaire</h2>
                  <p>How each traveller likes to rest, so we can tailor the trip.</p>
                </div>
              </div>

              {consultationDone ? (
                forms.length > 0 ? (
                  <div className="portal-consult">
                    {forms.map((f) => (
                      <div className="portal-consult__row" key={f.traveler_index}>
                        <strong>Traveller {f.traveler_index + 1}</strong>
                        <span>{ACTIVITY_LABEL[f.activity_level] || f.activity_level} activity</span>
                        <span>{f.dietary_requirements ? `Diet: ${f.dietary_requirements}` : 'No dietary notes'}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="portal-consult__empty">Your preferences are saved.</p>
                )
              ) : (
                <div className="portal-consult">
                  <p className="portal-consult__empty">
                    Tell us a little about each traveller so we can shape the retreat around you.
                  </p>
                  <Link to={`/app/trips/${reference}/consultation`} className="portal-btn portal-btn--primary">
                    Complete questionnaire <Icon name="arrowRight" size={16} />
                  </Link>
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  )
}
