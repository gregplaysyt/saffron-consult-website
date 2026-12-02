import { useEffect, useState } from 'react'
import { getTeam } from '../api.js'
import Stat from '../components/Stat.jsx'
import RatingStars from '../components/RatingStars.jsx'
import TeamCard from '../components/TeamCard.jsx'
import CtaBand from '../components/CtaBand.jsx'
import SectionHeading from '../components/SectionHeading.jsx'

const HOW_WE_WORK = [
  {
    title: 'One designer, start to finish',
    body: 'The person who takes your first call plans the retreat, books the spa and answers the phone while you are away. No handovers.',
  },
  {
    title: 'Rest is scheduled, not hoped for',
    body: 'Spa time, quiet mornings and free afternoons are written into the plan, not squeezed in around everything else.',
  },
  {
    title: 'We say no when a retreat will not relax you',
    body: 'If the season, the pace or the place is wrong, we say so and propose something else. A rushed retreat helps no one.',
  },
]

export default function About() {
  const [team, setTeam] = useState([])

  useEffect(() => {
    getTeam().then(setTeam)
  }, [])

  return (
    <>
      <section className="page-header">
        <div
          className="page-header__bg"
          aria-hidden="true"
          style={{ backgroundImage: 'url(images/hero-about.jpg)' }}
        />
        <div className="container">
          <p className="eyebrow">About Saffron</p>
          <h1>A small team that plans rest as carefully as others plan adventure.</h1>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="stats-strip stats-strip--about reveal">
            <Stat value="14" label="years" />
            <Stat value="38" label="countries" />
            <RatingStars value={4.9} label="rating" />
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <SectionHeading eyebrow="How we work" title="Three things we do differently." />
          <div className="grid grid-3">
            {HOW_WE_WORK.map((item, index) => (
              <article className="how-card card reveal" key={item.title}>
                <span className="how-card__number">{String(index + 1).padStart(2, '0')}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <SectionHeading
            eyebrow="The team"
            title="Four designers, one shared idea of rest."
            intro="Between us we have rested in most of the places we sell, and tested the rest."
          />
          <div className="grid grid-4">
            {team.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand eyebrow={null} heading="Talk to one of the four." body={null} secondaryLabel={null} />
    </>
  )
}
