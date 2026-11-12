import { products } from '../../data/products'
import { productIconFor } from '../../lib/blogModel'
import { coverSources } from '../../lib/blogView'
import { CrownIcon, TopicIcon } from './BlogIcons'

const tones = {
  Guides: { background: '#EEF4F1', color: '#0E4A33', dark: false },
  'Customer stories': { background: '#F3EFE4', color: '#6B5B2E', dark: false },
  'Company news': { background: '#0E4A33', color: '#A19064', dark: true },
  Community: { background: '#003A33', color: '#A19064', dark: true },
}

export default function BlogCover({ post, variant = 'card', priority = false }) {
  const className = `bl-cover bl-cover-${variant}`

  if (!post.cover) {
    const tone = tones[post.topic] || tones.Guides
    const icon = productIconFor(post, (id) => products[id]?.icon)
    const size = variant === 'card' ? 64 : 96
    return (
      <div
        className={`${className}${tone.dark ? ' is-dark' : ''}`}
        style={{ background: tone.background, color: tone.color }}
        aria-hidden="true"
      >
        <div className="bl-cover-art">
          <TopicIcon name={icon} size={size} />
          <CrownIcon />
        </div>
      </div>
    )
  }

  const sources = coverSources(post.cover)
  const wide = variant === 'article'
  const sizes = wide
    ? '(min-width: 1080px) 1040px, 100vw'
    : variant === 'feature'
      ? '(min-width: 800px) 58vw, 100vw'
      : '(min-width: 800px) 400px, 100vw'

  return (
    <div className={className}>
      <img
        src={sources.src}
        srcSet={sources.srcSet}
        sizes={sizes}
        width="1200"
        height={wide ? '675' : '750'}
        alt={post.coverAlt || ''}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
      />
    </div>
  )
}
