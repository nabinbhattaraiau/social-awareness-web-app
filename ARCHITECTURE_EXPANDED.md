# 📊 Platform Architecture - Complete Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                          CLIENT (React SPA)                             │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                 │
│  │   Campaign   │  │    News      │  │   Video      │                 │
│  │  Management  │  │  Articles    │  │  Library     │                 │
│  └──────────────┘  └──────────────┘  └──────────────┘                 │
│        ↓                 ↓                   ↓                          │
│  ┌─────────────────────────────────────────────────────┐               │
│  │          React Components & Services                │               │
│  │  ┌─────────┐  ┌──────────┐  ┌─────────────────┐   │               │
│  │  │Campaign │  │News      │  │Video            │   │               │
│  │  │Service  │  │Service   │  │Service          │   │               │
│  │  └─────────┘  └──────────┘  └─────────────────┘   │               │
│  └─────────────────────────────────────────────────────┘               │
│        ↓                                                                │
│  ┌──────────────────────────────────────────────────────┐              │
│  │          React Router & Context API                 │              │
│  │   ┌──────────────────────────────────────────┐      │              │
│  │   │         Auth Context (JWT)              │      │              │
│  │   │  - User state                           │      │              │
│  │   │  - Login/Logout                         │      │              │
│  │   │  - Role-based access                    │      │              │
│  │   └──────────────────────────────────────────┘      │              │
│  └──────────────────────────────────────────────────────┘              │
│                                                                        │
└─────────────────────────────────────────────────────────────────────────┘
                               ↓ API Calls (axios/fetch)
┌─────────────────────────────────────────────────────────────────────────┐
│                      BACKEND (Express.js)                              │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│  ┌──────────────────────────────────────────────────────────────┐    │
│  │           API Routes & Middleware                           │    │
│  │  ┌────────────────┐  ┌─────────┐  ┌──────────────────┐    │    │
│  │  │/api/campaigns  │  │/api/     │  │/api/videos       │    │    │
│  │  │/comments       │  │news      │  │ - GET all        │    │    │
│  │  │/reactions      │  │- CRUD    │  │ - POST create    │    │    │
│  │  └────────────────┘  │- Publish │  │ - Feature (admin)│    │    │
│  │                      │- Trending│  └──────────────────┘    │    │
│  │                      └─────────┘                           │    │
│  └──────────────────────────────────────────────────────────────┘    │
│        ↓            ↓            ↓              ↓                     │
│  ┌──────────────────────────────────────────────────────────────┐    │
│  │          Controllers (Business Logic)                        │    │
│  │  ┌─────────────────┐  ┌─────────────┐  ┌──────────────────┐│    │
│  │  │Campaign         │  │News         │  │Video             ││    │
│  │  │Controller       │  │Controller   │  │Controller        ││    │
│  │  │- CRUD logic     │  │- CRUD logic │  │- CRUD logic      ││    │
│  │  │- View tracking  │  │- Publishing │  │- Publishing      ││    │
│  │  │- Reactions      │  │- Trending   │  │- Featuring       ││    │
│  │  └─────────────────┘  └─────────────┘  └──────────────────┘│    │
│  └──────────────────────────────────────────────────────────────┘    │
│        ↓            ↓            ↓              ↓                     │
│  ┌──────────────────────────────────────────────────────────────┐    │
│  │          Models (Data Layer)                                 │    │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────────────────────┐  │    │
│  │  │User      │  │Campaign  │  │News                      │  │    │
│  │  │- id      │  │- id      │  │- id, title, slug         │  │    │
│  │  │- email   │  │- title   │  │- content, category       │  │    │
│  │  │- role    │  │- status  │  │- views, status, featured │  │    │
│  │  └──────────┘  └──────────┘  └──────────────────────────┘  │    │
│  │                                                              │    │
│  │  ┌──────────────────────────────────────────────────────┐  │    │
│  │  │Video                                                 │  │    │
│  │  │- id, title, slug, description                        │  │    │
│  │  │- videoUrl, thumbnail, duration                       │  │    │
│  │  │- views, status, featured                             │  │    │
│  │  └──────────────────────────────────────────────────────┘  │    │
│  └──────────────────────────────────────────────────────────────┘    │
│                                                                        │
└─────────────────────────────────────────────────────────────────────────┘
                               ↓ Sequelize ORM
