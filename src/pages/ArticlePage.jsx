import { useEffect, useRef, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import BlogBody from '../components/blog/BlogBody'
import BlogCover from '../components/blog/BlogCover'
import { CheckIcon } from '../components/blog/BlogIcons'
import { PostCard } from '../components/blog/PostCard'
import ShareButtons from '../components/blog/ShareButtons'
import Footer from '../components/Footer'
import NotFoundPage from './NotFoundPage'
import SEO from '../components/SEO'
import { products } from '../data/products'
import { SITE_URL, contact } from '../data/contact'
import { getPost, getRelated } from '../lib/blog'
import { formatPostDate, topicHref, coverSources } from '../lib/blogView'
import '../blog.css'

function useReadingProgress(articleRef) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (media.matches) return undefined
    let frame = 0
    const measure = () => {
      frame = 0
      const article = articleRef.current
      if (!article) return
      const start = article.offsetTop
      const end = start + article.offsetHeight - window.innerHeight
      const span = Math.max(end - start, 1)
      const value = Math.min(Math.max(window.scrollY - start, 0), span) / span
      setProgress(value)
    }
    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(measure)
    }
    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [articleRef])

  return progress
}

export default function ArticlePage() {
  const { slug = '' } = useParams()
  const [params] = useSearchParams()
  const preview = params.get('preview') === '1'
  const post = getPost(slug, { preview })
  const articleRef = useRef(null)
  const progress = useReadingProgress(articleRef)

  if (!post) {
    return (
      <>
        <SEO
          title="Page Not Found | The Monarch Insurance Kenya"
          description="The page you requested could not be found. Explore The Monarch Insurance products, claims, and support resources."
          noindex
        />
        <main id="main-content">
          <NotFoundPage />
        </main>
      </>
    )
  }

  const product = post.product ? products[post.product] : null
  const related = getRelated(post, 3, { preview })
  const shareUrl = typeof window !== 'undefined' ? window.location.href : `${SITE_URL}/blog/${post.slug}`
  const imagePath = post.cover ? coverSources(post.cover).og : '/logo.png'
  const ogImage = imagePath.startsWith('http') ? imagePath : `${SITE_URL}${imagePath}`
  const blogPosting = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    datePublished: post.date,
    description: post.summary,
    image: ogImage,
    author: post.author
      ? { '@type': 'Person', name: post.author }
      : { '@type': 'Organization', name: 'The Monarch Insurance' },
    publisher: {
      '@type': 'Organization',
      name: 'The Monarch Insurance',
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png` },
    },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
  }

  return (
    <>
      <SEO
        title={`${post.title} | News & Insights`}
        description={post.summary}
        ogTitle={`${post.title} | News & Insights`}
        ogDescription={post.summary}
        ogType="article"
        ogImage={ogImage}
        noindex={post.status === 'draft'}
        extraJsonLd={blogPosting}
      />
      <main id="main-content" className="bl-page">
        <div className="bl-progress" aria-hidden="true">
          <span style={{ width: `${progress * 100}%` }} />
        </div>
        <article ref={articleRef}>
          <header className="bl-article-top">
            <nav className="bl-crumb" aria-label="Breadcrumb">
              <ol>
                <li>
                  <Link to="/blog">News &amp; Insights</Link>
                </li>
                <li>
                  <Link to={topicHref(post.topic)}>{post.topic}</Link>
                </li>
              </ol>
            </nav>
            <div className="bl-tags">
              <span className="bl-tag">{post.topic}</span>
              {post.status === 'draft' ? <span className="bl-tag bl-tag-draft">Draft</span> : null}
            </div>
            <h1 className="bl-article-title">{post.title}</h1>
            <p className="bl-lead">{post.summary}</p>
            <p className="bl-byline">
              {post.author ? (
                <>
                  <span>{post.author}</span>
                  <span aria-hidden="true"> · </span>
                </>
              ) : null}
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              <span aria-hidden="true"> · </span>
              <span>{post.readingTime} min read</span>
            </p>
            <ShareButtons title={post.title} url={shareUrl} />
          </header>

          <figure className="bl-hero">
            <BlogCover post={post} variant="article" priority />
          </figure>

          {post.topic === 'Guides' && post.takeaways ? (
            <section className="bl-takeaways" aria-label="Key takeaways">
              <h2>Key Takeaways</h2>
              <ul>
                {post.takeaways.map((item) => (
                  <li key={item}>
                    <CheckIcon />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <div className="bl-body">
            <BlogBody blocks={post.blocks} />
          </div>

          {product ? (
            <aside className="bl-product">
              <h2>This guide is about {product.name}</h2>
              <p>{product.description}</p>
              <div className="bl-product-actions">
                <a className="bl-btn bl-btn-gold" href={contact.quotationPortal} target="_blank" rel="noopener noreferrer">
                  Get a quote
                </a>
                <Link className="bl-btn bl-btn-line" to={product.href}>
                  View cover
                </Link>
              </div>
            </aside>
          ) : null}

          <div className="bl-end-share">
            <ShareButtons title={post.title} url={shareUrl} />
          </div>
        </article>

        {related.length ? (
          <section className="bl-related" aria-label="Keep reading">
            <h2>Keep Reading</h2>
            <div className="bl-grid">
              {related.map((item) => (
                <PostCard key={item.slug} post={item} />
              ))}
            </div>
          </section>
        ) : null}
        <Footer />
      </main>
    </>
  )
}
