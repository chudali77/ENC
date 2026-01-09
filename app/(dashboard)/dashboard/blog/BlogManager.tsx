'use client'

import { useState } from 'react'
import { Eye, EyeOff, MessageSquare, Heart, Trash2, X, Search } from 'lucide-react'
import Button from '@/components/ui/Button'
import { Card, CardContent } from '@/components/ui/Card'
import Input from '@/components/ui/Input'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

interface BlogPost {
  id: string
  slug: string
  title: string
  content: string
  excerpt: string
  image: string | null
  category: string
  published: boolean
  commentsDisabled: boolean
  author: {
    name: string
    email: string
  }
  createdAt: string
  updatedAt: string
  commentCount: number
  likeCount: number
}

export default function BlogManager({ initialPosts }: { initialPosts: BlogPost[] }) {
  const router = useRouter()
  const [posts, setPosts] = useState<BlogPost[]>(initialPosts)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState<'all' | 'published' | 'draft'>('all')
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null)

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.author.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filterStatus === 'all' || 
                         (filterStatus === 'published' && post.published) ||
                         (filterStatus === 'draft' && !post.published)
    return matchesSearch && matchesFilter
  })

  const togglePublish = async (post: BlogPost) => {
    try {
      const response = await fetch(`/api/blog/admin/${post.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ published: !post.published })
      })

      if (!response.ok) throw new Error('Failed to update')
      router.refresh()
    } catch (error) {
      alert('Failed to update post')
    }
  }

  const toggleComments = async (post: BlogPost) => {
    try {
      const response = await fetch(`/api/blog/admin/${post.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ commentsDisabled: !post.commentsDisabled })
      })

      if (!response.ok) throw new Error('Failed to update')
      router.refresh()
    } catch (error) {
      alert('Failed to update post')
    }
  }

  const deletePost = async (post: BlogPost) => {
    if (!confirm('Are you sure you want to soft-delete this post?')) {
      return
    }

    try {
      const response = await fetch(`/api/blog/admin/${post.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ isDeleted: true })
      })

      if (!response.ok) throw new Error('Failed to delete')
      router.refresh()
    } catch (error) {
      alert('Failed to delete post')
    }
  }

  return (
    <div>
      {/* Filters and Search */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search posts by title or author..."
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Button
                onClick={() => setFilterStatus('all')}
                variant={filterStatus === 'all' ? 'default' : 'outline'}
                size="sm"
              >
                All ({posts.length})
              </Button>
              <Button
                onClick={() => setFilterStatus('published')}
                variant={filterStatus === 'published' ? 'default' : 'outline'}
                size="sm"
              >
                Published ({posts.filter(p => p.published).length})
              </Button>
              <Button
                onClick={() => setFilterStatus('draft')}
                variant={filterStatus === 'draft' ? 'default' : 'outline'}
                size="sm"
              >
                Drafts ({posts.filter(p => !p.published).length})
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Posts Grid */}
      <div className="grid gap-6">
        {filteredPosts.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-gray-600">
                {searchQuery ? 'No posts match your search.' : 'No posts found.'}
              </p>
            </CardContent>
          </Card>
        ) : (
          filteredPosts.map(post => (
            <Card key={post.id}>
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row gap-6">
                  {/* Post Image */}
                  {post.image && (
                    <div className="lg:w-48 h-32 flex-shrink-0">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    </div>
                  )}

                  {/* Post Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-xl font-semibold text-gray-900 truncate">
                            {post.title}
                          </h3>
                          <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full flex-shrink-0">
                            {post.category}
                          </span>
                          {!post.published && (
                            <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full flex-shrink-0">
                              Draft
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mb-2">
                          By {post.author.name} • {new Date(post.createdAt).toLocaleDateString()}
                        </p>
                        {post.excerpt && (
                          <p className="text-gray-700 line-clamp-2">{post.excerpt}</p>
                        )}
                      </div>
                      <Button
                        onClick={() => setSelectedPost(post)}
                        variant="outline"
                        size="sm"
                        className="flex-shrink-0"
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>

                    {/* Stats */}
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                      <div className="flex items-center gap-1">
                        <Heart className="h-4 w-4" />
                        <span>{post.likeCount}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MessageSquare className="h-4 w-4" />
                        <span>{post.commentCount}</span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap gap-2">
                      <Button
                        onClick={() => togglePublish(post)}
                        variant="outline"
                        size="sm"
                        className={post.published ? 'bg-green-50 text-green-600 border-green-200' : ''}
                      >
                        {post.published ? <Eye className="h-4 w-4 mr-1" /> : <EyeOff className="h-4 w-4 mr-1" />}
                        {post.published ? 'Published' : 'Publish'}
                      </Button>

                      <Button
                        onClick={() => toggleComments(post)}
                        variant="outline"
                        size="sm"
                        className={post.commentsDisabled ? 'text-red-600' : 'text-green-600'}
                      >
                        <MessageSquare className="h-4 w-4 mr-1" />
                        {post.commentsDisabled ? 'Enable Comments' : 'Disable Comments'}
                      </Button>

                      <Link href={`/blog/${post.slug}`} target="_blank">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                      </Link>

                      <Button
                        onClick={() => deletePost(post)}
                        variant="outline"
                        size="sm"
                        className="text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Post Preview Modal */}
      {selectedPost && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Post Preview</h2>
              <button
                onClick={() => setSelectedPost(null)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6">
              {selectedPost.image && (
                <img
                  src={selectedPost.image}
                  alt={selectedPost.title}
                  className="w-full h-64 object-cover rounded-lg mb-6"
                />
              )}
              
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {selectedPost.title}
              </h1>
              
              <div className="flex items-center gap-4 text-sm text-gray-600 mb-6">
                <span>By {selectedPost.author.name}</span>
                <span>•</span>
                <span>{new Date(selectedPost.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}</span>
              </div>

              <div 
                className="prose prose-lg max-w-none"
                dangerouslySetInnerHTML={{ __html: selectedPost.content.replace(/\n/g, '<br />') }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
