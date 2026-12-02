import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from './Icon.jsx'

const RETREAT_TYPES = ['All retreats', 'Yoga', 'Spa', 'Detox']

function formatDate(iso) {
  if (!iso) return ''
  const date = new Date(`${iso}T00:00:00`)
  if (Number.isNaN(date.getTime())) return iso
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

// A Flowbite-style interactive search widget for the hero. It replaces the
// plain enquiry inputs with tabs, a destination dropdown, date pickers and a
// travellers stepper, all driven by local state.
export default function HeroFinder({ destinations = [] }) {
  const navigate = useNavigate()
  const rootRef = useRef(null)

  const [activeType, setActiveType] = useState('All retreats')
  const [open, setOpen] = useState(null) // null | 'destination' | 'travellers'
  const [query, setQuery] = useState('')
  const [destination, setDestination] = useState(null)
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [adults, setAdults] = useState(2)
  const [children, setChildren] = useState(0)

  // Close any open popover when the user clicks outside the widget.
  useEffect(() => {
    function onDocPointerDown(e) {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(null)
      }
    }
    document.addEventListener('mousedown', onDocPointerDown)
    return () => document.removeEventListener('mousedown', onDocPointerDown)
  }, [])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return destinations
    return destinations.filter((d) => `${d.name} ${d.country}`.toLowerCase().includes(q))
  }, [query, destinations])

  const guestCount = adults + children
  const travellersLabel = guestCount === 1 ? '1 traveller' : `${guestCount} travellers`

  function handleSubmit() {
    if (destination) {
      // Hand a ready-made summary to the contact form so the user never has
      // to retype what they just picked.
      const summary = [
        `${destination.name}, ${destination.country}`,
        checkIn && checkOut ? `${formatDate(checkIn)} to ${formatDate(checkOut)}` : '',
        travellersLabel,
      ]
        .filter(Boolean)
        .join(' · ')
      navigate('/contact', { state: { destination: summary } })
    } else {
      navigate('/destinations')
    }
  }

  return (
    <div className="finder" ref={rootRef}>
      <div className="finder__tabs" role="tablist" aria-label="Retreat type">
        {RETREAT_TYPES.map((type) => (
          <button
            key={type}
            type="button"
            role="tab"
            aria-selected={activeType === type}
            className={`finder__tab${activeType === type ? ' finder__tab--active' : ''}`}
            onClick={() => setActiveType(type)}
          >
            {type}
          </button>
        ))}
      </div>

      <div className="finder__fields">
        <div
          className={`finder__field${open === 'destination' ? ' finder__field--open' : ''}`}
          onClick={() => setOpen(open === 'destination' ? null : 'destination')}
        >
          <span className="finder__field-icon">
            <Icon name="location" size={20} />
          </span>
          <div className="finder__field-body">
            <span className="finder__field-label">Destination</span>
            <span className={`finder__field-value${destination ? '' : ' finder__field-value--placeholder'}`}>
              {destination ? destination.name : 'Where do you want to rest?'}
            </span>
          </div>
          <Icon name="chevronDown" size={18} className="finder__chevron" />
        </div>

        <div className="finder__field finder__field--dates">
          <span className="finder__field-icon">
            <Icon name="calendar" size={20} />
          </span>
          <div className="finder__field-body">
            <span className="finder__field-label">Check in - Check out</span>
            <div className="finder__date-row">
              <input
                type="date"
                aria-label="Check in"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
              />
              <span className="finder__date-sep" aria-hidden="true">
                to
              </span>
              <input
                type="date"
                aria-label="Check out"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div
          className={`finder__field${open === 'travellers' ? ' finder__field--open' : ''}`}
          onClick={() => setOpen(open === 'travellers' ? null : 'travellers')}
        >
          <span className="finder__field-icon">
            <Icon name="users" size={20} />
          </span>
          <div className="finder__field-body">
            <span className="finder__field-label">Travellers</span>
            <span className="finder__field-value">{travellersLabel}</span>
          </div>
          <Icon name="chevronDown" size={18} className="finder__chevron" />
        </div>

        <button type="button" className="btn btn--primary finder__submit" onClick={handleSubmit}>
          {destination ? 'Plan this retreat' : 'Explore retreats'}
          <Icon name={destination ? 'arrowRight' : 'search'} size={18} />
        </button>
      </div>

      {open === 'destination' && (
        <div className="finder__menu">
          <div className="finder__search">
            <Icon name="search" size={18} />
            <input
              autoFocus
              type="text"
              placeholder="Search a place or country"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="finder__options">
            {results.length === 0 ? (
              <p className="finder__empty">No matching places.</p>
            ) : (
              results.map((d) => (
                <button
                  key={d.id || d.name}
                  type="button"
                  className="finder__option"
                  onClick={() => {
                    setDestination(d)
                    setOpen(null)
                    setQuery('')
                  }}
                >
                  <span className="finder__option-name">{d.name}</span>
                  <span className="finder__option-country">{d.country}</span>
                </button>
              ))
            )}
          </div>
        </div>
      )}

      {open === 'travellers' && (
        <div className="finder__stepper">
          <div className="finder__counter">
            <div className="finder__counter-info">
              <span className="finder__counter-label">Adults</span>
              <span className="finder__counter-sub">Age 13 and up</span>
            </div>
            <div className="finder__counter-controls">
              <button
                type="button"
                className="finder__count-btn"
                onClick={() => setAdults((n) => Math.max(1, n - 1))}
                disabled={adults <= 1}
                aria-label="Fewer adults"
              >
                <Icon name="minus" size={16} />
              </button>
              <span className="finder__count">{adults}</span>
              <button
                type="button"
                className="finder__count-btn"
                onClick={() => setAdults((n) => n + 1)}
                aria-label="More adults"
              >
                <Icon name="plus" size={16} />
              </button>
            </div>
          </div>

          <div className="finder__counter">
            <div className="finder__counter-info">
              <span className="finder__counter-label">Children</span>
              <span className="finder__counter-sub">Age 0 to 12</span>
            </div>
            <div className="finder__counter-controls">
              <button
                type="button"
                className="finder__count-btn"
                onClick={() => setChildren((n) => Math.max(0, n - 1))}
                disabled={children <= 0}
                aria-label="Fewer children"
              >
                <Icon name="minus" size={16} />
              </button>
              <span className="finder__count">{children}</span>
              <button
                type="button"
                className="finder__count-btn"
                onClick={() => setChildren((n) => n + 1)}
                aria-label="More children"
              >
                <Icon name="plus" size={16} />
              </button>
            </div>
          </div>

          <button type="button" className="finder__done" onClick={() => setOpen(null)}>
            Done
          </button>
        </div>
      )}
    </div>
  )
}
