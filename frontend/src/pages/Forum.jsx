import { useEffect, useState } from 'react'
import { getForumThreads, getForumStats } from '../api.js'
import ThreadRow from '../components/ThreadRow.jsx'
import Stat from '../components/Stat.jsx'
import Icon from '../components/Icon.jsx'

const CATEGORIES = ['All threads', 'Retreats', 'Spa and wellness', 'Solo travel', 'Digital detox', 'Budget']

function formatNumber(value) {
  return Number(value).toLocaleString('en-US')
}

export default function Forum() {
  const [threads, setThreads] = useState([])
  const [stats, setStats] = useState(null)
  const [category, setCategory] = useState('All threads')
  const [query, setQuery] = useState('')

  useEffect(() => {
    getForumThreads().then(setThreads)
    getForumStats().then(setStats)
  }, [])

  const searchTerm = query.trim().toLowerCase()
  const visible = threads.filter((thread) => {
    const inCategory = category === 'All threads' || thread.category === category
    const inSearch =
      !searchTerm ||
      [thread.title, thread.category, thread.author_name].some((value) =>
        value.toLowerCase().includes(searchTerm)
      )
    return inCategory && inSearch
  })

  return (
    <>
      <section className="page-header">
        <div
          className="page-header__bg"
          aria-hidden="true"
          style={{ backgroundImage: 'url(images/hero-community.svg)' }}
        />
        <div className="container">
          <p className="eyebrow">Community</p>
          <h1>Ask people who have actually rested there.</h1>
          <p className="sub">
            Travellers and our designers, answering each other. Retreats, spa stays, budgets and
            the small things nobody puts in a guidebook.
          </p>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="forum-toolbar">
            <div className="forum-search">
              <Icon name="search" size={20} />
              <input
                type="search"
                placeholder="Search threads and replies"
                aria-label="Search threads and replies"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <button type="button" className="btn btn--primary">
              Start a thread
            </button>
          </div>

          {stats && (
            <div className="stats-strip reveal">
              <Stat value={formatNumber(stats.members)} label="members" />
              <Stat value={formatNumber(stats.threads)} label="threads" />
              <Stat value={formatNumber(stats.replies_today)} label="replies today" />
              <Stat value={formatNumber(stats.consultants)} label="consultants answering" />
            </div>
          )}

          <div className="chips" role="tablist" aria-label="Filter threads">
            {CATEGORIES.map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={category === item}
                className={`chip ${category === item ? 'is-active' : ''}`}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          {visible.length > 0 ? (
            <div className="thread-list">
              {visible.map((thread) => (
                <ThreadRow key={thread.id} thread={thread} />
              ))}
            </div>
          ) : (
            <p className="empty">No threads match your search.</p>
          )}
        </div>
      </section>
    </>
  )
}
