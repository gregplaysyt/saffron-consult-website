import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getRetreatBySlug } from '../api.js'
import { useCart } from '../cart.jsx'
import Icon from '../components/Icon.jsx'
import { formatNgn } from './Retreats.jsx'

const MAX_PARTY = 8

function formatDate(iso) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric',
  })
}

export default function BookRetreat() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { setRetreat } = useCart()

  const [retreat, setRetreatState] = useState(null)
  const [date, setDate] = useState(null)
  const [partySize, setPartySize] = useState(1)
  const [error, setError] = useState('')

  useEffect(() => {
    let alive = true
    getRetreatBySlug(slug)
      .then((r) => { if (alive) setRetreatState(r) })
      .catch(() => { if (alive) setError('That retreat was not found.') })
    return () => { alive = false }
  }, [slug])

  const selectedDate = useMemo(
    () => retreat?.offered_dates.find((d) => d.date === date),
    [retreat, date],
  )
  const availability = selectedDate?.maxAvailability ?? 0
  const overCapacity = date !== null && partySize > availability

  function submit(e) {
    e.preventDefault()
    if (!date || !selectedDate) {
      setError('Please choose a check-in date.')
      return
    }
    if (overCapacity) {
      setError('There are not enough spaces for your party size.')
      return
    }
    setRetreat({
      slug: retreat.slug,
      name: retreat.name,
      date,
      partySize,
      pricePerPerson: selectedDate.pricePerPerson,
      durationNights: retreat.duration_nights,
    })
    navigate('/cart')
  }

  if (!retreat) {
    return (
      <section className="section section--white">
        <div className="container">{error ? <p>{error}</p> : <p>Loading...</p>}</div>
      </section>
    )
  }

  return (
    <section className="section section--white">
      <div className="container">
        <Link to={`/retreats/${retreat.slug}`} className="article-back">
          <Icon name="arrowLeft" size={16} /> Back to retreat details
        </Link>

        <div className="book">
          <div className="book__head">
            <p className="eyebrow">Book a trip</p>
            <h1>{retreat.name}</h1>
            <p className="book__sub">{retreat.location} · {retreat.duration_nights} nights</p>
          </div>

          {error && <p className="auth__error" role="alert">{error}</p>}

          <form onSubmit={submit} className="book__form">
            <fieldset className="book__fieldset">
              <legend>Choose a check-in date</legend>
              <div className="book__dates">
                {retreat.offered_dates.map((d) => {
                  const selected = d.date === date
                  return (
                    <button
                      type="button"
                      key={d.date}
                      onClick={() => { setDate(d.date); setError('') }}
                      aria-pressed={selected}
                      className={`book__date ${selected ? 'is-selected' : ''}`}
                    >
                      <span className="book__date-main">{formatDate(d.date)}</span>
                      <span className="book__date-sub">{d.maxAvailability} spaces left</span>
                      <span className="book__date-price">{formatNgn(d.pricePerPerson)} / person</span>
                    </button>
                  )
                })}
              </div>
            </fieldset>

            <fieldset className="book__fieldset">
              <legend>Party size</legend>
              <div className="book__party">
                <button type="button" onClick={() => setPartySize((v) => Math.max(1, v - 1))} disabled={partySize <= 1} aria-label="Fewer travellers">−</button>
                <span className="book__party-count">{partySize}</span>
                <button type="button" onClick={() => setPartySize((v) => Math.min(MAX_PARTY, v + 1))} disabled={partySize >= MAX_PARTY} aria-label="More travellers">+</button>
                <span className="book__party-label">traveller{partySize === 1 ? '' : 's'}</span>
              </div>
              {date && overCapacity && (
                <p className="book__warn">Only {availability} spaces left for this date.</p>
              )}
            </fieldset>

            <button type="submit" className="btn btn--primary" style={{ alignSelf: 'start' }}>
              Continue to flights <Icon name="arrowRight" size={18} />
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
