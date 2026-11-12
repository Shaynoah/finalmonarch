import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'
import { productIds } from '../data/products.ts'
import {
  parseBlocks,
  parsePostFile,
  productIconFor,
  queryPost,
  queryPosts,
  queryRelated,
  queryTopicCounts,
  readingTimeMinutes,
  topicFromParam,
  type Post,
} from './blogModel.ts'
import {
  coverSources,
  emptyTopicCopy,
  gridPosts,
  nextShown,
  selectFeatured,
  shareLinks,
  showHelpBand,
} from './blogView.ts'

const draft = (overrides: Partial<Post> = {}): Post => ({
  title: 'Draft title',
  slug: 'draft-title',
  summary: 'Draft summary.',
  topic: 'Guides',
  date: '2026-10-01',
  featured: false,
  status: 'draft',
  body: 'Draft body.',
  blocks: [],
  readingTime: 1,
  ...overrides,
})

test('reading time rounds up to the next minute and is at least 1', () => {
  assert.equal(readingTimeMinutes(''), 1)
  assert.equal(readingTimeMinutes('one'), 1)
  assert.equal(readingTimeMinutes(Array.from({ length: 200 }, () => 'word').join(' ')), 1)
  assert.equal(readingTimeMinutes(Array.from({ length: 201 }, () => 'word').join(' ')), 2)
  assert.equal(readingTimeMinutes(Array.from({ length: 400 }, () => 'word').join(' ')), 2)
})

test('posts are listed newest first', () => {
  const posts = [
    draft({ slug: 'older', date: '2026-09-01' }),
    draft({ slug: 'newer', date: '2026-11-01', status: 'published' }),
    draft({ slug: 'middle', date: '2026-10-01', status: 'published' }),
  ]
  assert.deepEqual(
    queryPosts(posts, { production: false }).map((post) => post.slug),
    ['newer', 'middle', 'older'],
  )
})

test('drafts are hidden in production and visible with preview', () => {
  const posts = [
    draft({ slug: 'live', status: 'published', date: '2026-11-01' }),
    draft({ slug: 'hidden', status: 'draft', date: '2026-11-02' }),
  ]
  assert.deepEqual(
    queryPosts(posts, { production: true }).map((post) => post.slug),
    ['live'],
  )
  assert.equal(queryPost(posts, 'hidden', { production: true }), null)
  assert.equal(queryPost(posts, 'hidden', { production: true, preview: true })?.slug, 'hidden')
  assert.deepEqual(
    queryPosts(posts, { production: true, preview: true }).map((post) => post.slug),
    ['hidden', 'live'],
  )
})

test('related posts prefer the same topic, then the newest', () => {
  const posts = [
    draft({ slug: 'guide-new', topic: 'Guides', date: '2026-11-01', status: 'published' }),
    draft({ slug: 'news', topic: 'Company news', date: '2026-11-08', status: 'published' }),
    draft({ slug: 'guide-old', topic: 'Guides', date: '2026-09-01', status: 'published' }),
    draft({ slug: 'story', topic: 'Customer stories', date: '2026-10-15', status: 'published' }),
  ]
  const current = posts[0]
  assert.deepEqual(
    queryRelated(posts, current, 3, { production: true }).map((post) => post.slug),
    ['guide-old', 'news', 'story'],
  )
})

test('topic counts include empty topics and skip production drafts', () => {
  const posts = [
    draft({ slug: 'a', topic: 'Guides', status: 'published' }),
    draft({ slug: 'b', topic: 'Guides', status: 'draft' }),
    draft({ slug: 'c', topic: 'Company news', status: 'published' }),
  ]
  assert.deepEqual(queryTopicCounts(posts, { production: true }), {
    Guides: 1,
    'Customer stories': 0,
    'Company news': 1,
    Community: 0,
  })
  assert.equal(queryTopicCounts(posts, { production: false }).Guides, 2)
})

test('a topic in the address maps to a topic name', () => {
  assert.equal(topicFromParam('guides'), 'Guides')
  assert.equal(topicFromParam('customer-stories'), 'Customer stories')
  assert.equal(topicFromParam('nope'), null)
  assert.equal(topicFromParam(null), null)
})

test('a cover without alt text is rejected', () => {
  const raw = `---
title: Cover test
slug: cover-test
summary: Draft summary.
topic: Guides
date: 2026-10-01
status: draft
cover: /blog/photo.webp
---
Draft body.
`
  assert.throws(() => parsePostFile(raw, 'cover-test', productIds), /coverAlt/)
})

