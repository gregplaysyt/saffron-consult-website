import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getNews } from '../api.js'
import Icon from '../components/Icon.jsx'

function formatDate(iso) {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return iso
  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

// The article body arrives as an array of paragraphs from the bundled data,
// or as a string with blank-line separators from the Django API.
function toParagraphs(body) {
  if (!body) return []
  if (Array.isArray(body)) return body
  return body.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
}

export default function Article() {
  const { slug } = useParams()
  const [article, setArticle] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let alive = true
    getNews().then((articles) => {
      if (!alive) return
      const match = articles.find((a) => (a.slug || String(a.id)) === slug)
      setArticle(match || null)
      setLoading(false)
    })
    return () => {
      alive = false
    }
  }, [slug])

  if (loading) {
    return (
      <section className="section section--white">
        <div className="container">
          <p>Loading the briefing...</p>
        </div>
      </section>
    )
  }

  if (!article) {
    return (
      <section className="section section--white">
        <div className="container">
          <h1>Briefing not found</h1>
          <p style={{ marginTop: 16 }}>That article may have moved or no longer exists.</p>
          <Link to="/travel-news" className="btn btn--navy" style={{ marginTop: 24 }}>
            Back to the Journal
          </Link>
        </div>
      </section>
    )
  }

  const paragraphs = toParagraphs(article.body)

  return (
    <>
      <section className="page-header">
        <div
          className="page-header__bg"
          aria-hidden="true"
          style={{ backgroundImage: `url(${article.image_url || 'images/hero-journal.jpg'})` }}
        />
        <div className="container">
          <Link to="/travel-news" className="article-back">
            <Icon name="arrowLeft" size={16} />
            Back to the Journal
          </Link>
          <p className="eyebrow">{article.category}</p>
          <h1>{article.title}</h1>
          <div className="article-meta">
            <span>{article.author}</span>
            <span aria-hidden="true">-</span>
            <time dateTime={article.date}>{formatDate(article.date)}</time>
            <span aria-hidden="true">-</span>
            <span>{article.read_time}</span>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="article-body reveal">
            <p className="article-body__lede">{article.excerpt}</p>
            {paragraphs.map((paragraph, index) => (
              <p className="article-body__p" key={index}>
                {paragraph}
              </p>
            ))}
            <Link to="/contact" className="btn btn--primary" style={{ marginTop: 32 }}>
              Plan a restful trip
              <Icon name="arrowRight" size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
