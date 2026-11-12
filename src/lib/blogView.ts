import { TOPIC_SLUG, type Post, type Topic } from './blogModel.ts'

export const POSTS_PER_PAGE = 9

export function topicHref(topic: Topic | null) {
  if (!topic) return '/blog'
  return `/blog?topic=${TOPIC_SLUG[topic]}`
}

export function showHelpBand(topic: Topic | null) {
  return topic === null || topic === 'Guides'
}

export function emptyTopicCopy(topic: Topic) {
  return {
    title: `No ${topic.toLowerCase()} posts yet`,
    body: 'We’re working on new stories for this topic. In the meantime, browse everything we’ve published.',
  }
}

export function selectFeatured(posts: Post[]) {
  return posts.find((post) => post.featured) ?? null
}

export function gridPosts(posts: Post[], topic: Topic | null) {
  if (topic) return posts
  const featured = selectFeatured(posts)
  if (!featured) return posts
  return posts.filter((post) => post.slug !== featured.slug)
}

export function nextShown(shown: number, total: number, pageSize = POSTS_PER_PAGE) {
  return Math.min(total, shown + pageSize)
}

export function formatPostDate(iso: string) {
  const [year, month, day] = iso.split('-').map(Number)
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, day)))
}

export function coverSources(cover: string) {
  const match = cover.match(/^(.*)\.webp$/i)
  if (!match) return { src: cover, srcSet: undefined as string | undefined, og: cover }
  const base = match[1]
  return {
    src: `${base}-800.webp`,
    srcSet: `${base}-400.webp 400w, ${base}-800.webp 800w, ${base}-1200.webp 1200w`,
    og: `${base}-1200.webp`,
  }
}

export function shareLinks(title: string, url: string) {
  const text = `${title} ${url}`
  return {
    whatsapp: `https://wa.me/?text=${encodeURIComponent(text)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    x: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
  }
}
