import { useEffect, useState } from 'react'
import { getNews } from '../api.js'
import NewsCard from '../components/NewsCard.jsx'

export default function News() {
  const [articles, setArticles] = useState([])
  const [subscribed, setSubscribed] = useState(false)

  useEffect(() => {
    getNews().then(setArticles)
  }, [])

  function handleSubscribe(e) {
    e.preventDefault()
    setSubscribed(true)
  }

  return (
    <>
      <section className="page-header">
        <div className="container">
          <p className="eyebrow">Newsroom</p>
          <h1>Travel news, explained by the people who book it.</h1>
          <p className="sub">
            Border rules, airline policy and rail changes, read and summarised by our consultants.
            What it actually means for a trip you are planning.
          </p>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="digest-strip">
            <div className="digest-strip__copy">
              <h2>Weekly digest</h2>
              <p>Every Thursday, three updates that affect real itineraries. No noise.</p>
            </div>

            {subscribed ? (
              <p className="digest-strip__done">You are subscribed. See you Thursday.</p>
            ) : (
              <form className="digest-strip__form" onSubmit={handleSubscribe}>
                <label className="sr-only" htmlFor="digest-email">
                  Email address
                </label>
                <input
                  id="digest-email"
                  type="email"
                  placeholder="you@example.com"
                  required
                />
                <button type="submit" className="btn btn--primary">
                  Subscribe
                </button>
              </form>
            )}
          </div>

          <div className="news-list">
            {articles.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>

          <div className="pagination">
            <p>Showing {articles.length} of 48 updates</p>
            <div className="pagination__pages" aria-label="Pagination">
              <span className="pagination__page is-active">1</span>
              <span className="pagination__page">2</span>
              <span className="pagination__page">3</span>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
