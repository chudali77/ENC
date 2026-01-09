import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession, isAdmin } from '@/lib/auth'

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getSession()
    const admin = await isAdmin()

    if (!session) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      )
    }

    if (!admin) {
      return NextResponse.json(
        { error: 'Admin access required' },
        { status: 403 }
      )
    }

    const body = await request.json()
    const { published, commentsDisabled, isDeleted } = body

    const post = await prisma.blogPost.update({
      where: { id: params.id },
      data: {
        ...(typeof published === 'boolean' && { published }),
        ...(typeof commentsDisabled === 'boolean' && { commentsDisabled }),
        ...(typeof isDeleted === 'boolean' && { isDeleted }),
      },
    })

    return NextResponse.json(post)
  } catch (error) {
    console.error('Error updating blog post:', error)
    return NextResponse.json(
      { error: 'Failed to update blog post' },
      { status: 500 }
    )
  }
}
