import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getBooking, submitConsultation } from '../api.js'
import Icon from '../components/Icon.jsx'

const ACTIVITY_LEVELS = [
  { value: 'gentle', label: 'Gentle', hint: 'Yoga, spa and slow walks' },
  { value: 'moderate', label: 'Moderate', hint: 'Some movement and light hikes' },
  { value: 'active', label: 'Active', hint: 'Energising sessions and treks' },
]

const EMPTY_FORM = {
  dietaryRequirements: '',
  activityLevel: 'gentle',
  preferredSpaTreatments: '',
  medicalNotes: '',
  preferredContactTime: '',
}

export default function Consultation() {
  const { reference } = useParams()
  const navigate = useNavigate()

  const [booking, setBooking] = useState(null)
  const [missing, setMissing] = useState(false)
  const [forms, setForms] = useState([])
  const [status, setStatus] = useState('idle') // idle | working | error
  const [error, setError] = useState('')

  useEffect(() => {
    let alive = true
    getBooking(reference)
      .then((b) => {
        if (!alive) return
        setBooking(b)
        const existing = b.consultation_forms || []
        const filled = Array.from({ length: b.party_size }, (_, i) => ({
          ...EMPTY_FORM,
          ...(existing[i] || {}),
        }))
        setForms(filled)
      })
      .catch(() => { if (alive) setMissing(true) })
    return () => { alive = false }
  }, [reference])

  function update(index, field, value) {
    setForms((prev) => prev.map((f, i) => (i === index ? { ...f, [field]: value } : f)))
  }

  async function submit(e) {
    e.preventDefault()
    setError('')
    setStatus('working')
    try {
      await submitConsultation(reference, forms)
      navigate(`/app/trips/${reference}`)
    } catch (err) {
      setStatus('error')
      setError(err.message || 'Could not save your questionnaire.')
    }
  }

  if (missing) {
    return (
      <section className="section section--white">
        <div className="container">
          <h1>Booking not found</h1>
          <Link to="/app/trips" className="btn btn--primary" style={{ marginTop: 16 }}>
            Back to my trips
          </Link>
        </div>
      </section>
    )
  }

  if (!booking || forms.length === 0) {
    return (
      <section className="section section--white">
        <div className="container"><p>Loading your questionnaire...</p></div>
      </section>
    )
  }

  return (
    <section className="section section--white">
      <div className="container">
        <Link to={`/app/trips/${booking.reference}`} className="article-back">
          <Icon name="arrowLeft" size={16} /> Back to booking
        </Link>

        <div className="consult">
          <div className="consult__head">
            <p className="eyebrow">Wellness questionnaire</p>
            <h1>Tell us about your group</h1>
            <p className="consult__sub">
              {booking.retreat_name} · {booking.party_size} traveller{booking.party_size === 1 ? '' : 's'}.
              One short section per person, so we can shape the retreat around everyone.
            </p>
          </div>

          <form onSubmit={submit} className="consult__form">
            {forms.map((f, i) => (
              <fieldset className="consult__traveller" key={i}>
                <legend>
                  <span className="consult__number">{i + 1}</span>
                  Traveller {i + 1}
                </legend>

                <label className="field">
                  <span className="field__label">Dietary requirements</span>
                  <input
                    className="field__input"
                    type="text"
                    value={f.dietaryRequirements}
                    onChange={(e) => update(i, 'dietaryRequirements', e.target.value)}
                    placeholder="Vegetarian, no nuts, halal..."
                  />
                </label>

                <div className="field">
                  <span className="field__label">Preferred activity level</span>
                  <div className="consult__levels">
                    {ACTIVITY_LEVELS.map((lvl) => (
                      <button
                        type="button"
                        key={lvl.value}
                        className={`consult__level ${f.activityLevel === lvl.value ? 'is-selected' : ''}`}
                        onClick={() => update(i, 'activityLevel', lvl.value)}
                        aria-pressed={f.activityLevel === lvl.value}
                      >
                        <strong>{lvl.label}</strong>
                        <span>{lvl.hint}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <label className="field">
                  <span className="field__label">Preferred spa treatments</span>
                  <input
                    className="field__input"
                    type="text"
                    value={f.preferredSpaTreatments}
                    onChange={(e) => update(i, 'preferredSpaTreatments', e.target.value)}
                    placeholder="Massage, facial, thermal bath..."
                  />
                </label>

                <label className="field">
                  <span className="field__label">Anything we should know? (optional)</span>
                  <textarea
                    className="field__input"
                    rows={3}
                    value={f.medicalNotes}
                    onChange={(e) => update(i, 'medicalNotes', e.target.value)}
                    placeholder="Medical notes, injuries, or anything that affects your comfort."
                  />
                </label>

                <label className="field">
                  <span className="field__label">Best time to reach you</span>
                  <input
                    className="field__input"
                    type="text"
                    value={f.preferredContactTime}
                    onChange={(e) => update(i, 'preferredContactTime', e.target.value)}
                    placeholder="Weekday mornings, evenings after 6pm..."
                  />
                </label>
              </fieldset>
            ))}

            {error && <p className="auth__error" role="alert">{error}</p>}

            <button type="submit" className="btn btn--primary" disabled={status === 'working'}>
              {status === 'working' ? 'Saving...' : 'Save questionnaire'}
              {status !== 'working' && <Icon name="arrowRight" size={18} />}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
