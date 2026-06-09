import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const POSTS_DIR = path.join(process.cwd(), 'content/posts')

export interface PostMeta {
  title: string
  description: string
  date: string
  category: string
  tags: string[]
  readTime: number
  featured: boolean
  slug: string
  image: string
}

export interface Post extends PostMeta {
  content: string
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(POSTS_DIR)) return []

  const files = fs.readdirSync(POSTS_DIR).filter(f => f.endsWith('.mdx'))

  return files
    .map(filename => {
      const raw = fs.readFileSync(path.join(POSTS_DIR, filename), 'utf-8')
      const { data } = matter(raw)
      return data as PostMeta
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getPostBySlug(slug: string): Post {
  const filePath = path.join(POSTS_DIR, `${slug}.mdx`)

  if (!fs.existsSync(filePath)) {
    throw new Error(`Post not found: ${slug}`)
  }

  const raw = fs.readFileSync(filePath, 'utf-8')
  const { data, content } = matter(raw)

  return { ...(data as PostMeta), content }
}

export function getPostsByCategory(category: string): PostMeta[] {
  return getAllPosts().filter(p => p.category === category)
}

export function getFeaturedPost(): PostMeta | null {
  return getAllPosts().find(p => p.featured) ?? null
}

export function getPaginatedPosts(page: number, perPage: number): {
  posts: PostMeta[]
  total: number
  totalPages: number
} {
  const all = getAllPosts()
  const total = all.length
  const totalPages = Math.ceil(total / perPage)
  const posts = all.slice((page - 1) * perPage, page * perPage)
  return { posts, total, totalPages }
}

export function extractHeadings(content: string): { id: string; text: string; level: number }[] {
  const regex = /^(#{2,3})\s+(.+)$/gm
  const headings: { id: string; text: string; level: number }[] = []
  let match

  while ((match = regex.exec(content)) !== null) {
    const level = match[1].length
    const text = match[2].trim()
    const id = text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-')
    headings.push({ id, text, level })
  }

  return headings
}
