import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'

interface Context {
  params: { slug: string }
}

export async function GET(request: NextRequest, context: Context) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const sortParam = (searchParams.get('sort') || 'newest').toLowerCase()
    const limitParam = parseInt(searchParams.get('limit') || '10', 10)
    const take = Math.min(Math.max(limitParam, 1), 50) + 1
    const cursor = searchParams.get('cursor') || undefined
    const includeDeleted = session.role === 'ADMIN' && searchParams.get('includeDeleted') === 'true'

    const { slug } = context.params
    const post = await prisma.blogPost.findUnique({
      where: { slug },
      select: { id: true, published: true, authorId: true, isDeleted: true, commentsDisabled: true },
    })

    if (!post || post.isDeleted) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 })
    }

    const isAdmin = session.role === 'ADMIN'
    const isAuthor = session.userId === post.authorId

    if (!post.published && !isAdmin && !isAuthor) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 })
    }

    let orderBy: { createdAt: 'asc' | 'desc' } = { createdAt: 'desc' }
    if (sortParam === 'oldest' || sortParam === 'all') {
      orderBy = { createdAt: 'asc' }
    }

    const comments = await prisma.blogComment.findMany({
      where: {
        postId: post.id,
        ...(includeDeleted ? {} : { isDeleted: false }),
      },
      take,
      ...(cursor ? { skip: 1, cursor: { id: cursor } } : {}),
      include: { user: { select: { id: true, name: true } } },
      orderBy,
    })

    let nextCursor: string | null = null
    let items = comments
    if (comments.length > take - 1) {
      const next = comments.pop()
      nextCursor = next?.id ?? null
      items = comments
    }

    return NextResponse.json({ items, nextCursor, commentsDisabled: post.commentsDisabled })
  } catch (error) {
    console.error('Error fetching comments:', error)
    return NextResponse.json({ error: 'Failed to fetch comments' }, { status: 500 })
  }
}

export async function POST(request: NextRequest, context: Context) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    const { slug } = context.params
    const { content } = await request.json()

    if (!content || content.trim().length < 2) {
      return NextResponse.json({ error: 'Comment is too short' }, { status: 400 })
    }

    const post = await prisma.blogPost.findUnique({ where: { slug }, select: { id: true, published: true, authorId: true, isDeleted: true, commentsDisabled: true } })
    if (!post || post.isDeleted || (!post.published && post.authorId !== session.userId && session.role !== 'ADMIN')) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 })
    }

    if (post.commentsDisabled && session.role !== 'ADMIN' && session.userId !== post.authorId) {
      return NextResponse.json({ error: 'Comments are disabled for this post' }, { status: 403 })
    }

    const comment = await prisma.blogComment.create({
      data: {
        content: content.trim(),
        postId: post.id,
        userId: session.userId,
      },
      include: { user: { select: { id: true, name: true } } },
    })

    return NextResponse.json(comment, { status: 201 })
  } catch (error) {
    console.error('Error creating comment:', error)
    return NextResponse.json({ error: 'Failed to add comment' }, { status: 500 })
  }
}
