import { getAllPosts, getPostBySlug, getPostsByCategory, extractHeadings } from '@/lib/posts'
import { generateArticleMetadata, buildArticleJsonLd } from '@/lib/metadata'
import PostHeader from '@/components/blog/PostHeader'
import RelatedPosts from '@/components/blog/RelatedPosts'
import TableOfContents from '@/components/blog/TableOfContents'
import AdLeaderboard from '@/components/ads/AdLeaderboard'
import AdInArticle from '@/components/ads/AdInArticle'
import AdSidebar from '@/components/ads/AdSidebar'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { mdxComponents } from '@/components/mdx'
import remarkGfm from 'remark-gfm'
import rehypeHighlight from 'rehype-highlight'
import rehypeSlug from 'rehype-slug'
import { notFound } from 'next/navigation'
import Image from 'next/image'

export async function generateStaticParams() {
  return getAllPosts().map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  try {
    const post = getPostBySlug(slug)
    return generateArticleMetadata(post)
  } catch {
    return {}
  }
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  let post
  try {
    post = getPostBySlug(slug)
  } catch {
    notFound()
  }

  const related = getPostsByCategory(post.category)
    .filter(p => p.slug !== post.slug)
    .slice(0, 2)

  const headings = extractHeadings(post.content)
  const jsonLd = buildArticleJsonLd(post)

  const paragraphs = post.content.split('\n\n')
  const midpoint = Math.max(3, Math.floor(paragraphs.length / 2))
  const firstHalf = paragraphs.slice(0, midpoint).join('\n\n')
  const secondHalf = paragraphs.slice(midpoint).join('\n\n')

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '2rem 1.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '3rem', alignItems: 'start' }}>

          <article>
            <PostHeader post={post} />

            {post.image && (
              <div style={{ position: 'relative', height: 320, borderRadius: 10, overflow: 'hidden', margin: '1.5rem 0' }}>
                <Image src={post.image} alt={post.title} fill style={{ objectFit: 'cover' }} priority />
              </div>
            )}

            <AdLeaderboard />

            <div className="prose">
              <MDXRemote
                source={firstHalf}
                components={mdxComponents}
                options={{
                  mdxOptions: {
                    remarkPlugins: [remarkGfm],
                    rehypePlugins: [rehypeSlug, rehypeHighlight],
                  },
                }}
              />
            </div>

            <AdInArticle />

            <div className="prose">
              <MDXRemote
                source={secondHalf}
                components={mdxComponents}
                options={{
                  mdxOptions: {
                    remarkPlugins: [remarkGfm],
                    rehypePlugins: [rehypeSlug, rehypeHighlight],
                  },
                }}
              />
            </div>

            <RelatedPosts posts={related} />
          </article>

          <aside style={{ position: 'sticky', top: 80, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <AdSidebar size="300x250" />
            <TableOfContents headings={headings} />
            <AdSidebar size="300x600" slot="3333333333" />
          </aside>
        </div>

        <style>{`@media(max-width:900px){div[style*="300px"]{grid-template-columns:1fr!important} aside{position:static!important}}`}</style>
      </div>
    </>
  )
}
