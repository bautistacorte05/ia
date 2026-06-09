'use client'

import { motion } from 'framer-motion'
import PostCard from './PostCard'
import type { PostMeta } from '@/lib/posts'

interface Props {
  posts: PostMeta[]
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

export default function PostGrid({ posts }: Props) {
  const [first, ...rest] = posts

  return (
    <motion.div variants={container} initial="hidden" animate="show">
      <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1fr 1fr', gap: '0.875rem' }}>
        {first && (
          <motion.div variants={item}>
            <PostCard post={first} variant="large" />
          </motion.div>
        )}
        {rest.slice(0, 2).map(post => (
          <motion.div key={post.slug} variants={item}>
            <PostCard post={post} variant="medium" />
          </motion.div>
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          div[style*="1.8fr"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </motion.div>
  )
}
