import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getBooking, getMessages, sendMessage } from '../api.js'
import { useAuth } from '../auth.jsx'
import Icon from '../components/Icon.jsx'

function formatTime(iso) {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
}

export default function Conversation() {
  const { reference } = useParams()
  const { user } = useAuth()

  const [booking, setBooking] = useState(null)
  const [messages, setMessages] = useState(null)
  const [text, setText] = useState('')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const endRef = useRef(null)

  useEffect(() => {
    let alive = true
    getBooking(reference)
      .then((b) => { if (alive) setBooking(b) })
      .catch(() => {})
    getMessages(reference)
      .then((m) => { if (alive) setMessages(m) })
      .catch(() => { if (alive) setMessages([]) })
    return () => { alive = false }
  }, [reference])

  // Keep the newest message in view as the conversation grows.
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  async function submit(e) {
    e.preventDefault()
    const value = text.trim()
    if (!value || sending) return
    setError('')
    setSending(true)
    try {
      const sent = await sendMessage(reference, value)
      setMessages((prev) => [...(prev || []), sent])
      setText('')
      // On the static demo the consultant replies automatically; wait briefly
      // and refresh so the reply appears.
      setTimeout(async () => {
        try {
          const latest = await getMessages(reference)
          setMessages(latest)
        } catch {
          // Ignore; the sent message is already shown.
        }
      }, 1400)
    } catch (err) {
      setError(err.message || 'Could not send the message.')
    } finally {
      setSending(false)
    }
  }

  if (!booking || messages === null) {
    return (
      <section className="section section--white">
        <div className="container"><p>Loading your conversation...</p></div>
      </section>
    )
  }

  return (
    <section className="section section--white">
      <div className="container">
        <div className="conversation">
          <Link to="/app/messages" className="article-back">
            <Icon name="arrowLeft" size={16} /> All conversations
          </Link>

          <div className="conversation__head">
            <div className="chat-row__avatar">
              <Icon name="mail" size={20} />
            </div>
            <div>
              <h1>{booking.retreat_name}</h1>
              <p>Your wellness consultant · {booking.reference}</p>
            </div>
          </div>

          <div className="conversation__thread">
            {messages.map((m) => {
              const mine = m.sender_role === 'customer'
              return (
                <div className={`bubble ${mine ? 'bubble--mine' : 'bubble--theirs'}`} key={m.id}>
                  <p>{m.text}</p>
                  <span className="bubble__time">{formatTime(m.created_at)}</span>
                </div>
              )
            })}
            <div ref={endRef} />
          </div>

          <form className="conversation__composer" onSubmit={submit}>
            <input
              className="field__input"
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={`Message your consultant${user?.name ? `, ${user.name.split(' ')[0]}` : ''}...`}
              aria-label="Message"
            />
            <button type="submit" className="btn btn--primary" disabled={sending || !text.trim()}>
              {sending ? 'Sending...' : 'Send'}
            </button>
          </form>

          {error && <p className="auth__error" role="alert">{error}</p>}
        </div>
      </div>
    </section>
  )
}
