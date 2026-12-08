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

test('a beside photo keeps the paragraphs that follow it', () => {
  const blocks = parseBlocks(`![The trophy](/blog/trophy.webp)
Caption: The cup.
Frame: beside

The words beside it.
`)
  const image = blocks[0]
  assert.equal(image.type, 'image')
  assert.equal(image.type === 'image' ? image.frame : '', 'beside')
  assert.equal(image.type === 'image' ? image.caption : '', 'The cup.')
  assert.equal(blocks[1].type, 'p')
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

test('the published posts are the real stories', () => {
  const dir = path.resolve('content/blog')
  const files = fs.readdirSync(dir).filter((file) => file.endsWith('.md') && file !== 'README.md')
  const posts = files.map((file) =>
    parsePostFile(fs.readFileSync(path.join(dir, file), 'utf8'), file.replace(/\.md$/, ''), productIds),
  )

  const published = posts.filter((post) => post.status === 'published')
  assert.equal(posts.filter((post) => post.status === 'draft').length, 0)
  assert.equal(published.length, 4)
  assert.equal(posts.every((post) => post.summary.length <= 150), true)
  assert.equal(posts.every((post) => post.readingTime >= 1), true)
  assert.deepEqual(
    published.filter((post) => post.featured).map((post) => post.slug),
    ['innovation-that-earns-trust-cio100-awards-2026'],
  )
  assert.deepEqual(
    queryPosts(posts, { production: true }).map((post) => post.slug),
    [
      'innovation-that-earns-trust-cio100-awards-2026',
      'beyond-the-policy-making-insurance-matter',
      'care-goes-beyond-what-we-give',
      'second-runner-up-insurtech-forum-nairobi',
    ],
  )

  const award = posts.find((post) => post.slug === 'second-runner-up-insurtech-forum-nairobi')
  assert.ok(award)
  assert.equal(award.date, '2026-06-18')
  assert.deepEqual(
    queryRelated(posts, award, 3, { production: true }).map((post) => post.slug),
    [
      'innovation-that-earns-trust-cio100-awards-2026',
      'beyond-the-policy-making-insurance-matter',
      'care-goes-beyond-what-we-give',
    ],
  )
})

test('the blog page uses the topic in the address and pages of 9', () => {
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
