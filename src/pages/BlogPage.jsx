import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { contact, headOffice } from '../data/contact'
import { useOpenStatus } from '../hooks/useOpenStatus'
import { getPosts, getTopicCounts } from '../lib/blog'
import { TOPIC_SLUG, TOPICS, topicFromParam } from '../lib/blogModel'
import {
  POSTS_PER_PAGE,
  emptyTopicCopy,
  gridPosts,
  nextShown,
  selectFeatured,
  showHelpBand,
} from '../lib/blogView'
import { FeaturedPost, PostCard } from '../components/blog/PostCard'
import '../blog.css'
import Footer from '../components/Footer'

const phone = headOffice.phones.find((entry) => entry.main) || headOffice.phones[0]

function BlogSkeleton() {
  return (
    <div className="bl-grid" aria-hidden="true">
      {Array.from({ length: 3 }, (_, index) => (
        <div className="bl-skeleton" key={index}>
          <div className="bl-ph bl-ph-cover" />
          <div className="bl-ph bl-ph-line" />
          <div className="bl-ph bl-ph-line bl-ph-short" />
        </div>
      ))}
    </div>
  )
}

function HelpBand() {
  const status = useOpenStatus(contact.hours)
  return (
    <aside className="bl-help">
      <div>
        <h2>Had an accident or need to claim?</h2>
        <p className="bl-status">
          <span className={`bl-dot${status.open ? ' is-open' : ''}`} aria-hidden="true" />
          <span>{status.label}</span>
        </p>
      </div>
      <div className="bl-help-actions">
        <Link className="bl-btn bl-btn-gold" to={contact.claimsRoute}>
          Report a claim
        </Link>
        <a className="bl-btn bl-btn-line" href={phone.tel}>
          Call {phone.display}
        </a>
      </div>
    </aside>
  )
}

export default function BlogPage() {
  const [params, setParams] = useSearchParams()
  const preview = params.get('preview') === '1'
  const topic = topicFromParam(params.get('topic'))
  const posts = getPosts({ preview, topic: topic || undefined })
  const counts = getTopicCounts({ preview })
  const total = TOPICS.reduce((sum, name) => sum + counts[name], 0)
  const featured = topic ? null : selectFeatured(getPosts({ preview }))
  const grid = gridPosts(posts, topic)
  const help = showHelpBand(topic)
  const [shown, setShown] = useState(POSTS_PER_PAGE)
  const pendingFocus = useRef(null)
  const loading = false

  useEffect(() => {
    setShown(POSTS_PER_PAGE)
  }, [topic])

  useEffect(() => {
    if (pendingFocus.current == null) return
    const card = document.getElementById(`blog-card-${pendingFocus.current}`)
    const link = card?.querySelector('a')
    if (link instanceof HTMLElement) link.focus()
    pendingFocus.current = null
  }, [shown])

  const chooseTopic = (next) => {
    const nextParams = new URLSearchParams(params)
    if (next) nextParams.set('topic', next)
    else nextParams.delete('topic')
    setParams(nextParams)
  }

  const visible = grid.slice(0, shown)
  const empty = topic && grid.length === 0 ? emptyTopicCopy(topic) : null

  return (
    <>
      <div className="bl-page">
        <header className="bl-intro">
          <div className="bl-wrap">
            <nav className="bl-crumb" aria-label="Breadcrumb">
              <ol>
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li aria-current="page">Blog</li>
              </ol>
            </nav>
            <h1 className="bl-h1">The Monarch blog</h1>
            <p className="bl-intro-lead">
              Guides, customer stories and company news to help you get the most from your cover.
            </p>
            <div className="bl-topics" role="group" aria-label="Topics">
              <button type="button" className="bl-topic-btn" aria-pressed={topic === null} onClick={() => chooseTopic(null)}>
                All <span className="bl-topic-count">{total}</span>
              </button>
              {TOPICS.map((name) => (
                <button
                  key={name}
                  type="button"
                  className="bl-topic-btn"
                  aria-pressed={topic === name}
                  onClick={() => chooseTopic(TOPIC_SLUG[name])}
                >
                  {name} <span className="bl-topic-count">{counts[name]}</span>
                </button>
              ))}
            </div>
          </div>
        </header>

        <div className="bl-list">
          <div className="bl-wrap">
            {loading ? <BlogSkeleton /> : null}
            {featured ? <FeaturedPost post={featured} /> : null}
            {empty ? (
              <div className="bl-empty">
                <h2>{empty.title}</h2>
                <p>{empty.body}</p>
                <button type="button" onClick={() => chooseTopic(null)}>
                  Show all posts
                </button>
              </div>
            ) : (
              <div className="bl-grid">
                {visible.flatMap((post, index) => {
                  const card = <PostCard key={post.slug} post={post} id={`blog-card-${index}`} />
                  if (help && index === 5) return [card, <HelpBand key="help" />]
                  return [card]
                })}
                {help && visible.length > 0 && visible.length < 6 ? <HelpBand /> : null}
              </div>
            )}
            {help && empty ? (
              <div className="bl-grid bl-help-follow">
                <HelpBand />
              </div>
            ) : null}
            {help && !empty && visible.length === 0 ? (
              <div className="bl-grid">
                <HelpBand />
              </div>
            ) : null}
            {!empty && grid.length > POSTS_PER_PAGE ? (
              <div className="bl-more">
                {shown < grid.length ? (
                  <button
                    type="button"
                    onClick={() => {
                      pendingFocus.current = shown
                      setShown((count) => nextShown(count, grid.length))
                    }}
                  >
                    Load more posts
                  </button>
                ) : null}
                <p aria-live="polite">
                  Showing {Math.min(shown, grid.length)} of {grid.length}
                </p>
              </div>
            ) : null}
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