┌─────────────────────────────────────────────────────────────────────────┐
│                      DATABASE (MySQL)                                   │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│  ┌──────────┐  ┌──────────┐  ┌────────┐  ┌─────────┐  ┌────────┐    │
│  │Users     │  │Campaigns │  │News    │  │Videos   │  │Comment │    │
│  │┌────────┐│  │┌────────┐│  │┌──────┐│  │┌──────┐ │  │Reaction│    │
│  ││id      ││  ││id      ││  ││id    ││  ││id    │ │  │Posts   │    │
│  ││email   ││  ││title   ││  ││title ││  ││title │ │  │Follow  │    │
│  ││role    ││  ││userId  ││  ││userId││  ││userId│ │  │Notif.  │    │
│  ││...     ││  ││status  ││  ││slug  ││  ││slug  │ │  │...     │    │
│  │└────────┘│  │└────────┘│  ││views ││  ││views │ │  └────────┘    │
│  └──────────┘  └──────────┘  │└──────┘│  │└──────┘ │                 │
│                               └────────┘  └─────────┘                 │
│                                                                        │
│  Relationships:                                                       │
│  Users 1→∞ Campaigns, News, Videos, Comments, Reactions             │
│  Campaigns 1→∞ News, Videos, Comments, Reactions                    │
│                                                                        │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## Data Flow Diagram

### Create Article Flow
```
User (Frontend)
    ↓ clicks "Write Article"
NewsForm Component
    ↓ enters title, content, category
    ↓ clicks submit
newsService.createNews()
    ↓ POST request
Express Route: POST /api/news
    ↓ auth middleware checks JWT
    ↓ admin check
newsController.createNews()
    ↓ validate data
    ↓ generate slug
News.create()
    ↓ save to database
    ↓ return created article
Response sent to frontend
    ↓ user redirected to article
NewsDetail Component shows article
```

### Browse Articles Flow
```
User visits /news
NewsList Component mounted
    ↓ useEffect triggers
newsService.getAllNews(page=1, limit=10)
    ↓ GET request
Express Route: GET /api/news
    ↓ apply filters
    ↓ apply pagination
News.findAndCountAll()
    ↓ database query with WHERE clause
    ↓ return results + pagination info
Response with articles
    ↓ setNews() updates state
Articles render in grid
    ↓ user sees article cards
    ↓ user clicks article
NewsDetail Component
    ↓ newsService.getNewsById()
    ↓ increment views
    ↓ display full article
```

---

## Component Tree

```
App
├─ Router
│  └─ AuthProvider
│     └─ AppRoutes
│        ├─ Route: /login
│        │  └─ LoginPage
│        │     └─ LoginForm
│        │
│        ├─ Route: /home
│        │  └─ ProtectedRoute
│        │     └─ HomePage
│        │
│        ├─ Route: /news
│        │  └─ NewsPage
│        │     └─ NewsList (6 news cards)
│        │
│        ├─ Route: /news/:id
│        │  └─ NewsDetail
│        │     ├─ Featured image
│        │     ├─ Article content
│        │     └─ Edit/Delete (if author/admin)
│        │
│        ├─ Route: /news/create
│        │  └─ ProtectedRoute
│        │     └─ NewsForm
│        │
│        ├─ Route: /videos
│        │  └─ VideoPage
│        │     └─ VideoGallery (video cards)
│        │
│        ├─ Route: /videos/:id
│        │  └─ VideoPlayer
│        │     ├─ YouTube Embed
│        │     ├─ Video info
│        │     └─ Edit/Delete (if author/admin)
│        │
│        └─ Route: /videos/upload
│           └─ ProtectedRoute
│              └─ VideoForm
│
├─ Header/Navbar (with News & Video links)
├─ Sidebar (optional)
└─ Footer
```

