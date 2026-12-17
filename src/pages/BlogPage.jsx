import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { getPosts, getTopicCounts } from '../lib/blog'
import { TOPIC_SLUG, TOPICS, topicFromParam } from '../lib/blogModel'
import {
  POSTS_PER_PAGE,
  emptyTopicCopy,
  gridPosts,
  nextShown,
  selectFeatured,
} from '../lib/blogView'
import { FeaturedPost, PostCard } from '../components/blog/PostCard'
import '../blog.css'
import Footer from '../components/Footer'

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

export default function BlogPage() {
  const [params, setParams] = useSearchParams()
  const preview = params.get('preview') === '1'
  const topic = topicFromParam(params.get('topic'))
  const posts = getPosts({ preview, topic: topic || undefined })
  const counts = getTopicCounts({ preview })
  const total = TOPICS.reduce((sum, name) => sum + counts[name], 0)
  const featured = topic ? null : selectFeatured(getPosts({ preview }))
  const grid = gridPosts(posts, topic)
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
                <li aria-current="page">News &amp; Insights</li>
              </ol>
            </nav>
            <h1 className="bl-h1">News &amp; Insights</h1>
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
                {visible.map((post, index) => (
                  <PostCard key={post.slug} post={post} id={`blog-card-${index}`} />
                ))}
              </div>
            )}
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
