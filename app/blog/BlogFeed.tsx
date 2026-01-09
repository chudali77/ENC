'use client'

import { useState, useMemo, memo } from 'react'
import { Heart, MessageCircle, Send, Edit3, Trash2, Loader2, Plus, User, EyeOff } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import { formatDate } from '@/lib/utils'

type Post = {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  category: string
  createdAt: string
  author: { id: string; name: string }
  _count: { likes: number; comments: number }
  liked?: boolean
  engagementVisible?: boolean
  commentsVisible?: boolean
  commentsDisabled?: boolean
  editedAt?: string | null
  isDeleted?: boolean
}

type Comment = {
  id: string
  content: string
  createdAt: string
  user: { id: string; name: string }
}

type UserSession = {
  id: string
  name: string
  role: string
}

type CommentState = {
  loading: boolean
  sort: 'relevant' | 'newest' | 'all'
  items: Comment[]
  hasAll: boolean
  input: string
  commentsDisabled?: boolean
}

const categoryLabels: Record<string, string> = {
  NEWS: 'News',
  EVENT_RECAP: 'Event Recap',
  ANNOUNCEMENT: 'Announcement',
  SUCCESS_STORY: 'Success Story',
}

const categoryPills: Record<string, string> = {
  NEWS: 'bg-secondary-100 text-secondary-800',
  EVENT_RECAP: 'bg-primary-100 text-primary-800',
  ANNOUNCEMENT: 'bg-blue-100 text-blue-800',
  SUCCESS_STORY: 'bg-orange-100 text-orange-800',
}

const defaultPost = {
  title: '',
  excerpt: '',
  content: '',
  category: 'NEWS',
}

interface BlogFeedProps {
  initialPosts: Post[]
  initialUser: UserSession | null
  initialNextCursor: string | null
}

