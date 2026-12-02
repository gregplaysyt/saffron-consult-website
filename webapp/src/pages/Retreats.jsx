import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getRetreats } from '../api.js'
import Icon from '../components/Icon.jsx'

const ngn = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 })
export const formatNgn = (n) => ngn.format(n)

export default function Retreats() {
  const [retreats, setRetreats] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let alive = true
    getRetreats().then((data) => {
      if (!alive) return
      setRetreats(data)
      setLoading(false)
    })
    return () => { alive = false }
  }, [])

  return (
    <>
      <section className="page-header">
        <div className="page-header__bg" aria-hidden="true" style={{ backgroundImage: 'url(images/hero-destinations.jpg)' }} />
        <div className="container">
          <p className="eyebrow">Discover retreats</p>
          <h1>Find your next reset.</h1>
          <p className="page-header__lead">Hand-picked wellness retreats across Nigeria, ready to book.</p>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          {loading ? (
            <p>Loading retreats...</p>
          ) : (
            <div className="retreat-grid">
              {retreats.map((r) => (
                <Link to={`/retreats/${r.slug}`} className="retreat-card reveal" key={r.slug}>
                  <div className="retreat-card__media">
                    <img src={r.thumbnail_path} alt={r.name} loading="lazy" />
                  </div>
                  <div className="retreat-card__body">
                    <div className="retreat-card__tags">
                      {r.focus_areas.slice(0, 3).map((f) => (
                        <span className="tag tag--navy" key={f}>{f}</span>
                      ))}
                    </div>
                    <h3>{r.name}</h3>
                    <p className="retreat-card__loc">
                      <Icon name="location" size={14} /> {r.location} · {r.duration_nights} nights
                    </p>
                    <p className="retreat-card__desc">{r.short_description}</p>
                    <div className="retreat-card__foot">
                      <span className="retreat-card__price">{formatNgn(r.price_per_person)} <em>/ person</em></span>
                      <span className="retreat-card__cta">View retreat <Icon name="arrowRight" size={14} /></span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
