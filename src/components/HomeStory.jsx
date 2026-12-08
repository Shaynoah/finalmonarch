import { Link } from 'react-router-dom'
import { getPosts } from '../lib/blog'
import { coverSources, selectFeatured } from '../lib/blogView'
import './HomeStory.css'

export default function HomeStory() {
  const post = selectFeatured(getPosts())
  if (!post) return null
  const sources = post.cover ? coverSources(post.cover) : null

  return (
    <section className="home-story" aria-labelledby="home-story-heading">
      <div className="container">
        <Link className="home-story-card" to={`/blog/${post.slug}`}>
          {sources ? (
            <div className="home-story-photo">
              <img
                src={sources.src}
                srcSet={sources.srcSet}
                sizes="(min-width: 800px) 480px, 100vw"
                width="1200"
                height="750"
                alt=""
                loading="lazy"
                decoding="async"
              />
            </div>
          ) : null}
          <div className="home-story-copy">
            <p className="home-story-kicker">{post.topic}</p>
            <p className="home-story-line" id="home-story-heading">
              {post.summary}
            </p>
            <span className="home-story-read">Read the story</span>
          </div>
        </Link>
      </div>
    </section>
  )
}
