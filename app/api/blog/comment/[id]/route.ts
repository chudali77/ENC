import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'

interface Context {
  params: { id: string }
}

export async function PATCH(request: NextRequest, context: Context) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    const { id } = context.params
    const body = await request.json()
    const content = body?.content?.trim()

    if (!content || content.length < 2) {
      return NextResponse.json({ error: 'Comment is too short' }, { status: 400 })
    }

    const existing = await prisma.blogComment.findUnique({
      where: { id },
      include: {
        user: { select: { id: true, name: true } },
        post: { select: { id: true, authorId: true, isDeleted: true } },
      },
    })

    if (!existing || existing.post.isDeleted) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 })
    }

    const isAdmin = session.role === 'ADMIN'
    const isOwner = session.userId === existing.user.id

    if (!isAdmin && !isOwner) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const updated = await prisma.blogComment.update({
      where: { id },
      data: {
        content,
        editedAt: new Date(),
        isDeleted: false,
      },
      include: { user: { select: { id: true, name: true } } },
    })

    return NextResponse.json(updated)
  } catch (error) {
    console.error('Error updating comment:', error)
    return NextResponse.json({ error: 'Failed to update comment' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, context: Context) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    const { id } = context.params
    const existing = await prisma.blogComment.findUnique({
      where: { id },
      include: { post: { select: { authorId: true, isDeleted: true } }, user: { select: { id: true } } },
    })

    if (!existing || existing.post.isDeleted) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 })
    }

    const isAdmin = session.role === 'ADMIN'
    const isOwner = session.userId === existing.user.id

    if (!isAdmin && !isOwner) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const { searchParams } = new URL(request.url)
    const hard = isAdmin && searchParams.get('hard') === 'true'

    if (hard) {
      await prisma.blogComment.delete({ where: { id } })
    } else {
      await prisma.blogComment.update({ where: { id }, data: { isDeleted: true } })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting comment:', error)
    return NextResponse.json({ error: 'Failed to delete comment' }, { status: 500 })
  }
}
