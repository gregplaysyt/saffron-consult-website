import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getDestinations } from '../api.js'
import Icon from '../components/Icon.jsx'

// Mirrors the marketing site's destination list, grouped the same way.
const CONTINENTS = ['Europe', 'Asia', 'Africa', 'Americas', 'Middle East']

export default function Destinations() {
  const [destinations, setDestinations] = useState([])

  useEffect(() => {
    getDestinations().then(setDestinations)
  }, [])

  return (
    <>
      <section className="page-header">
        <div
          className="page-header__bg"
          aria-hidden="true"
          style={{ backgroundImage: 'url(images/hero-destinations.jpg)' }}
        />
        <div className="container">
          <p className="eyebrow">Destinations</p>
          <h1>Pick a place, then shape your own escape.</h1>
          <p className="sub">
            Every destination below can be turned into a retreat built around your dates and pace.
          </p>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="custom-banner">
            <div>
              <p className="eyebrow">Custom retreats</p>
              <h2>Design your own escape</h2>
              <p className="custom-banner__text">
                Tell us where and for how long. We shape the rest around you.
              </p>
            </div>
            <Link to="/custom" className="btn btn--primary">
              Design your own retreat <Icon name="arrowRight" size={18} />
            </Link>
          </div>

          {CONTINENTS.map((continent) => {
            const items = destinations.filter((d) => d.region === continent)
            if (!items.length) return null
            return (
              <div className="region-group" key={continent}>
                <div className="region-group__head">
                  <h2>{continent}</h2>
                  <span className="region-group__count">
                    {items.length} {items.length === 1 ? 'destination' : 'destinations'}
                  </span>
                </div>
                <div className="grid grid-3">
                  {items.map((d) => (
                    <article className="dest-card" key={d.id}>
                      <div className="dest-card__media">
                        <img src={d.image_url} alt={`${d.name}, ${d.country}`} loading="lazy" />
                        <span className="dest-card__region">{d.region}</span>
                      </div>
                      <div className="dest-card__body">
                        <p className="dest-card__country">{d.country}</p>
                        <h3 className="dest-card__name">{d.name}</h3>
                        {d.description && <p className="dest-card__desc">{d.description}</p>}
                        <div className="dest-card__meta">
                          <span>{d.nights}</span>
                          <span className="dest-card__price">{d.price}</span>
                        </div>
                        <Link
                          className="btn btn--navy btn--sm dest-card__cta"
                          to={`/custom?dest=${encodeURIComponent(d.name)}&nights=${encodeURIComponent(d.nights)}`}
                        >
                          Plan this escape <Icon name="arrowRight" size={16} />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </>
  )
}
