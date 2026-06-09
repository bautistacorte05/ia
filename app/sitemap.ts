import type { MetadataRoute } from 'next'
import { getAllPosts } from '@/lib/posts'

export const dynamic = 'force-static'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://tu-dominio.com'
const CATEGORIES = ['ia', 'software', 'reviews', 'herramientas', 'tutoriales']

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts()

  const postEntries: MetadataRoute.Sitemap = posts.map(post => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'weekly',
    priority: 0.8,
  }))

  const categoryEntries: MetadataRoute.Sitemap = CATEGORIES.map(cat => ({
    url: `${SITE_URL}/categoria/${cat}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.6,
  }))

  return [
    { url: SITE_URL, lastModified: new Date(), changeFrequency: 'daily', priority: 1.0 },
    { url: `${SITE_URL}/blog`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
    ...postEntries,
    ...categoryEntries,
    { url: `${SITE_URL}/sobre-nosotros`, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${SITE_URL}/privacidad`, changeFrequency: 'monthly', priority: 0.3 },
    { url: `${SITE_URL}/contacto`, changeFrequency: 'monthly', priority: 0.4 },
  ]
}
