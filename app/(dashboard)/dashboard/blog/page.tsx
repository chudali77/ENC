import { prisma } from '@/lib/prisma'
import BlogManager from './BlogManager'

async function getBlogPosts() {
  const posts = await prisma.blogPost.findMany({
    where: {
      isDeleted: false,
    },
    include: {
      author: {
        select: {
          name: true,
          email: true,
        }
      },
      _count: {
        select: {
          comments: true,
          likes: true,
        }
      }
    },
    orderBy: { createdAt: 'desc' },
  })
  
  return posts.map(post => ({
    id: post.id,
    slug: post.slug,
    title: post.title,
    content: post.content,
    excerpt: post.excerpt,
    image: post.image,
    category: post.category,
    published: post.published,
    commentsDisabled: post.commentsDisabled,
    author: post.author,
    createdAt: post.createdAt.toISOString(),
    updatedAt: post.updatedAt.toISOString(),
    commentCount: post._count.comments,
    likeCount: post._count.likes,
  }))
}

export default async function BlogDashboard() {
  const posts = await getBlogPosts()
  
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Blog Management</h1>
        <p className="text-gray-600">Manage all blog posts, moderate content, and control visibility</p>
      </div>
      
      <BlogManager initialPosts={posts} />
    </div>
  )
}
