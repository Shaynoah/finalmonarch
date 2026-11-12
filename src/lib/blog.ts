import { productIds } from '../data/products'
import {
  parsePostFile,
  queryPost,
  queryPosts,
  queryRelated,
  queryTopicCounts,
  type Post,
  type Query,
  type Topic,
} from './blogModel'

const files = import.meta.glob('../../content/blog/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

const posts: Post[] = Object.entries(files)
  .filter(([file]) => !file.endsWith('README.md'))
  .map(([file, raw]) => {
    const slug = file.split(/[/\\]/).pop()!.replace(/\.md$/, '')
    return parsePostFile(raw, slug, productIds)
  })

const withEnv = (query: Query = {}): Query => ({
  ...query,
  production: import.meta.env.PROD,
})

export function getPosts(query: Query = {}) {
  return queryPosts(posts, withEnv(query))
}

export function getPost(slug: string, query: Query = {}) {
  return queryPost(posts, slug, withEnv(query))
}

export function getRelated(post: Post, limit = 3, query: Query = {}) {
  return queryRelated(posts, post, limit, withEnv(query))
}

export function getTopicCounts(query: Query = {}) {
  return queryTopicCounts(posts, withEnv(query))
}

export type { Post, Topic }