const BlogFeed = memo(function BlogFeed({ initialPosts, initialUser, initialNextCursor }: BlogFeedProps) {
  const [user, setUser] = useState<UserSession | null>(initialUser)
  const [posts, setPosts] = useState<Post[]>(initialPosts)
  const [error, setError] = useState<string | null>(null)
  const [newPost, setNewPost] = useState(defaultPost)
  const [posting, setPosting] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editDraft, setEditDraft] = useState(defaultPost)
  const [commentsState, setCommentsState] = useState<Record<string, CommentState>>({})
  const [nextCursor, setNextCursor] = useState<string | null>(initialNextCursor)
  const [loadingMore, setLoadingMore] = useState(false)
  const [editingCommentId, setEditingCommentId] = useState<string | null>(null)
  const [editingCommentText, setEditingCommentText] = useState('')

  const loadMore = async () => {
    if (!nextCursor || loadingMore) return
    setLoadingMore(true)
    try {
      const res = await fetch(`/api/blog?cursor=${nextCursor}`, { credentials: 'include' })
      if (!res.ok) throw new Error()
      const data = await res.json()
      setPosts((prev) => [...prev, ...(data.items || [])])
      setNextCursor(data.nextCursor || null)
    } catch {
      setError('Failed to load more posts')
    } finally {
      setLoadingMore(false)
    }
  }

  const handleCreate = async () => {
    if (!user) {
      setError('Login to create a post.')
      return
    }

    if (!newPost.title.trim() || !newPost.content.trim() || !newPost.excerpt.trim()) {
      setError('Title, excerpt, and content are required.')
      return
    }

    setPosting(true)
    setError(null)
    try {
      const res = await fetch('/api/blog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ ...newPost, published: true }),
      })

      if (!res.ok) throw new Error('Create failed')

      const created = await res.json()
      setPosts((prev) => [{ ...created, author: { id: user.id, name: user.name }, _count: { likes: 0, comments: 0 }, liked: false, engagementVisible: true, commentsVisible: true }, ...prev])
      setNewPost(defaultPost)
    } catch {
      setError('Could not create post')
    } finally {
      setPosting(false)
    }
  }

  const toggleLike = async (post: Post) => {
    if (!user) {
      setError('Login to like posts.')
      return
    }

    try {
      const res = await fetch(`/api/blog/${post.slug}/like`, { method: 'POST', credentials: 'include' })
      if (!res.ok) throw new Error()
      const data = await res.json()
      setPosts((prev) => prev.map((p) => p.id === post.id ? { ...p, liked: data.liked, _count: { ...p._count, likes: data.likeCount } } : p))
    } catch {
      setError('Could not update like')
    }
  }

  const ensureComments = async (post: Post, sort: CommentState['sort'], full: boolean) => {
    if (!user) {
      setError('Login to view comments.')
      return
    }
    setCommentsState((prev) => ({
      ...prev,
      [post.id]: {
        loading: true,
        sort,
        items: prev[post.id]?.items ?? [],
        hasAll: full,
        input: prev[post.id]?.input ?? '',
      },
    }))

    const params = new URLSearchParams()
    params.set('sort', sort)
    if (!full) params.set('limit', '10')

    try {
      const res = await fetch(`/api/blog/${post.slug}/comment?${params.toString()}`, { credentials: 'include' })
      if (!res.ok) throw new Error()
      const data = await res.json()
      setCommentsState((prev) => ({
        ...prev,
        [post.id]: {
          loading: false,
          sort,
          items: data.items,
          hasAll: full || !data.nextCursor,
          input: prev[post.id]?.input ?? '',
          commentsDisabled: data.commentsDisabled,
        },
      }))
    } catch {
      setCommentsState((prev) => ({
        ...prev,
        [post.id]: { loading: false, sort, items: prev[post.id]?.items ?? [], hasAll: full || !!user, input: prev[post.id]?.input ?? '' },
      }))
      setError('Could not load comments')
    }
  }

  const addComment = async (post: Post) => {
    if (!user) {
      setError('Login to comment.')
      return
    }

    const state = commentsState[post.id]
    if (state?.commentsDisabled && user.role !== 'ADMIN') {
      setError('Comments are disabled for this post.')
      return
    }

    const message = state?.input?.trim() || ''
    if (!message) return

    try {
      const res = await fetch(`/api/blog/${post.slug}/comment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ content: message }),
      })
      if (!res.ok) throw new Error()
      const comment = await res.json()
      setCommentsState((prev) => ({
        ...prev,
        [post.id]: {
          loading: false,
          sort: prev[post.id]?.sort ?? 'relevant',
          items: [comment, ...(prev[post.id]?.items ?? [])],
          hasAll: prev[post.id]?.hasAll ?? true,
          input: '',
        },
      }))
      setPosts((prev) => prev.map((p) => p.id === post.id ? { ...p, _count: { ...p._count, comments: p._count.comments + 1 } } : p))
    } catch {
      setError('Could not add comment')
    }
  }

  const startCommentEdit = (comment: Comment) => {
    setEditingCommentId(comment.id)
    setEditingCommentText(comment.content)
  }

  const saveCommentEdit = async (post: Post, commentId: string) => {
    if (!user) return
    try {
      const res = await fetch(`/api/blog/comment/${commentId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ content: editingCommentText }),
      })
      if (!res.ok) throw new Error()
      const updated = await res.json()
      setCommentsState((prev) => ({
        ...prev,
        [post.id]: {
          ...(prev[post.id] || { loading: false, sort: 'relevant', items: [], hasAll: true, input: '' }),
          items: (prev[post.id]?.items || []).map((c) => c.id === commentId ? updated : c),
        },
      }))
      setEditingCommentId(null)
      setEditingCommentText('')
    } catch {
      setError('Could not update comment')
    }
  }

  const deleteComment = async (post: Post, commentId: string) => {
    if (!user) return
    const confirmed = window.confirm('Delete this comment?')
    if (!confirmed) return
    try {
      const res = await fetch(`/api/blog/comment/${commentId}`, { method: 'DELETE', credentials: 'include' })
      if (!res.ok) throw new Error()
      setCommentsState((prev) => ({
        ...prev,
        [post.id]: {
          ...(prev[post.id] || { loading: false, sort: 'relevant', items: [], hasAll: true, input: '' }),
          items: (prev[post.id]?.items || []).filter((c) => c.id !== commentId),
        },
      }))
      setPosts((prev) => prev.map((p) => p.id === post.id ? { ...p, _count: { ...p._count, comments: Math.max(0, (p._count.comments || 0) - 1) } } : p))
    } catch {
      setError('Could not delete comment')
    }
  }

  const startEdit = (post: Post) => {
    setEditingId(post.id)
    setEditDraft({ title: post.title, excerpt: post.excerpt, content: post.content, category: post.category })
  }

  const saveEdit = async (post: Post) => {
    if (!user || user.id !== post.author.id) return
    if (!editDraft.title.trim() || !editDraft.excerpt.trim() || !editDraft.content.trim()) {
      setError('Title, excerpt, and content are required.')
      return
    }
    try {
      const res = await fetch(`/api/blog/${post.slug}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(editDraft),
      })
      if (!res.ok) throw new Error()
      const updated = await res.json()
      setPosts((prev) => prev.map((p) => p.id === post.id ? { ...p, ...updated } : p))
      setEditingId(null)
    } catch {
      setError('Could not update post')
    }
  }

  const removePost = async (post: Post) => {
    if (!user || user.id !== post.author.id) return
    const confirmed = window.confirm('Delete this post? This cannot be undone.')
    if (!confirmed) return
    try {
      const res = await fetch(`/api/blog/${post.slug}`, { method: 'DELETE', credentials: 'include' })
      if (!res.ok) throw new Error()
      setPosts((prev) => prev.filter((p) => p.id !== post.id))
      setCommentsState((prev) => {
        const next = { ...prev }
        delete next[post.id]
        return next
      })
    } catch {
      setError('Could not delete post')
    }
  }

  const adminToggleComments = async (post: Post) => {
    if (!user || user.role !== 'ADMIN') return
    try {
      const res = await fetch(`/api/blog/${post.slug}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ commentsDisabled: !post.commentsDisabled, title: post.title, excerpt: post.excerpt, content: post.content, category: post.category }),
      })
      if (!res.ok) throw new Error()
      const updated = await res.json()
      setPosts((prev) => prev.map((p) => p.id === post.id ? { ...p, commentsDisabled: updated.commentsDisabled } : p))
    } catch {
      setError('Could not update comments setting')
    }
  }

  const adminToggleHide = async (post: Post) => {
    if (!user || user.role !== 'ADMIN') return
    try {
      const res = await fetch(`/api/blog/${post.slug}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ isDeleted: !post.isDeleted, title: post.title, excerpt: post.excerpt, content: post.content, category: post.category }),
      })
      if (!res.ok) throw new Error()
      const updated = await res.json()
      setPosts((prev) => prev.map((p) => p.id === post.id ? { ...p, isDeleted: updated.isDeleted } : p))
    } catch {
      setError('Could not update post visibility')
    }
  }

  const renderCommentBox = (post: Post) => {
    const state = commentsState[post.id]
    const activeSort = state?.sort ?? 'relevant'
    return (
      <div className="mt-4 space-y-4 bg-gray-50 rounded-lg p-4 border border-gray-100">
        <div className="flex flex-wrap items-center gap-3 justify-between">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span>Sort</span>
            <select
              value={activeSort}
              onChange={(e) => ensureComments(post, e.target.value as CommentState['sort'], state?.hasAll ?? false)}
              className="border border-gray-200 rounded-md px-2 py-1 text-sm focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="relevant">Relevant</option>
              <option value="newest">Newest</option>
              <option value="all">All</option>
            </select>
          </div>
          {!state?.hasAll && (
            <button
              onClick={() => ensureComments(post, activeSort, true)}
              className="text-primary-600 text-sm font-medium"
            >
              View all comments
            </button>
          )}
        </div>

        {state?.loading && (
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Loader2 className="h-4 w-4 animate-spin" />
            Loading comments...
          </div>
        )}

        <div className="space-y-3">
          {state?.commentsDisabled && (
            <div className="flex items-center gap-2 text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-md px-3 py-2">
              <EyeOff className="h-4 w-4" /> Comments are disabled for this post.
            </div>
          )}
          {state?.items?.length ? state.items.map((comment) => {
            const canEdit = user && (user.id === comment.user.id || user.role === 'ADMIN')
            const isEditing = editingCommentId === comment.id
            return (
              <div key={comment.id} className="bg-white border border-gray-100 rounded-md p-3 space-y-2">
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span className="font-medium text-gray-800">{comment.user.name}</span>
                  <span>{formatDate(comment.createdAt)}</span>
                </div>
                {isEditing ? (
                  <div className="space-y-2">
                    <textarea
                      value={editingCommentText}
                      onChange={(e) => setEditingCommentText(e.target.value)}
                      className="w-full min-h-[80px] border border-gray-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                    <div className="flex gap-2 justify-end">
                      <Button variant="ghost" size="sm" onClick={() => { setEditingCommentId(null); setEditingCommentText('') }}>Cancel</Button>
                      <Button size="sm" onClick={() => saveCommentEdit(post, comment.id)} disabled={!editingCommentText.trim()}>Save</Button>
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-700 whitespace-pre-wrap">{comment.content}</p>
                )}
                {canEdit && !isEditing && (
                  <div className="flex gap-3 text-xs text-gray-500">
                    <button className="text-primary-600" onClick={() => startCommentEdit(comment)}>Edit</button>
                    <button className="text-red-600" onClick={() => deleteComment(post, comment.id)}>Delete</button>
                  </div>
                )}
              </div>
            )
          }) : (
            <p className="text-sm text-gray-500">No comments yet.</p>
          )}
        </div>

        {user ? (
          <div className="flex items-center gap-3">
            <input
              value={state?.input ?? ''}
              onChange={(e) => setCommentsState((prev) => ({
                ...prev,
                [post.id]: {
                  loading: prev[post.id]?.loading ?? false,
                  sort: prev[post.id]?.sort ?? 'relevant',
                  items: prev[post.id]?.items ?? [],
                  hasAll: prev[post.id]?.hasAll ?? true,
                  input: e.target.value,
                },
              }))}
              placeholder="Reply to this post"
              className="flex-1 border border-gray-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <Button size="sm" onClick={() => addComment(post)} disabled={!state?.input?.trim()}>
              <Send className="h-4 w-4 mr-1" />
              Send
            </Button>
          </div>
        ) : (
          <p className="text-sm text-gray-500">Login to join the conversation.</p>
        )}
      </div>
    )
  }

  const heroStats = useMemo(() => ({
    totalPosts: posts.length,
    totalLikes: posts.reduce((sum, p) => sum + (p._count?.likes || 0), 0),
    totalComments: posts.reduce((sum, p) => sum + (p._count?.comments || 0), 0),
  }), [posts])

  return (
    <div className="bg-gradient-to-b from-primary-50 via-white to-secondary-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative hero-gradient text-white py-16 overflow-hidden">
        <div className="absolute inset-0 bg-black/10" />
        <div className="absolute inset-0 bg-[url('/hero-pattern.svg')] opacity-10" />
        
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <Badge className="w-fit bg-white/20 text-white backdrop-blur-sm border-0">
              ⚡ NEC Timeline
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-white">
              Stay Connected. Stay Informed.
            </h1>
            <p className="text-lg text-white/90 max-w-2xl leading-relaxed">The official NEC community platform where employees share updates, celebrate achievements, and discuss upcoming events.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 transform hover:scale-105 transition-transform">
              <p className="text-white/80 text-sm mb-2 font-medium">Total posts</p>
              <p className="text-4xl font-bold text-white">{heroStats.totalPosts}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 transform hover:scale-105 transition-transform">
              <p className="text-white/80 text-sm mb-2 font-medium">Likes</p>
              <p className="text-4xl font-bold text-white">{heroStats.totalLikes}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 transform hover:scale-105 transition-transform">
              <p className="text-white/80 text-sm mb-2 font-medium">Comments</p>
              <p className="text-4xl font-bold text-white">{heroStats.totalComments}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {error && (
          <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
            {error}
          </div>
        )}

        {/* Composer */}
        <Card className="mb-6 shadow-lg hover:shadow-xl transition-shadow">
          <CardHeader className="border-b border-gray-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-primary-100 flex items-center justify-center font-bold text-primary-700">
                  {user ? user.name.charAt(0).toUpperCase() : <User className="h-6 w-6" />}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{user ? user.name : 'Guest'}</p>
                  <p className="text-sm text-gray-500">Share something with the team</p>
                </div>
              </div>
              <Badge className="bg-primary-100 text-primary-700">
                ● Live feed
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <Input
              placeholder="Title"
              value={newPost.title}
              onChange={(e) => setNewPost((prev) => ({ ...prev, title: e.target.value }))}
            />
            <Input
              placeholder="Short summary (excerpt)"
              value={newPost.excerpt}
              onChange={(e) => setNewPost((prev) => ({ ...prev, excerpt: e.target.value }))}
            />
            <textarea
              placeholder="What's happening?"
              value={newPost.content}
              onChange={(e) => setNewPost((prev) => ({ ...prev, content: e.target.value }))}
              className="w-full min-h-[120px] border border-gray-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
            />
            <div className="flex flex-wrap items-center gap-3">
              <select
                value={newPost.category}
                onChange={(e) => setNewPost((prev) => ({ ...prev, category: e.target.value }))}
                className="border border-gray-200 rounded-md px-4 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
              >
                {Object.entries(categoryLabels).map(([key, label]) => (
                  <option key={key} value={key}>{label}</option>
                ))}
              </select>
              <div className="flex gap-2 ml-auto">
                <Button variant="ghost" size="sm" onClick={() => setNewPost(defaultPost)} disabled={posting}>
                  Reset
                </Button>
                <Button size="sm" onClick={handleCreate} isLoading={posting} disabled={posting} className="bg-primary-600 hover:bg-primary-700 text-white">
                  <Plus className="h-4 w-4 mr-1" />
                  Post
                </Button>
              </div>
            </div>
            {!user && <p className="text-sm text-gray-500">Login to post and engage.</p>}
          </CardContent>
        </Card>

        {/* Feed */}
        <div className="space-y-6">
          {posts.length === 0 ? (
            <Card>
              <CardContent className="py-10 text-center text-gray-600">
                No posts yet. Be the first to share.
              </CardContent>
            </Card>
          ) : (
            posts.map((post) => {
              const isAuthor = user?.id === post.author.id
              const isAdmin = user?.role === 'ADMIN'
              const state = commentsState[post.id]
              const commentsOpen = !!state
              return (
                <Card key={post.id} className="shadow-md hover:shadow-xl transition-all duration-300 card-hover">
                  <CardHeader className="border-b border-gray-100">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="h-12 w-12 rounded-full bg-primary-100 flex items-center justify-center font-bold text-primary-700">
                          {post.author.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="font-semibold text-gray-900">{post.author.name}</p>
                            <Badge className={categoryPills[post.category]}>{categoryLabels[post.category]}</Badge>
                          </div>
                          <p className="text-sm text-gray-500">{formatDate(post.createdAt)}</p>
                        </div>
                      </div>
                      {(isAuthor || isAdmin) && editingId !== post.id && (
                        <div className="flex items-center gap-2 text-sm">
                          {isAuthor && (
                            <button onClick={() => startEdit(post)} className="flex items-center gap-1 text-primary-600 hover:text-primary-700 transition-colors">
                              <Edit3 className="h-4 w-4" /> Edit
                            </button>
                          )}
                          {isAuthor && (
                            <button onClick={() => removePost(post)} className="flex items-center gap-1 text-red-600 hover:text-red-700 transition-colors">
                              <Trash2 className="h-4 w-4" /> Delete
                            </button>
                          )}
                          {isAdmin && (
                            <button onClick={() => adminToggleComments(post)} className="text-xs text-amber-700 border border-amber-200 bg-amber-50 rounded-lg px-3 py-1 hover:bg-amber-100 transition-colors">
                              {post.commentsDisabled ? 'Enable comments' : 'Disable comments'}
                            </button>
                          )}
                          {isAdmin && (
                            <button onClick={() => adminToggleHide(post)} className="text-xs text-red-700 border border-red-200 bg-red-50 rounded-lg px-3 py-1 hover:bg-red-100 transition-colors">
                              {post.isDeleted ? 'Unhide' : 'Hide'}
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {editingId === post.id ? (
                      <div className="space-y-3">
                        <Input value={editDraft.title} onChange={(e) => setEditDraft((prev) => ({ ...prev, title: e.target.value }))} />
                        <Input value={editDraft.excerpt} onChange={(e) => setEditDraft((prev) => ({ ...prev, excerpt: e.target.value }))} />
                        <textarea
                          value={editDraft.content}
                          onChange={(e) => setEditDraft((prev) => ({ ...prev, content: e.target.value }))}
                          className="w-full min-h-[120px] border border-gray-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                        />
                        <select
                          value={editDraft.category}
                          onChange={(e) => setEditDraft((prev) => ({ ...prev, category: e.target.value }))}
                          className="border border-gray-200 rounded-md px-3 py-2 text-sm focus:ring-primary-500 focus:border-primary-500"
                        >
                          {Object.entries(categoryLabels).map(([key, label]) => (
                            <option key={key} value={key}>{label}</option>
                          ))}
                        </select>
                        <div className="flex gap-2 justify-end">
                          <Button variant="ghost" size="sm" onClick={() => setEditingId(null)}>Cancel</Button>
                          <Button size="sm" onClick={() => saveEdit(post)}>Save</Button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <h3 className="text-2xl font-bold text-gray-900">{post.title}</h3>
                        <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">{post.content}</p>
                        <p className="text-sm text-gray-600">{post.excerpt}</p>
                        {post.editedAt && (
                          <span className="text-xs text-primary-600 bg-primary-50 px-2 py-1 rounded-md">✏️ Edited</span>
                        )}
                      </div>
                    )}

                    <div className="flex items-center gap-3 text-sm">
                      {post.commentsDisabled && (
                        <span className="text-xs text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-lg">💬 Comments disabled</span>
                      )}
                      <button
                        onClick={() => toggleLike(post)}
                        disabled={!user}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all ${post.liked ? 'border-primary-300 bg-primary-50 text-primary-700' : 'border-gray-200 bg-white text-gray-600 hover:border-primary-300 hover:bg-primary-50'} ${!user ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'}`}
                        title={!user ? 'Login to like' : undefined}
                      >
                        <Heart className={`h-5 w-5 ${post.liked ? 'fill-primary-600 text-primary-600' : ''}`} />
                        <span className="font-semibold">{post.engagementVisible ? post._count.likes : '–'}</span>
                      </button>
                      <button
                        onClick={() => ensureComments(post, commentsState[post.id]?.sort ?? 'relevant', commentsState[post.id]?.hasAll ?? false)}
                        disabled={!user || (post.commentsDisabled && user?.role !== 'ADMIN' && user?.id !== post.author.id)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all ${commentsOpen ? 'border-secondary-300 bg-secondary-50 text-secondary-700' : 'border-gray-200 bg-white text-gray-600 hover:border-secondary-300 hover:bg-secondary-50'} ${(!user || (post.commentsDisabled && user?.role !== 'ADMIN' && user?.id !== post.author.id)) ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'}`}
                        title={!user ? 'Login to view comments' : post.commentsDisabled ? 'Comments are disabled' : undefined}
                      >
                        <MessageCircle className="h-5 w-5" />
                        <span className="font-semibold">{post.engagementVisible ? post._count.comments : '–'}</span>
                      </button>
                    </div>

                    {commentsOpen && renderCommentBox(post)}
                  </CardContent>
                </Card>
              )
            })
          )}
          {nextCursor && (
            <div className="flex justify-center">
              <Button variant="outline" onClick={loadMore} isLoading={loadingMore} disabled={loadingMore} className="border-primary-300 text-primary-700 hover:bg-primary-50">
                Load more
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
})

export default BlogFeed
