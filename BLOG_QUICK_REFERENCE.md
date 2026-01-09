# Blog Module - Quick Reference

## 🌐 Access Points

### Frontend
- **Main Feed:** http://localhost:3000/blog
- **Navigation:** Click "Blog" in the top navbar

### API Endpoints
```
GET    /api/blog                      # List posts (paginated)
POST   /api/blog                      # Create post (auth)
GET    /api/blog/[slug]               # Get post detail
PATCH  /api/blog/[slug]               # Update post (auth, owner/admin)
DELETE /api/blog/[slug]               # Delete post (auth, owner/admin)
POST   /api/blog/[slug]/like          # Toggle like (auth)
GET    /api/blog/[slug]/comment       # List comments (auth)
POST   /api/blog/[slug]/comment       # Add comment (auth)
PATCH  /api/blog/comment/[id]         # Update comment (auth, owner/admin)
DELETE /api/blog/comment/[id]         # Delete comment (auth, owner/admin)
```

---

## 👤 User Roles

### Visitor (Not Logged In)
- **CAN:** View published posts (title, content, author)
- **CANNOT:** See likes/comments, interact, post

### Employee (Logged In)
- **CAN:** Everything visitors can + create posts, like, comment, edit/delete own content
- **CANNOT:** Moderate others' content

### Admin
- **CAN:** Everything + hide/unhide posts, disable/enable comments, delete any content

---

## 📝 Creating a Blog Post

1. Log in as Employee or Admin
2. Navigate to `/blog`
3. Fill in the composer at the top:
   - **Title:** Post headline
   - **Excerpt:** Short summary
   - **Content:** Main text
   - **Category:** News, Event Recap, Announcement, Success Story
4. Click **Post**

**API Example:**
```bash
POST /api/blog
Content-Type: application/json
Cookie: auth-token=...

{
  "title": "Team Hiking Success",
  "excerpt": "Our team conquered the mountain!",
  "content": "Today we completed an amazing hike...",
  "category": "EVENT_RECAP",
  "published": true
}
```

---

## 💙 Liking a Post

**UI:** Click the heart icon on any post card  
**API:**
```bash
POST /api/blog/[slug]/like
Cookie: auth-token=...
```
**Response:**
```json
{
  "liked": true,
  "likeCount": 5
}
```

---

## 💬 Commenting

1. Click comment button on post card
2. Comments panel expands
3. Type comment in input field
4. Click **Send**

**Sorting Options:**
- **Relevant:** Most recent (default)
- **Newest:** Newest first
- **All:** Chronological order

**API Example:**
```bash
POST /api/blog/[slug]/comment
Content-Type: application/json
Cookie: auth-token=...

{
  "content": "Great post!"
}
```

---

## ✏️ Editing Your Post

1. Click **Edit** button on your post
2. Modify title, excerpt, content, or category
3. Click **Save** or **Cancel**

**API Example:**
```bash
PATCH /api/blog/[slug]
Content-Type: application/json
Cookie: auth-token=...

{
  "title": "Updated Title",
  "excerpt": "Updated excerpt",
  "content": "Updated content",
  "category": "NEWS"
}
```

---

## 🗑️ Deleting Content

### Delete Your Post
1. Click **Delete** button
2. Confirm in dialog
3. Post is soft-deleted (hidden)

**API:**
```bash
DELETE /api/blog/[slug]
Cookie: auth-token=...
```

### Delete Your Comment
1. Click **Delete** on your comment
2. Confirm
3. Comment is soft-deleted

**API:**
```bash
DELETE /api/blog/comment/[id]
Cookie: auth-token=...
```

---

## 🛡️ Admin Controls

### Disable Comments on a Post
1. Click **Disable comments** button (admin only)
2. Comments are locked for non-admin/non-author users

**API:**
```bash
PATCH /api/blog/[slug]
Content-Type: application/json
Cookie: auth-token=... (admin)

{
  "title": "Post Title",
  "excerpt": "Excerpt",
  "content": "Content",
  "category": "NEWS",
  "commentsDisabled": true
}
```

### Hide a Post
1. Click **Hide** button (admin only)
2. Post is soft-deleted (hidden from feed)
3. Click **Unhide** to restore

**API:**
```bash
PATCH /api/blog/[slug]
Content-Type: application/json
Cookie: admin-token

{
  "title": "...",
  "excerpt": "...",
  "content": "...",
  "category": "...",
  "isDeleted": true
}
```

### Hard Delete (Permanent)
**API Only:**
```bash
DELETE /api/blog/[slug]?hard=true
Cookie: admin-token
```

---

## 🔍 Filtering & Pagination

### Feed Pagination
**UI:** Click **Load more** button at bottom of feed

**API:**
```bash
GET /api/blog?cursor=clx123abc&limit=10
```

### Admin Filters
```bash
GET /api/blog?includeUnpublished=true&includeDeleted=true
```

### Category Filter
```bash
GET /api/blog?category=NEWS
GET /api/blog?category=EVENT_RECAP
```

---

## 🎨 Category Colors

| Category | Color |
|----------|-------|
| News | Sky Blue |
| Event Recap | Primary Blue |
| Announcement | Blue |
| Success Story | Orange |

---

## 🔒 Authentication

All write operations require authentication via JWT token in cookies:
- Creating posts
- Liking posts
- Adding comments
- Editing/deleting content
- Viewing comments

**Visitors** get read-only access to published posts without engagement details.

---

## 🐛 Troubleshooting

### "Login to like posts"
- You must be logged in to interact
- Click login in navbar

### "Comments are disabled for this post"
- Post owner or admin has locked comments
- Contact admin to enable

### "Login to view comments"
- Comments are visible only to authenticated users
- Create an account or log in

### Blank feed
- No published posts yet
- Be the first to create one!

### Error creating post
- Check all required fields: title, excerpt, content, category
- Ensure you're logged in
- Check console for detailed errors

---

## 📊 Engagement Metrics

The feed header shows live statistics:
- **Total Posts:** Count of all published posts
- **Likes:** Sum of all likes across posts
- **Comments:** Sum of all comments across posts

---

## 💡 Tips

1. **Rich Content:** Use line breaks and formatting in your posts for readability
2. **Descriptive Titles:** Help others find your post
3. **Choose Categories Wisely:** Helps with discovery and filtering
4. **Engage:** Like and comment to build community
5. **Edit Thoughtfully:** Edited posts show an "Edited" label
6. **Report Issues:** Contact admins for inappropriate content (future: report button)

---

## 🎯 Future Enhancements

Coming soon:
- 📎 File attachments (images, videos, PDFs)
- 🖊️ Rich text editor
- 🚫 Profanity filter
- 🚩 Report system
- 🔔 Notifications
- 📈 Admin analytics dashboard
- 🔍 Search and advanced filters
- 📝 Audit logs

---

**Enjoy the NEC Blog! Share. React. Connect.** 🚀
