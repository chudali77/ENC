import { prisma } from '@/lib/prisma'

export async function getCMSContent(section?: string) {
  try {
    const where: any = { isActive: true }
    if (section) {
      where.section = section
    }

    const content = await (prisma as any).cMSContent.findMany({
      where,
      orderBy: [{ section: 'asc' }, { order: 'asc' }],
    })

    // Convert array to key-value object for easier access
    const contentMap: Record<string, string> = {}
    content.forEach((item: any) => {
      contentMap[item.key] = item.value
    })

    return contentMap
  } catch (error) {
    console.error('Error fetching CMS content:', error)
    return {}
  }
}

export function getCMSValue(
  contentMap: Record<string, string>,
  key: string,
  defaultValue: string = ''
): string {
  return contentMap[key] || defaultValue
}