test('the body blocks used by the article layout can be read', () => {
  const blocks = parseBlocks(`Draft line.

## Heading

- One
- Two

> A quote

![Alt text](/logo.png)
Caption: A caption.
`)
  assert.deepEqual(
    blocks.map((block) => block.type),
    ['p', 'h2', 'ul', 'quote', 'image'],
  )
  const image = blocks.find((block) => block.type === 'image')
  assert.equal(image && image.type === 'image' ? image.caption : '', 'A caption.')
})

test('the sample posts are drafts with the agreed topics', () => {
  const dir = path.resolve('content/blog')
  const files = fs.readdirSync(dir).filter((file) => file.endsWith('.md') && file !== 'README.md')
  const posts = files.map((file) =>
    parsePostFile(fs.readFileSync(path.join(dir, file), 'utf8'), file.replace(/\.md$/, ''), productIds),
  )

  assert.equal(posts.length, 6)
  assert.equal(posts.every((post) => post.status === 'draft'), true)
  assert.equal(posts.every((post) => post.summary.length <= 150), true)
  assert.equal(posts.every((post) => post.body.startsWith('Draft: final article to come.')), true)
  assert.equal(posts.every((post) => post.readingTime >= 1), true)
  assert.equal(posts.filter((post) => post.featured).length, 1)

  const listed = queryPosts(posts, { production: false })
  assert.equal(listed[0].slug, 'find-the-right-cover-faster')
  assert.equal(listed[0].topic, 'Company news')
  assert.equal(queryPosts(posts, { production: true }).length, 0)

  const guides = posts.filter((post) => post.topic === 'Guides')
  assert.equal(guides.length, 5)
  assert.equal(
    guides.every((post) => post.takeaways && post.takeaways.length >= 2 && post.takeaways.length <= 4),
    true,
  )
  assert.deepEqual(
    guides.map((post) => post.product).sort(),
    ['fire-loss-of-profit', 'life-insurance', 'motorcycle', 'private-motor', undefined].sort(),
  )

  const accident = posts.find((post) => post.slug === 'first-hour-after-a-road-accident')
  assert.ok(accident)
  assert.deepEqual(
    queryRelated(posts, accident, 3, { production: false }).map((post) => post.topic),
    ['Guides', 'Guides', 'Guides'],
  )
})

test('the blog page uses the topic in the address, pages of 9, and the help band on All and Guides', () => {
  const posts = [
    draft({ slug: 'news', topic: 'Company news', date: '2026-11-05', featured: true, status: 'published' }),
    ...Array.from({ length: 10 }, (_, index) =>
      draft({
        slug: `guide-${index}`,
        topic: 'Guides',
        date: `2026-10-${String(index + 1).padStart(2, '0')}`,
        status: 'published',
      }),
    ),
  ]
  const newest = queryPosts(posts, { production: true })
  assert.equal(selectFeatured(newest)?.slug, 'news')
  assert.equal(gridPosts(newest, null).some((post) => post.slug === 'news'), false)
  assert.equal(gridPosts(queryPosts(posts, { production: true, topic: 'Guides' }), 'Guides').length, 10)
  assert.equal(nextShown(9, 24), 18)
  assert.equal(nextShown(18, 24), 24)
  assert.equal(showHelpBand(null), true)
  assert.equal(showHelpBand('Guides'), true)
  assert.equal(showHelpBand('Community'), false)
  assert.equal(showHelpBand('Company news'), false)
  assert.equal(showHelpBand('Customer stories'), false)
  assert.equal(topicFromParam('community'), 'Community')
  assert.equal(emptyTopicCopy('Community').title, 'No community posts yet')
})

test('a post without a cover uses the branded cover, and share links put WhatsApp first', () => {
  const post = draft({ product: 'private-motor' })
  assert.equal(productIconFor(post, () => 'car'), 'car')
  assert.equal(productIconFor(draft({ topic: 'Company news', product: undefined }), () => undefined), 'news')
  const sources = coverSources('/blog/shop.webp')
  assert.equal(sources.src, '/blog/shop-800.webp')
  assert.match(sources.srcSet || '', /shop-400\.webp 400w/)
  assert.match(sources.srcSet || '', /shop-1200\.webp 1200w/)
  assert.equal(sources.og, '/blog/shop-1200.webp')
  const links = shareLinks('Hello', 'https://www.monarchinsurance.co.ke/blog/hello')
  assert.match(links.whatsapp, /^https:\/\/wa\.me\/\?text=/)
  assert.match(links.linkedin, /linkedin\.com/)
  assert.match(links.x, /twitter\.com/)
})
