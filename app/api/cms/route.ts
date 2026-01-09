import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/auth'

// GET /api/cms - Get all CMS content or filter by section
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const section = searchParams.get('section')

    const where: any = { isActive: true }
    if (section) {
      where.section = section
    }

    const content = await (prisma as any).cMSContent.findMany({
      where,
      orderBy: [{ section: 'asc' }, { order: 'asc' }],
    })

    return NextResponse.json(content)
  } catch (error) {
    console.error('Error fetching CMS content:', error)
    return NextResponse.json(
      { error: 'Failed to fetch CMS content' },
      { status: 500 }
    )
  }
}

// POST /api/cms - Create new CMS content (Admin only)
export async function POST(request: NextRequest) {
  try {
    const session = await getSession()
    if (!session || session.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { key, value, section, type = 'TEXT', order = 0 } = body

    if (!key || !value || !section) {
      return NextResponse.json(
        { error: 'Key, value, and section are required' },
        { status: 400 }
      )
    }

    const content = await (prisma as any).cMSContent.create({
      data: {
        key,
        value,
        section,
        type,
        order,
        isActive: true,
      },
    })

    return NextResponse.json(content)
  } catch (error: any) {
    console.error('Error creating CMS content:', error)
    if (error.code === 'P2002') {
      return NextResponse.json(
        { error: 'Content with this key already exists' },
        { status: 400 }
      )
    }
    return NextResponse.json(
      { error: 'Failed to create CMS content' },
      { status: 500 }
    )
  }
}