---

## State Management

```
Global State (AuthContext)
├─ user
│  ├─ id
│  ├─ email
│  ├─ role (user/admin)
│  └─ name
├─ isAuthenticated
├─ isLoading
├─ authToken (JWT)
└─ error

Local Component States
├─ NewsList
│  ├─ news (article array)
│  ├─ loading
│  ├─ error
│  ├─ page
│  └─ category filter
│
├─ NewsDetail
│  ├─ news (single article)
│  ├─ loading
│  └─ error
│
├─ NewsForm
│  ├─ formData (title, content, etc)
│  ├─ loading
│  └─ error
│
├─ VideoGallery
│  ├─ videos (video array)
│  ├─ loading
│  ├─ error
│  ├─ page
│  └─ category filter
│
├─ VideoForm
│  ├─ formData (title, url, etc)
│  ├─ loading
│  └─ error
```

---

## Authorization Matrix

| Action | User | Admin | Author | Public |
|--------|------|-------|--------|--------|
| View published | ✅ | ✅ | ✅ | ✅ |
| View draft | ❌ | ✅ | ✅ | ❌ |
| Create article | ✅ | ✅ | ✅ | ❌ |
| Edit own article | ✅ | ✅ | ✅ | ❌ |
| Edit other article | ❌ | ✅ | ❌ | ❌ |
| Publish article | ✅ | ✅ | ✅ | ❌ |
| Feature article | ❌ | ✅ | ❌ | ❌ |
| Delete article | ✅ | ✅ | ✅ | ❌ |
| View analytics | ❌ | ✅ | ✅ | ❌ |

---

## API Endpoints Summary

```
News Management
GET    /api/news                    List all published
GET    /api/news?category=update    Filter by category
GET    /api/news?page=2             Pagination
GET    /api/news/:id                Get single article
GET    /api/news/slug/article-name  SEO-friendly URL
GET    /api/news/trending           Top 5 articles
POST   /api/news                    Create (auth required)
PUT    /api/news/:id                Update (auth required)
PATCH  /api/news/:id/publish        Publish/unpublish (auth)
DELETE /api/news/:id                Delete (auth required)

Video Management
GET    /api/videos                  List all published
GET    /api/videos/:id              Get single video
GET    /api/videos/slug/:slug       SEO-friendly URL
GET    /api/videos/trending         Top 5 videos
GET    /api/videos/featured         Featured videos
POST   /api/videos                  Create (auth required)
PUT    /api/videos/:id              Update (auth required)
PATCH  /api/videos/:id/publish      Publish (auth)
PATCH  /api/videos/:id/feature      Feature (admin only)
DELETE /api/videos/:id              Delete (auth required)
```

---

## Performance Optimizations

```
Frontend
├─ Code splitting (React.lazy)
├─ Image lazy loading
├─ Pagination (10 per page)
├─ Memoization (React.memo)
└─ CSS optimization

Backend
├─ Database indexing
│  ├─ idx_news_status
│  ├─ idx_news_category
│  ├─ idx_video_status
│  └─ idx_video_featured
├─ Query optimization (Sequelize)
├─ Pagination (limit + offset)
├─ View caching
└─ Authentication caching

Database
├─ Proper relationships
├─ Indexed columns
├─ Query optimization
└─ Archiving old data
```

---

## Security Layers

```
Level 1: Authentication
└─ JWT token validation
   └─ Token stored in localStorage
      └─ Sent in Authorization header

Level 2: Authorization
├─ Route protection (ProtectedRoute)
├─ Controller authorization checks
│  ├─ User ownership verification
│  ├─ Admin role checking
│  └─ Status validation
└─ Middleware auth checks

Level 3: Data Validation
├─ Frontend form validation
├─ Backend input validation
└─ ORM query parameterization

Level 4: Database
└─ Sequelize prevents SQL injection
```

