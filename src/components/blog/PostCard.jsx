import { Link } from 'react-router-dom'
import { products } from '../../data/products'
import { formatPostDate } from '../../lib/blogView'
import BlogCover from './BlogCover'

function Meta({ post }) {
  return (
    <p className="bl-card-meta">
      <time dateTime={post.date}>{formatPostDate(post.date)}</time>
      <span aria-hidden="true"> · </span>
      <span>{post.readingTime} min read</span>
    </p>
  )
}

function Tags({ post, featured = false }) {
  const product = post.product ? products[post.product] : null
  return (
    <div className="bl-tags">
      <span className="bl-tag">{post.topic}</span>
      {featured ? <span className="bl-tag bl-tag-featured">Featured</span> : null}
      {product && !featured ? <span className="bl-tag bl-tag-product">{product.tag}</span> : null}
      {post.status === 'draft' ? <span className="bl-tag bl-tag-draft">Draft</span> : null}
    </div>
  )
}

export function FeaturedPost({ post }) {
  return (
    <article className="bl-feature">
      <BlogCover post={post} variant="feature" priority />
      <div className="bl-feature-body">
        <Tags post={post} featured />
        <h2 className="bl-feature-title">{post.title}</h2>
        <p className="bl-feature-summary">{post.summary}</p>
        <Meta post={post} />
        <Link className="bl-read" to={`/blog/${post.slug}`}>
          Read the story
        </Link>
      </div>
    </article>
  )
}

export function PostCard({ post, id }) {
  return (
    <article className="bl-card" id={id}>
      <BlogCover post={post} variant="card" />
      <div className="bl-card-body">
        <Tags post={post} />
        <h2 className="bl-card-title">
          <Link to={`/blog/${post.slug}`}>{post.title}</Link>
        </h2>
        <p className="bl-card-summary">{post.summary}</p>
        <Meta post={post} />
      </div>
    </article>
  )
}
