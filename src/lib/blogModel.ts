import type { ProductIcon } from '../data/products.ts'

export const TOPICS = ['Guides', 'Customer stories', 'Company news', 'Community'] as const

export type Topic = (typeof TOPICS)[number]

export const TOPIC_SLUG: Record<Topic, string> = {
  Guides: 'guides',
  'Customer stories': 'customer-stories',
  'Company news': 'company-news',
  Community: 'community',
}

export type PostStatus = 'draft' | 'published'

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'quote'; text: string }
  | { type: 'image'; alt: string; src: string; caption: string; frame: 'wide' | 'portrait' | 'beside' }

export type Post = {
  title: string
  slug: string
  summary: string
  topic: Topic
  date: string
  author?: string
  cover?: string
  coverAlt?: string
  product?: string
  featured: boolean
  status: PostStatus
  takeaways?: string[]
  body: string
  blocks: Block[]
  readingTime: number
}

export type Query = {
  topic?: Topic
  production?: boolean
  preview?: boolean
}

const SUMMARY_MAX = 150

const unquote = (value: string) => {
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1)
  }
  return value
}

export function readingTimeMinutes(text: string) {
  const words = text.trim().match(/\S+/g)
  const count = words ? words.length : 0
  return Math.max(1, Math.ceil(count / 200))
}

export function parseFrontmatter(block: string): Record<string, unknown> {
  const data: Record<string, unknown> = {}
  const lines = block.split('\n')
  let index = 0

  while (index < lines.length) {
    const line = lines[index]
    if (!line.trim()) {
      index += 1
      continue
    }
    const match = line.match(/^([A-Za-z][A-Za-z0-9]*):\s*(.*)$/)
    if (!match) throw new Error(`Cannot read the header line "${line.trim()}".`)
    const key = match[1]
    const rest = match[2].trim()

    if (rest === '') {
      const items: string[] = []
      index += 1
      while (index < lines.length && /^\s+-\s+/.test(lines[index])) {
        items.push(unquote(lines[index].replace(/^\s+-\s+/, '').trim()))
        index += 1
      }
      data[key] = items
      continue
    }

    if (rest === 'true' || rest === 'false') data[key] = rest === 'true'
    else data[key] = unquote(rest)
    index += 1
  }

  return data
}

export function parseBlocks(markdown: string): Block[] {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n')
  const blocks: Block[] = []
  const paragraph: string[] = []

  const flush = () => {
    if (!paragraph.length) return
    blocks.push({ type: 'p', text: paragraph.join(' ') })
    paragraph.length = 0
  }

  let index = 0
  while (index < lines.length) {
    const line = lines[index]
    if (!line.trim()) {
      flush()
      index += 1
      continue
    }
    if (line.startsWith('### ')) {
      flush()
      blocks.push({ type: 'h3', text: line.slice(4).trim() })
      index += 1
      continue
    }
    if (line.startsWith('## ')) {
      flush()
      blocks.push({ type: 'h2', text: line.slice(3).trim() })
      index += 1
      continue
    }
    if (line.startsWith('> ')) {
      flush()
      blocks.push({ type: 'quote', text: line.slice(2).trim() })
      index += 1
      continue
    }
    if (line.startsWith('- ')) {
      flush()
      const items: string[] = []
      while (index < lines.length && lines[index].startsWith('- ')) {
        items.push(lines[index].slice(2).trim())
        index += 1
      }
      blocks.push({ type: 'ul', items })
      continue
    }
    const image = line.match(/^!\[([^\]]*)]\(([^)]+)\)$/)
    if (image) {
      flush()
      let caption = ''
      let frame: 'wide' | 'portrait' | 'beside' = 'wide'
      for (let step = 0; step < 2; step += 1) {
        const next = lines[index + 1]
        if (next?.startsWith('Caption: ')) {
          caption = next.slice('Caption: '.length).trim()
          index += 1
        } else if (next?.startsWith('Frame: ')) {
          const value = next.slice('Frame: '.length).trim()
          frame = value === 'portrait' || value === 'beside' ? value : 'wide'
          index += 1
        } else {
          break
        }
      }
      blocks.push({ type: 'image', alt: image[1].trim(), src: image[2].trim(), caption, frame })
      index += 1
      continue
    }
    paragraph.push(line.trim())
    index += 1
  }

  flush()
  return blocks
}

const requireString = (data: Record<string, unknown>, key: string, slug: string) => {
  const value = data[key]
  if (typeof value !== 'string' || !value.trim()) {
    throw new Error(`Post "${slug}" needs a ${key}.`)
  }
  return value.trim()
}