---

## Scaling Strategyt.hashtags.map is not a function
TypeError: post.hashtags.map is not a function
    at PostCard (http://localhost:3000/static/js/bundle.js:57420:31)
    at renderWithHooks (http://localhost:3000/static/js/bundle.js:28387:22)
    at mountIndeterminateComponent (http://localhost:3000/static/js/bundle.js:32359:17)
    at beginWork (http://localhost:3000/static/js/bundle.js:33662:20)
    at HTMLUnknownElement.callCallback (http://localhost:3000/static/js/bundle.js:18643:18)
    at Object.invokeGuardedCallbackDev (http://localhost:3000/static/js/bundle.js:18687:20)
    at invokeGuardedCallback (http://localhost:3000/static/js/bundle.js:18744:35)
    at beginWork$1 (http://localhost:3000/static/js/bundle.js:38643:11)
    at performUnitOfWork (http://localhost:3000/static/js/bundle.js:37891:16)
    at workLoopSync (http://localhost:3000/static/js/bundle.js:37814:9)
ERROR
post.hashtags.map is not a function
TypeError: post.hashtags.map is not a function
    at PostCard (http://localhost:3000/static/js/bundle.js:57420:31)
    at renderWithHooks (http://localhost:3000/static/js/bundle.js:28387:22)
    at mountIndeterminateComponent (http://localhost:3000/static/js/bundle.js:32359:17)
    at beginWork (http://localhost:3000/static/js/bundle.js:33662:20)
    at HTMLUnknownElement.callCallback (http://localhost:3000/static/js/bundle.js:18643:18)
    at Object.invokeGuardedCallbackDev (http://localhost:3000/static/js/bundle.js:18687:20)
    at invokeGuardedCallback (http://localhost:3000/static/js/bundle.js:18744:35)
    at beginWork$1 (http://localhost:3000/static/js/bundle.js:38643:11)
    at performUnitOfWork (http://localhost:3000/static/js/bundle.js:37891:16)
    at workLoopSync (http://localhost:3000/static/js/bundle.js:37814:9)
ERROR
post.hashtags.map is not a function
TypeError: post.hashtags.map is not a function
    at PostCard (http://localhost:3000/static/js/bundle.js:57420:31)
    at renderWithHooks (http://localhost:3000/static/js/bundle.js:28387:22)
    at mountIndeterminateComponent (http://localhost:3000/static/js/bundle.js:32359:17)
    at beginWork (http://localhost:3000/static/js/bundle.js:33662:20)
    at HTMLUnknownElement.callCallback (http://localhost:3000/static/js/bundle.js:18643:18)
    at Object.invokeGuardedCallbackDev (http://localhost:3000/static/js/bundle.js:18687:20)
    at invokeGuardedCallback (http://localhost:3000/static/js/bundle.js:18744:35)
    at beginWork$1 (http://localhost:3000/static/js/bundle.js:38643:11)
    at performUnitOfWork (http://localhost:3000/static/js/bundle.js:37891:16)
    at workLoopSync (http://localhost:3000/static/js/bundle.js:37814:9)
ERROR
post.hashtags.map is not a function
TypeError: post.hashtags.map is not a function
    at PostCard (http://localhost:3000/static/js/bundle.js:57420:31)
    at renderWithHooks (http://localhost:3000/static/js/bundle.js:28387:22)
    at mountIndeterminateComponent (http://localhost:3000/static/js/bundle.js:32359:17)
    at beginWork (http://localhost:3000/static/js/bundle.js:33662:20)
    at HTMLUnknownElement.callCallback (http://localhost:3000/static/js/bundle.js:18643:18)
    at Object.invokeGuardedCallbackDev (http://localhost:3000/static/js/bundle.js:18687:20)
    at invokeGuardedCallback (http://localhost:3000/static/js/bundle.js:18744:35)
    at beginWork$1 (http://localhost:3000/static/js/bundle.js:38643:11)
    at performUnitOfWork (http://localhost:3000/static/js/bundle.js:37891:16)
    at workLoopSync (http://localhost:3000/static/js/bundle.js:37814:9)
ERROR
post.hashtags.map is not a function
TypeError: post.hashtags.map is not a function
    at PostCard (http://localhost:3000/static/js/bundle.js:57420:31)
    at renderWithHooks (http://localhost:3000/static/js/bundle.js:28387:22)
    at mountIndeterminateComponent (http://localhost:3000/static/js/bundle.js:32359:17)
    at beginWork (http://localhost:3000/static/js/bundle.js:33662:20)
    at HTMLUnknownElement.callCallback (http://localhost:3000/static/js/bundle.js:18643:18)
    at Object.invokeGuardedCallbackDev (http://localhost:3000/static/js/bundle.js:18687:20)
    at invokeGuardedCallback (http://localhost:3000/static/js/bundle.js:18744:35)
    at beginWork$1 (http://localhost:3000/static/js/bundle.js:38643:11)
    at performUnitOfWork (http://localhost:3000/static/js/bundle.js:37891:16)
    at workLoopSync (http://localhost:3000/static/js/bundle.js:37814:9)
ERROR
post.hashtags.map is not a function
TypeError: post.hashtags.map is not a function
    at PostCard (http://localhost:3000/static/js/bundle.js:57420:31)
    at renderWithHooks (http://localhost:3000/static/js/bundle.js:28387:22)
    at mountIndeterminateComponent (http://localhost:3000/static/js/bundle.js:32359:17)
    at beginWork (http://localhost:3000/static/js/bundle.js:33662:20)
    at HTMLUnknownElement.callCallback (http://localhost:3000/static/js/bundle.js:18643:18)
    at Object.invokeGuardedCallbackDev (http://localhost:3000/static/js/bundle.js:18687:20)
    at invokeGuardedCallback (http://localhost:3000/static/js/bundle.js:18744:35)
    at beginWork$1 (http://localhost:3000/static/js/bundle.js:38643:11)
    at performUnitOfWork (http://localhost:3000/static/js/bundle.js:37891:16)
    at workLoopSync (http://localhost:3000/static/js/bundle.js:37814:9)
ERROR
post.hashtags.map is not a function
TypeError: post.hashtags.map is not a function
    at PostCard (http://localhost:3000/static/js/bundle.js:57420:31)
    at renderWithHooks (http://localhost:3000/static/js/bundle.js:28387:22)
    at mountIndeterminateComponent (http://localhost:3000/static/js/bundle.js:32359:17)
    at beginWork (http://localhost:3000/static/js/bundle.js:33662:20)
    at HTMLUnknownElement.callCallback (http://localhost:3000/static/js/bundle.js:18643:18)
    at Object.invokeGuardedCallbackDev (http://localhost:3000/static/js/bundle.js:18687:20)
    at invokeGuardedCallback (http://localhost:3000/static/js/bundle.js:18744:35)
    at beginWork$1 (http://localhost:3000/static/js/bundle.js:38643:11)
    at performUnitOfWork (http://localhost:3000/static/js/bundle.js:37891:16)
    at workLoopSync (http://localhost:3000/static/js/bundle.js:37814:9)
ERROR
post.hashtags.map is not a function
TypeError: post.hashtags.map is not a function
    at PostCard (http://localhost:3000/static/js/bundle.js:57420:31)
    at renderWithHooks (http://localhost:3000/static/js/bundle.js:28387:22)
    at mountIndeterminateComponent (http://localhost:3000/static/js/bundle.js:32359:17)
    at beginWork (http://localhost:3000/static/js/bundle.js:33662:20)
    at HTMLUnknownElement.callCallback (http://localhost:3000/static/js/bundle.js:18643:18)
    at Object.invokeGuardedCallbackDev (http://localhost:3000/static/js/bundle.js:18687:20)
    at invokeGuardedCallback (http://localhost:3000/static/js/bundle.js:18744:35)
    at beginWork$1 (http://localhost:3000/static/js/bundle.js:38643:11)
    at performUnitOfWork (http://localhost:3000/static/js/bundle.js:37891:16)
    at workLoopSync (http://localhost:3000/static/js/bundle.js:37814:9)
ERROR
post.hashtags.map is not a function
TypeError: post.hashtags.map is not a function
    at PostCard (http://localhost:3000/static/js/bundle.js:57420:31)
    at renderWithHooks (http://localhost:3000/static/js/bundle.js:28387:22)
    at mountIndeterminateComponent (http://localhost:3000/static/js/bundle.js:32359:17)
    at beginWork (http://localhost:3000/static/js/bundle.js:33662:20)
    at HTMLUnknownElement.callCallback (http://localhost:3000/static/js/bundle.js:18643:18)
    at Object.invokeGuardedCallbackDev (http://localhost:3000/static/js/bundle.js:18687:20)
    at invokeGuardedCallback (http://localhost:3000/static/js/bundle.js:18744:35)
    at beginWork$1 (http://localhost:3000/static/js/bundle.js:38643:11)
    at performUnitOfWork (http://localhost:3000/static/js/bundle.js:37891:16)
    at workLoopSync (http://localhost:3000/static/js/bundle.js:37814:9)
ERROR
post.hashtags.map is not a function
TypeError: post.hashtags.map is not a function
    at PostCard (http://localhost:3000/static/js/bundle.js:57420:31)
    at renderWithHooks (http://localhost:3000/static/js/bundle.js:28387:22)
    at mountIndeterminateComponent (http://localhost:3000/static/js/bundle.js:32359:17)
    at beginWork (http://localhost:3000/static/js/bundle.js:33662:20)
    at HTMLUnknownElement.callCallback (http://localhost:3000/static/js/bundle.js:18643:18)
    at Object.invokeGuardedCallbackDev (http://localhost:3000/static/js/bundle.js:18687:20)
    at invokeGuardedCallback (http://localhost:3000/static/js/bundle.js:18744:35)
    at beginWork$1 (http://localhost:3000/static/js/bundle.js:38643:11)
    at performUnitOfWork (http://localhost:3000/static/js/bundle.js:37891:16)
    at workLoopSync (http://localhost:3000/static/js/bundle.js:37814:9)
ERROR
post.hashtags.map is not a function
TypeError: post.hashtags.map is not a function
    at PostCard (http://localhost:3000/static/js/bundle.js:57420:31)
    at renderWithHooks (http://localhost:3000/static/js/bundle.js:28387:22)
    at mountIndeterminateComponent (http://localhost:3000/static/js/bundle.js:32359:17)
    at beginWork (http://localhost:3000/static/js/bundle.js:33662:20)
    at beginWork$1 (http://localhost:3000/static/js/bundle.js:38621:18)
    at performUnitOfWork (http://localhost:3000/static/js/bundle.js:37891:16)
    at workLoopSync (http://localhost:3000/static/js/bundle.js:37814:9)
    at renderRootSync (http://localhost:3000/static/js/bundle.js:37787:11)
    at recoverFromConcurrentError (http://localhost:3000/static/js/bundle.js:37279:24)
    at performConcurrentWorkOnRoot (http://localhost:3000/static/js/bundle.js:37192:26)

```
Current (MVP)
└─ Single database
   └─ Single server
      └─ SQLite/MySQL development

Phase 1 (1K users)
└─ Cloud database (RDS)
   └─ Single backend server
      └─ CDN for static assets

Phase 2 (10K users)
└─ Database replication
   └─ Load balanced backends
      └─ Redis caching layer

Phase 3 (100K+ users)
└─ Distributed database
   └─ Microservices
      └─ Advanced caching
      └─ Message queues
```

---

This architecture is:
✅ Scalable - Ready to grow from 100 to 1M+ users
✅ Secure - Multiple authorization layers
✅ Maintainable - Clear separation of concerns
✅ Performant - Optimized queries and caching
✅ Extensible - Easy to add new features
