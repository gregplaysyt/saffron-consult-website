import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getRetreatBySlug } from '../api.js'
import Icon from '../components/Icon.jsx'
import { formatNgn } from './Retreats.jsx'

export default function RetreatDetail() {
  const { slug } = useParams()
  const [retreat, setRetreat] = useState(null)
  const [loading, setLoading] = useState(true)
  const [missing, setMissing] = useState(false)

  useEffect(() => {
    let alive = true
    setLoading(true)
    setMissing(false)
    getRetreatBySlug(slug)
      .then((r) => { if (alive) setRetreat(r) })
      .catch(() => { if (alive) setMissing(true) })
      .finally(() => { if (alive) setLoading(false) })
    return () => { alive = false }
  }, [slug])

  if (loading) {
    return <section className="section section--white"><div className="container"><p>Loading retreat...</p></div></section>
  }

  if (missing || !retreat) {
    return (
      <section className="section section--white">
        <div className="container">
          <h1>Retreat not found</h1>
          <Link to="/retreats" className="btn btn--navy" style={{ marginTop: 20 }}>Back to retreats</Link>
        </div>
      </section>
    )
  }

  const fromPrice = Math.min(...retreat.offered_dates.map((d) => d.pricePerPerson))

  return (
    <>
      <section className="page-header">
        <div className="page-header__bg" aria-hidden="true" style={{ backgroundImage: `url(${retreat.thumbnail_path})` }} />
        <div className="container">
          <Link to="/retreats" className="article-back">
            <Icon name="arrowLeft" size={16} /> All retreats
          </Link>
          <p className="eyebrow">{retreat.region}</p>
          <h1>{retreat.name}</h1>
          <p className="page-header__lead">{retreat.location} · {retreat.duration_nights} nights · from {formatNgn(fromPrice)} / person</p>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="retreat-detail">
            <div className="retreat-detail__main reveal">
              <h2>About this retreat</h2>
              <p>{retreat.full_description}</p>

              <h3>What is included</h3>
              <ul className="retreat-detail__list">
                {retreat.included_services.map((s) => (
                  <li key={s}><Icon name="check" size={16} /> {s}</li>
                ))}
              </ul>

              <div className="retreat-detail__meta">
                <div>
                  <span className="eyebrow">Meals</span>
                  <p>{retreat.meal_plan}</p>
                </div>
                <div>
                  <span className="eyebrow">Stay</span>
                  <p>{retreat.accommodation_type}</p>
                </div>
              </div>
            </div>

            <aside className="retreat-detail__aside reveal">
              <div className="retreat-detail__card">
                <p className="retreat-detail__price">{formatNgn(fromPrice)} <span>/ person</span></p>
                <p className="retreat-detail__note">{retreat.duration_nights} nights · prices vary by date</p>
                <Link to={`/book/${retreat.slug}`} className="btn btn--primary" style={{ width: '100%', justifyContent: 'center' }}>
                  Book this retreat <Icon name="arrowRight" size={18} />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
