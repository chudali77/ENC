import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Calendar, User, BookOpen } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import { Card, CardContent } from '@/components/ui/Card'
import { prisma } from '@/lib/prisma'
import { formatDate } from '@/lib/utils'

interface Props {
  params: Promise<{ slug: string }>
}

const categoryColors: Record<string, string> = {
  NEWS: 'bg-secondary-100 text-secondary-800',
  EVENT_RECAP: 'bg-primary-100 text-primary-800',
  ANNOUNCEMENT: 'bg-blue-100 text-blue-800',
  SUCCESS_STORY: 'bg-orange-100 text-orange-800',
}

const categoryLabels: Record<string, string> = {
  NEWS: 'News',
  EVENT_RECAP: 'Event Recap',
  ANNOUNCEMENT: 'Announcement',
  SUCCESS_STORY: 'Success Story',
}

async function getBlogPost(slug: string) {
  const post = await prisma.blogPost.findUnique({
    where: { slug },
    include: {
      author: {
        select: { name: true, email: true },
      },
    },
  })
  return post
}

async function getRelatedPosts(category: string, currentId: string) {
  const posts = await prisma.blogPost.findMany({
    where: {
      category,
      published: true,
      NOT: { id: currentId },
    },
    take: 3,
    orderBy: { createdAt: 'desc' },
  })
  return posts
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = await getBlogPost(slug)

  if (!post || !post.published) {
    notFound()
  }

  const relatedPosts = await getRelatedPosts(post.category, post.id)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link href="/blog" className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Blog
          </Link>

          <Badge className={categoryColors[post.category]}>
            {categoryLabels[post.category]}
          </Badge>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4 mb-4">
            {post.title}
          </h1>

          <div className="flex items-center text-gray-500">
            <User className="h-5 w-5 mr-2" />
            <span className="mr-4">{post.author.name}</span>
            <Calendar className="h-5 w-5 mr-2" />
            <span>{formatDate(post.createdAt)}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-md p-8 mb-12">
          {/* Featured Image Placeholder */}
          <div className="h-64 bg-gradient-to-br from-primary-400 to-primary-600 rounded-lg flex items-center justify-center mb-8">
            <BookOpen className="h-24 w-24 text-white/30" />
          </div>

          {/* Article Content */}
          <article className="prose prose-lg max-w-none">
            <p className="text-xl text-gray-600 mb-6 font-medium">
              {post.excerpt}
            </p>
            <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
              {post.content}
            </div>
          </article>
        </div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Posts</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedPosts.map((relatedPost: any) => (
                <Card key={relatedPost.id} hover>
                  <CardContent className="p-4">
                    <Badge className={categoryColors[relatedPost.category]} >
                      {categoryLabels[relatedPost.category]}
                    </Badge>
                    <h3 className="font-semibold text-gray-900 mt-2 mb-2 line-clamp-2">
                      {relatedPost.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2 mb-3">
                      {relatedPost.excerpt}
                    </p>
                    <Link href={`/blog/${relatedPost.slug}`}>
                      <span className="text-primary-600 text-sm font-medium hover:text-primary-700">
                        Read More →
                      </span>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
