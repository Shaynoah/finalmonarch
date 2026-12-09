import { Link } from 'react-router-dom'
import { getPosts } from '../../lib/blog'
import { coverSources, formatPostDate } from '../../lib/blogView'
import SectionHeading from './SectionHeading'
import { useInView } from './useInView'

export default function LatestNews() {
  const posts = getPosts()
    .filter((post) => post.topic !== 'Community')
    .slice(0, 3)
  const [ref, shown] = useInView()

  return (
    <section className="mh-news" aria-labelledby="mh-news-title" ref={ref}>
      <div className="mh-wrap">
        <div className="mh-news-head">
          <SectionHeading
            id="mh-news-title"
            title="Latest News & Insights"
          />
          <Link className="mh-text-link" to="/blog">View All News</Link>
        </div>
        {posts.length === 0 ? (
          <p className="mh-news-empty">No stories have been published yet.</p>
        ) : (
          <ul className={`mh-news-grid${shown ? ' is-in' : ''}`}>
            {posts.map((post) => {
              const cover = post.cover ? coverSources(post.cover) : null
              return (
                <li key={post.slug}>
                  <article className="mh-news-card">
                    <Link to={`/blog/${post.slug}`} className="mh-news-media">
                      {cover ? (
                        <img src={cover.src} srcSet={cover.srcSet} sizes="(max-width: 720px) 100vw, (max-width: 1100px) 33vw, 360px" alt={post.coverAlt || ''} loading="lazy" />
                      ) : (
                        <span className="mh-slot">Cover coming soon</span>
                      )}
                    </Link>
                    <div className="mh-news-body">
                      <p className="mh-news-meta">
                        {post.topic ? <span>{post.topic}</span> : null}
                        <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                      </p>
                      <h3>
                        <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                      </h3>
                      {post.summary ? <p className="mh-news-excerpt">{post.summary}</p> : null}
                      <Link className="mh-more" to={`/blog/${post.slug}`}>
                        Read Our Story
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </Link>
                    </div>
                  </article>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </section>
  )
}
