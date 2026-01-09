import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'
import { slugify } from '@/lib/utils'

export async function GET(request: NextRequest) {
  try {
    const session = await getSession()
    const isAdmin = session?.role === 'ADMIN'
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const cursor = searchParams.get('cursor') || undefined
    const includeUnpublished = searchParams.get('includeUnpublished') === 'true'
    const includeDeleted = searchParams.get('includeDeleted') === 'true'
    const limitParam = parseInt(searchParams.get('limit') || '10', 10)
    const take = Math.min(Math.max(limitParam, 1), 50) + 1 // fetch one extra for pagination

    const where: Record<string, unknown> = {
      ...(category ? { category } : {}),
      ...(isAdmin && includeDeleted ? {} : { isDeleted: false }),
    }

    if (!isAdmin || !includeUnpublished) {
      where.published = true
    }

    const posts = await prisma.blogPost.findMany({
      where,
      take,
      ...(cursor ? { skip: 1, cursor: { id: cursor } } : {}),
      include: {
        author: {
          select: { id: true, name: true, avatar: true, department: true },
        },
        _count: {
          select: { comments: true, likes: true },
        },
      },
      orderBy: [
        { createdAt: 'desc' },
        { id: 'desc' },
      ],
    })

    let nextCursor: string | null = null
    let items = posts
    if (posts.length > take - 1) {
      const next = posts.pop()
      nextCursor = next?.id ?? null
      items = posts
    }

    let likedMap: Record<string, boolean> = {}

    if (session && items.length > 0) {
      const liked = await prisma.blogLike.findMany({
        where: {
          userId: session.userId,
          postId: { in: items.map((post) => post.id) },
        },
        select: { postId: true },
      })

      likedMap = liked.reduce((acc, item) => {
        acc[item.postId] = true
        return acc
      }, {} as Record<string, boolean>)
    }

    const payload = items.map((post) => ({
      ...post,
      liked: likedMap[post.id] ?? false,
      engagementVisible: !!session,
      commentsVisible: !!session,
      _count: session
        ? post._count
        : { comments: 0, likes: 0 },
    }))

    return NextResponse.json({ items: payload, nextCursor })
  } catch (error) {
    console.error('Error fetching blog posts:', error)
    return NextResponse.json(
      { error: 'Failed to fetch blog posts' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      )
    }

    const data = await request.json()
    const { title, excerpt, content, category, published, attachments } = data

    const hasContent = (content && content.trim().length > 0) || (attachments && Array.isArray(attachments) && attachments.length > 0)

    if (!hasContent || !category) {
      return NextResponse.json(
        { error: 'Content or attachment and category are required' },
        { status: 400 }
      )
    }

    const safeTitle = title?.trim() || 'Untitled'
    const safeExcerpt = excerpt?.trim() || (content ? content.substring(0, 140) : 'New post')

    // Generate unique slug
    let slug = safeTitle ? slugify(safeTitle) : `post-${Date.now()}`
    const existingPost = await prisma.blogPost.findUnique({
      where: { slug },
    })

    if (existingPost) {
      slug = `${slug}-${Date.now()}`
    }

    const post = await prisma.blogPost.create({
      data: {
        title: safeTitle,
        slug,
        excerpt: safeExcerpt,
        content: content || '',
        category,
        published: published ?? true,
        authorId: session.userId,
        attachments,
      },
    })

    return NextResponse.json(post, { status: 201 })
  } catch (error) {
    console.error('Error creating blog post:', error)
    return NextResponse.json(
      { error: 'Failed to create blog post' },
      { status: 500 }
    )
  }
}
