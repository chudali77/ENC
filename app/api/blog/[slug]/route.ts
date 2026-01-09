import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'

interface Context {
  params: { slug: string }
}

export async function GET(request: NextRequest, context: Context) {
  try {
    const { slug } = context.params
    const session = await getSession()
    const { searchParams } = new URL(request.url)
    const isAdmin = session?.role === 'ADMIN'

    const sortParam = (searchParams.get('sort') || 'relevant').toLowerCase()
    const limitParam = searchParams.get('limit')
    const includeDeletedComments = isAdmin && searchParams.get('includeDeletedComments') === 'true'

    let orderBy: { createdAt: 'asc' | 'desc' } | { createdAt: 'asc' | 'desc' }[] = {
      createdAt: 'desc',
    }

    if (sortParam === 'newest') {
      orderBy = { createdAt: 'desc' }
    } else if (sortParam === 'all' || sortParam === 'oldest') {
      orderBy = { createdAt: 'asc' }
    } else if (sortParam === 'relevant') {
      orderBy = [{ createdAt: 'desc' }]
    }

    const take = limitParam ? Math.max(1, Math.min(parseInt(limitParam, 10) || 0, 100)) : undefined

    const post = await prisma.blogPost.findUnique({
      where: { slug },
      include: {
        author: { select: { id: true, name: true } },
        comments: {
          where: includeDeletedComments ? {} : { isDeleted: false },
          include: { user: { select: { id: true, name: true } } },
          orderBy,
          take,
        },
        _count: { select: { likes: true, comments: true } },
      },
    })

    if (!post) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 })
    }

    if ((!post.published || post.isDeleted) && !isAdmin && session?.userId !== post.authorId) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 })
    }

    const commentsVisible = !!session
    const engagementVisible = !!session

    let liked = false
    if (session) {
      const existing = await prisma.blogLike.findUnique({
        where: {
          postId_userId: {
            postId: post.id,
            userId: session.userId,
          },
        },
      })
      liked = !!existing
    }

    const sanitizedPost = {
      ...post,
      comments: commentsVisible ? post.comments : [],
      _count: engagementVisible ? post._count : { comments: 0, likes: 0 },
    }

    return NextResponse.json({ post: sanitizedPost, liked, commentsVisible, engagementVisible })
  } catch (error) {
    console.error('Error fetching blog post:', error)
    return NextResponse.json({ error: 'Failed to fetch blog post' }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest, context: Context) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    const { slug } = context.params
    const isAdmin = session.role === 'ADMIN'
    const existing = await prisma.blogPost.findUnique({ where: { slug } })

    if (!existing) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 })
    }

    if (!isAdmin && existing.authorId !== session.userId) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const body = await request.json()
    const { title, excerpt, content, category, published, commentsDisabled, attachments, isDeleted } = body

    const safeTitle = title?.trim() || existing.title
    const safeExcerpt = excerpt?.trim() || existing.excerpt

    if (!safeTitle || !safeExcerpt || !content || !category) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const updated = await prisma.blogPost.update({
      where: { slug },
      data: {
        title: safeTitle,
        excerpt: safeExcerpt,
        content,
        category,
        published: published ?? existing.published,
        commentsDisabled: commentsDisabled ?? existing.commentsDisabled,
        attachments,
        editedAt: new Date(),
        isDeleted: isAdmin && typeof isDeleted === 'boolean' ? isDeleted : existing.isDeleted,
      },
    })

    return NextResponse.json(updated)
  } catch (error) {
    console.error('Error updating blog post:', error)
    return NextResponse.json({ error: 'Failed to update blog post' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, context: Context) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    const { slug } = context.params
    const isAdmin = session.role === 'ADMIN'
    const existing = await prisma.blogPost.findUnique({ where: { slug } })

    if (!existing) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 })
    }

    if (!isAdmin && existing.authorId !== session.userId) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const { searchParams } = new URL(request.url)
    const hard = isAdmin && searchParams.get('hard') === 'true'

    if (hard) {
      await prisma.blogPost.delete({ where: { slug } })
    } else {
      await prisma.blogPost.update({ where: { slug }, data: { isDeleted: true } })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting blog post:', error)
    return NextResponse.json({ error: 'Failed to delete blog post' }, { status: 500 })
  }
}
