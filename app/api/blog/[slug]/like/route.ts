import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'

interface Context {
  params: { slug: string }
}

export async function POST(request: NextRequest, context: Context) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    const { slug } = context.params
    const post = await prisma.blogPost.findUnique({ where: { slug }, select: { id: true, published: true, authorId: true, isDeleted: true } })
    if (!post || post.isDeleted || (!post.published && post.authorId !== session.userId && session.role !== 'ADMIN')) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 })
    }

    const existing = await prisma.blogLike.findUnique({
      where: {
        postId_userId: {
          postId: post.id,
          userId: session.userId,
        },
      },
    })

    if (existing) {
      await prisma.blogLike.delete({ where: { id: existing.id } })
    } else {
      await prisma.blogLike.create({ data: { postId: post.id, userId: session.userId } })
    }

    const count = await prisma.blogLike.count({ where: { postId: post.id } })

    return NextResponse.json({ liked: !existing, likeCount: count })
  } catch (error) {
    console.error('Error toggling like:', error)
    return NextResponse.json({ error: 'Failed to toggle like' }, { status: 500 })
  }
}
