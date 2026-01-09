import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'
import BlogFeed from './BlogFeed'

async function getBlogData() {
  const [session, posts] = await Promise.all([
    getSession(),
    prisma.blogPost.findMany({
      take: 20,
      where: { published: true, isDeleted: false },
      orderBy: { createdAt: 'desc' },
      include: {
        author: {
          select: { id: true, name: true },
        },
        _count: {
          select: { likes: true, comments: true },
        },
      },
    }),
  ])

  // Get user's liked posts if logged in
  let postsWithLikes = posts
  if (session?.userId) {
    const userLikes = await prisma.blogLike.findMany({
      where: {
        userId: session.userId,
        postId: { in: posts.map(p => p.id) },
      },
      select: { postId: true },
    })
    const likedIds = new Set(userLikes.map(l => l.postId))
    postsWithLikes = posts.map(p => ({
      ...p,
      liked: likedIds.has(p.id),
      engagementVisible: true,
      commentsVisible: true,
    }))
  }

  return {
    user: session ? { id: session.userId, name: session.name, role: session.role } : null,
    posts: postsWithLikes.map(p => ({
      ...p,
      createdAt: p.createdAt.toISOString(),
      editedAt: p.editedAt ? p.editedAt.toISOString() : null,
    })),
    nextCursor: posts.length === 20 ? posts[posts.length - 1].id : null,
  }
}

// Revalidate every 30 seconds
export const revalidate = 30

export default async function BlogPage() {
  const { user, posts, nextCursor } = await getBlogData()

  return <BlogFeed initialPosts={posts} initialUser={user} initialNextCursor={nextCursor} />
}