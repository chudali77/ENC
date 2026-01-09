import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'

// GET /api/cms/[id] - Get single CMS content
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const content = await (prisma as any).cMSContent.findUnique({
      where: { id: params.id },
    })

    if (!content) {
      return NextResponse.json({ error: 'Content not found' }, { status: 404 })
    }

    return NextResponse.json(content)
  } catch (error) {
    console.error('Error fetching CMS content:', error)
    return NextResponse.json(
      { error: 'Failed to fetch CMS content' },
      { status: 500 }
    )
  }
}

// PATCH /api/cms/[id] - Update CMS content (Admin only)
export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getSession()
    if (!session || session.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { key, value, section, type, order, isActive } = body

    const updateData: any = {}
    if (key !== undefined) updateData.key = key
    if (value !== undefined) updateData.value = value
    if (section !== undefined) updateData.section = section
    if (type !== undefined) updateData.type = type
    if (order !== undefined) updateData.order = order
    if (isActive !== undefined) updateData.isActive = isActive

    const content = await (prisma as any).cMSContent.update({
      where: { id: params.id },
      data: updateData,
    })

    return NextResponse.json(content)
  } catch (error: any) {
    console.error('Error updating CMS content:', error)
    if (error.code === 'P2025') {
      return NextResponse.json({ error: 'Content not found' }, { status: 404 })
    }
    if (error.code === 'P2002') {
      return NextResponse.json(
        { error: 'Content with this key already exists' },
        { status: 400 }
      )
    }
    return NextResponse.json(
      { error: 'Failed to update CMS content' },
      { status: 500 }
    )
  }
}

// DELETE /api/cms/[id] - Delete CMS content (Admin only)
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getSession()
    if (!session || session.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    await (prisma as any).cMSContent.delete({
      where: { id: params.id },
    })

    return NextResponse.json({ message: 'Content deleted successfully' })
  } catch (error: any) {
    console.error('Error deleting CMS content:', error)
    if (error.code === 'P2025') {
      return NextResponse.json({ error: 'Content not found' }, { status: 404 })
    }
    return NextResponse.json(
      { error: 'Failed to delete CMS content' },
      { status: 500 }
    )
  }
}
