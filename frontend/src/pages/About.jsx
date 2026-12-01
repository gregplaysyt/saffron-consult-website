import { useEffect, useState } from 'react'
import { getTeam } from '../api.js'
import Stat from '../components/Stat.jsx'
import TeamCard from '../components/TeamCard.jsx'
import CtaBand from '../components/CtaBand.jsx'
import SectionHeading from '../components/SectionHeading.jsx'

const HOW_WE_WORK = [
  {
    title: 'One consultant, start to finish',
    body: 'The person who takes your first call plans the route, checks the paperwork and answers the phone while you are away. No handovers.',
  },
  {
    title: 'Paperwork before it is urgent',
    body: 'Visas and entry rules are checked against your passport at the outline stage, not three weeks before departure.',
  },
  {
    title: 'We say no when a trip does not work',
    body: 'If the season, the budget or the pace is wrong, we say so and propose something else. A bad itinerary costs us both.',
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
        <div className="container">
          <p className="eyebrow">About Saffron Consult</p>
          <h1>A small consultancy that would rather over-plan than improvise.</h1>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="stats-strip stats-strip--about">
            <Stat value="14" label="years" />
            <Stat value="38" label="countries" />
            <Stat value="4.9/5" label="rating" />
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <SectionHeading eyebrow="How we work" title="Three things we do differently." />
          <div className="grid grid-3">
            {HOW_WE_WORK.map((item, index) => (
              <article className="how-card card" key={item.title}>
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
            title="Four consultants, one shared map."
            intro="Between us we have lived in six of the countries we sell and travelled most of the rest."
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