export function parsePostFile(raw: string, fileSlug: string, productIds: readonly string[]): Post {
  const text = raw.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').trim()
  const match = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!match) throw new Error(`Post "${fileSlug}" needs a header block between --- lines.`)

  const data = parseFrontmatter(match[1])
  const body = match[2].trim()
  const slug = requireString(data, 'slug', fileSlug)
  if (slug !== fileSlug) {
    throw new Error(`The slug "${slug}" does not match the file name "${fileSlug}".`)
  }

  const title = requireString(data, 'title', slug)
  const summary = requireString(data, 'summary', slug)
  if (summary.length > SUMMARY_MAX) {
    throw new Error(`The summary for "${slug}" is ${summary.length} characters. Keep it to ${SUMMARY_MAX}.`)
  }

  const topic = requireString(data, 'topic', slug)
  if (!TOPICS.includes(topic as Topic)) {
    throw new Error(`The topic for "${slug}" must be one of: ${TOPICS.join(', ')}.`)
  }

  const date = requireString(data, 'date', slug)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new Error(`The date for "${slug}" must be an ISO date, like 2026-11-05.`)
  }

  const status = requireString(data, 'status', slug)
  if (status !== 'draft' && status !== 'published') {
    throw new Error(`The status for "${slug}" must be draft or published.`)
  }

  const cover = typeof data.cover === 'string' ? data.cover.trim() : undefined
  const coverAlt = typeof data.coverAlt === 'string' ? data.coverAlt.trim() : undefined
  if (cover && !coverAlt) throw new Error(`Post "${slug}" has a cover, so it needs coverAlt.`)

  const product = typeof data.product === 'string' ? data.product.trim() : undefined
  if (product && !productIds.includes(product)) {
    throw new Error(`The product "${product}" on "${slug}" is not a known product id.`)
  }

  let takeaways: string[] | undefined
  if (data.takeaways !== undefined) {
    if (!Array.isArray(data.takeaways) || data.takeaways.some((item) => typeof item !== 'string')) {
      throw new Error(`Takeaways for "${slug}" must be a list of short lines.`)
    }
    takeaways = data.takeaways.map((item) => item.trim()).filter(Boolean)
    if (takeaways.length < 2 || takeaways.length > 4) {
      throw new Error(`Takeaways for "${slug}" need 2 to 4 lines.`)
    }
  }

  const author = typeof data.author === 'string' ? data.author.trim() : undefined

  return {
    title,
    slug,
    summary,
    topic: topic as Topic,
    date,
    author: author || undefined,
    cover,
    coverAlt,
    product,
    featured: data.featured === true,
    status,
    takeaways,
    body,
    blocks: parseBlocks(body),
    readingTime: readingTimeMinutes(body),
  }
}

export function isListed(post: Post, query: Query = {}) {
  if (post.status === 'published') return true
  if (query.preview) return true
  return !query.production
}

const byNewest = (posts: Post[]) =>
  posts.slice().sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title)))

export function queryPosts(posts: Post[], query: Query = {}) {
  const visible = byNewest(posts).filter((post) => isListed(post, query))
  if (!query.topic) return visible
  return visible.filter((post) => post.topic === query.topic)
}

export function queryPost(posts: Post[], slug: string, query: Query = {}) {
  const post = posts.find((item) => item.slug === slug)
  if (!post || !isListed(post, query)) return null
  return post
}

export function queryRelated(posts: Post[], post: Post, limit = 3, query: Query = {}) {
  const pool = queryPosts(posts, { ...query, topic: undefined }).filter((item) => item.slug !== post.slug)
  const sameTopic = pool.filter((item) => item.topic === post.topic)
  const others = pool.filter((item) => item.topic !== post.topic)
  return [...sameTopic, ...others].slice(0, limit)
}

export function queryTopicCounts(posts: Post[], query: Query = {}) {
  const counts = Object.fromEntries(TOPICS.map((topic) => [topic, 0])) as Record<Topic, number>
  queryPosts(posts, { ...query, topic: undefined }).forEach((post) => {
    counts[post.topic] += 1
  })
  return counts
}

export function topicFromParam(value: string | null | undefined): Topic | null {
  if (!value) return null
  const found = TOPICS.find((topic) => TOPIC_SLUG[topic] === value)
  return found ?? null
}

export function usesGeneratedCover(post: { cover?: string }) {
  return !post.cover
}

export function productIconFor(post: { product?: string; topic: Topic }, iconFor: (id: string) => ProductIcon | undefined): ProductIcon | 'story' | 'news' | 'community' {
  if (post.product) {
    const icon = iconFor(post.product)
    if (icon) return icon
  }
  if (post.topic === 'Customer stories') return 'story'
  if (post.topic === 'Company news') return 'news'
  if (post.topic === 'Community') return 'community'
  return 'document'
}
