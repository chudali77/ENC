'use client'

import { useState, useEffect } from 'react'
import { Edit, Save, X, Plus, Trash2, Eye, EyeOff } from 'lucide-react'
import Button from '@/components/ui/Button'
import { Card, CardContent } from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'

interface CMSContent {
  id: string
  key: string
  value: string
  section: string
  type: string
  order: number
  isActive: boolean
}

export default function CMSPage() {
  const [contents, setContents] = useState<CMSContent[]>([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editValue, setEditValue] = useState('')
  const [selectedSection, setSelectedSection] = useState<string>('ALL')
  const [showAddForm, setShowAddForm] = useState(false)
  const [newContent, setNewContent] = useState({
    key: '',
    value: '',
    section: 'HERO',
    type: 'TEXT',
    order: 0,
  })

  const sections = ['ALL', 'HERO', 'FEATURES', 'ABOUT', 'COMPANY', 'EVENTS', 'CTA', 'FOOTER']

  useEffect(() => {
    fetchContents()
  }, [])

  const fetchContents = async () => {
    try {
      const response = await fetch('/api/cms', {
        credentials: 'include',
      })
      if (response.ok) {
        const data = await response.json()
        setContents(data)
      }
    } catch (error) {
      console.error('Error fetching CMS content:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (content: CMSContent) => {
    setEditingId(content.id)
    setEditValue(content.value)
  }

  const handleSave = async (id: string) => {
    try {
      const response = await fetch(`/api/cms/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ value: editValue }),
      })

      if (response.ok) {
        const updated = await response.json()
        setContents(contents.map((c) => (c.id === id ? updated : c)))
        setEditingId(null)
        setEditValue('')
      }
    } catch (error) {
      console.error('Error updating content:', error)
    }
  }

  const handleToggleActive = async (id: string, isActive: boolean) => {
    try {
      const response = await fetch(`/api/cms/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ isActive: !isActive }),
      })

      if (response.ok) {
        const updated = await response.json()
        setContents(contents.map((c) => (c.id === id ? updated : c)))
      }
    } catch (error) {
      console.error('Error toggling active state:', error)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this content?')) return

    try {
      const response = await fetch(`/api/cms/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      })

      if (response.ok) {
        setContents(contents.filter((c) => c.id !== id))
      }
    } catch (error) {
      console.error('Error deleting content:', error)
    }
  }

  const handleAddContent = async () => {
    try {
      const response = await fetch('/api/cms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(newContent),
      })

      if (response.ok) {
        const created = await response.json()
        setContents([...contents, created])
        setShowAddForm(false)
        setNewContent({
          key: '',
          value: '',
          section: 'HERO',
          type: 'TEXT',
          order: 0,
        })
      } else {
        const error = await response.json()
        alert(error.error || 'Failed to create content')
      }
    } catch (error) {
      console.error('Error adding content:', error)
    }
  }

  const filteredContents =
    selectedSection === 'ALL'
      ? contents
      : contents.filter((c) => c.section === selectedSection)

  const groupedContents = filteredContents.reduce((acc, content) => {
    if (!acc[content.section]) {
      acc[content.section] = []
    }
    acc[content.section].push(content)
    return acc
  }, {} as Record<string, CMSContent[]>)

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Content Management System
        </h1>
        <p className="text-gray-600">
          Manage all homepage content dynamically. Edit text, banners, and sections.
        </p>
      </div>

      {/* Section Filter */}
      <div className="mb-6 flex flex-wrap gap-2">
        {sections.map((section) => (
          <Button
            key={section}
            size="sm"
            variant={selectedSection === section ? 'primary' : 'outline'}
            onClick={() => setSelectedSection(section)}
          >
            {section}
          </Button>
        ))}
      </div>

      {/* Add New Content Button */}
      <div className="mb-6">
        <Button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-gradient-to-r from-primary-600 to-primary-700"
        >
          <Plus className="h-5 w-5 mr-2" />
          Add New Content
        </Button>
      </div>

      {/* Add Content Form */}
      {showAddForm && (
        <Card className="mb-6 border-2 border-primary-200">
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold mb-4">Add New Content</h3>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Key (unique identifier)
                </label>
                <input
                  type="text"
                  value={newContent.key}
                  onChange={(e) =>
                    setNewContent({ ...newContent, key: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="e.g., hero_title_2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Section
                </label>
                <select
                  value={newContent.section}
                  onChange={(e) =>
                    setNewContent({ ...newContent, section: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  {sections.filter((s) => s !== 'ALL').map((section) => (
                    <option key={section} value={section}>
                      {section}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Type
                </label>
                <select
                  value={newContent.type}
                  onChange={(e) =>
                    setNewContent({ ...newContent, type: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="TEXT">TEXT</option>
                  <option value="HTML">HTML</option>
                  <option value="JSON">JSON</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Order
                </label>
                <input
                  type="number"
                  value={newContent.order}
                  onChange={(e) =>
                    setNewContent({ ...newContent, order: parseInt(e.target.value) })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Value (Content)
              </label>
              <textarea
                value={newContent.value}
                onChange={(e) =>
                  setNewContent({ ...newContent, value: e.target.value })
                }
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Enter content text..."
              />
            </div>
            <div className="flex gap-2">
              <Button onClick={handleAddContent}>
                <Plus className="h-4 w-4 mr-2" />
                Create Content
              </Button>
              <Button variant="outline" onClick={() => setShowAddForm(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Content List by Section */}
      {Object.entries(groupedContents).map(([section, sectionContents]) => (
        <div key={section} className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Badge variant="default">{section}</Badge>
            <span className="text-gray-400 text-sm">
              ({sectionContents.length} items)
            </span>
          </h2>

          <div className="grid gap-4">
            {sectionContents.map((content) => (
              <Card key={content.id} className={!content.isActive ? 'opacity-50' : ''}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <code className="text-sm font-mono bg-gray-100 px-2 py-1 rounded">
                          {content.key}
                        </code>
                        <Badge variant="info" className="text-xs">
                          {content.type}
                        </Badge>
                        <span className="text-xs text-gray-500">Order: {content.order}</span>
                      </div>

                      {editingId === content.id ? (
                        <textarea
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          rows={4}
                          className="w-full px-3 py-2 border border-primary-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                        />
                      ) : (
                        <p className="text-gray-700 whitespace-pre-wrap">{content.value}</p>
                      )}
                    </div>

                    <div className="flex gap-2">
                      {editingId === content.id ? (
                        <>
                          <Button
                            size="sm"
                            onClick={() => handleSave(content.id)}
                            className="bg-green-600 hover:bg-green-700"
                          >
                            <Save className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setEditingId(null)
                              setEditValue('')
                            }}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </>
                      ) : (
                        <>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleEdit(content)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleToggleActive(content.id, content.isActive)}
                          >
                            {content.isActive ? (
                              <Eye className="h-4 w-4 text-green-600" />
                            ) : (
                              <EyeOff className="h-4 w-4 text-gray-400" />
                            )}
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDelete(content.id)}
                            className="text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      ))}

      {filteredContents.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No content found for this section.</p>
        </div>
      )}
    </div>
  )
}
