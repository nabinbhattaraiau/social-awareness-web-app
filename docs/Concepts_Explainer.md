# Project Concepts Explainer & Recording Guide

This guide explains the core concepts in the Social Awareness SPA and provides clear talking points to help you present the project and record your demo videos.

## Table of Contents
- Purpose & Audience
- Architecture Overview
- Frontend Concepts
- Backend Concepts
- Data Model & Relationships
- API Endpoints & User Flows
- Development Workflow (Windows)
- Demo Recording Guide
- FAQ: Common Issues & Fixes
- Glossary
- Appendix: File Map

---

## Purpose & Audience
- Purpose: Provide a concise, structured explanation of how the app is built and how it works end-to-end.
- Audience: Project manager, reviewers, and anyone watching your demo video.

---

## Architecture Overview
- Pattern: React Single-Page Application (SPA) with a Node.js/Express REST API and MySQL via Sequelize ORM.
- Frontend: React 18 with React Router v6, modular components, context for auth/theme, services for API calls.
- Backend: Express server with controllers, routes, authentication middleware (JWT), and Sequelize models.
- Data: MySQL database configured via Sequelize; entities for users, campaigns, posts, comments, reactions, follows, videos, news, notifications, and businesses.
- Communication: JSON over HTTP; CORS enabled between client and server.
- Files to see:
  - Frontend entry and routes: [src/App.js](../src/App.js)
  - Backend entry: [server/server.js](../server/server.js)
  - Database config: [server/config/database.js](../server/config/database.js)

---

## Frontend Concepts
- Components & Pages:
  - Pages in [src/pages](../src/pages) implement major views (Home, Feed, Campaign, Business, News, Video, Profile, Admin).
  - Reusable components in [src/components](../src/components), e.g., common UI, Social, Video.
  - Example campaign card: [src/components/Campaign/CampaignCard.js](../src/components/Campaign/CampaignCard.js)
- Routing (React Router v6):
  - Route definitions in [src/App.js](../src/App.js) wire pages like business list/detail and create flows.
- State & Context:
  - Auth and theme contexts in [src/context](../src/context) provide global state (e.g., `AuthContext.js`, `ThemeContext.js`).
- Services & API Calls:
  - Central API config: [src/config/api.js](../src/config/api.js)
  - Service modules in [src/services](../src/services) (authService, campaignService, businessService, etc.) encapsulate fetch/axios logic.
- Styles:
  - Page-specific styles in [src/styles](../src/styles) and shared patterns (e.g., card, tabs, forms) for consistency.
- Testing:
  - Basic setup and sample tests in [src/setupTests.js](../src/setupTests.js) and [src/App.test.js](../src/App.test.js)

---

## Backend Concepts
- Server Entry & Configuration:
  - Express app initialization, middleware (CORS, Helmet), and route registration in [server/server.js](../server/server.js)
  - Environment variables (e.g., DB credentials, JWT secret) loaded via `.env`.
- Controllers & Routes:
  - Controllers in [server/controllers](../server/controllers) implement business logic (e.g., `authController.js`, `campaignController.js`, `businessController.js`).
  - Routes in [server/routes](../server/routes) map HTTP endpoints to controllers (e.g., `businessRoutes.js`).
- Middleware:
  - Auth middleware in [server/middleware/auth.js](../server/middleware/auth.js) verifies JWT tokens and attaches user context.
- Models & ORM:
  - Sequelize models in [server/models](../server/models) (User, Campaign, Business, Post, Comment, Reaction, Follow, Video, VideoLike, News, Notification).
  - Associations defined in [server/models/index.js](../server/models/index.js).
- Database Config:
  - Connection config in [server/config/database.js](../server/config/database.js) and helpers (e.g., `syncDatabase.js`, `seedDatabase.js`).
- Security & Validation:
  - JWT auth, password hashing (bcrypt), input validation (express-validator), CORS rules, and rate limiting.
- Error Handling:
  - Structured error responses from controllers; 4xx for client errors, 5xx for server errors.

---

## Data Model & Relationships
- Core Entities:
  - `User`: accounts, roles (admin/user), owns campaigns and businesses.
  - `Campaign`: social awareness initiatives with description, impact metrics.
  - `Business`: partner or sponsor entities; associated to `User` (owner) and listed publicly.
  - `Post`, `Comment`, `Reaction`: social feed interactions.
  - `Follow`: user relationships following campaigns/users.
  - `Video`, `VideoLike`: media content and engagement.
  - `News`, `Notification`: updates and system messages.
- Relationships (examples):
  - User hasMany Campaign, Business, Post; Campaign hasMany Post/Comment.
  - Post hasMany Comment/Reaction; Video hasMany VideoLike.
- Where to review:
  - Models: [server/models](../server/models)
  - Associations: [server/models/index.js](../server/models/index.js)

---

## API Endpoints & User Flows
- Auth:
  - `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- Campaigns:
  - `GET /api/campaigns`, `POST /api/campaigns`, `GET /api/campaigns/:id`, `PUT /api/campaigns/:id`
- Businesses (new entity):
  - `GET /api/businesses`, `POST /api/businesses`, `GET /api/businesses/:id`, `PUT /api/businesses/:id`, `DELETE /api/businesses/:id`
- Social Feed:
  - `GET /api/posts`, `POST /api/posts`; comments/reactions endpoints similarly under `/api/comments`, `/api/reactions`.
- Videos & News:
  - `GET /api/videos`, `GET /api/news` (and related detail/like endpoints).
- Flows:
  - Register/Login → Create Business → View Business List/Detail → Create Campaign → View Feed → Interact (post/comment/react) → Review News/Video.
- Where defined:
  - Routes: [server/routes](../server/routes)
  - Controllers: [server/controllers](../server/controllers)

---

## Development Workflow (Windows)
- Prerequisites: Node.js 18+, MySQL running, VS Code.
- Environment:
  - Create `.env` files for server and client with API URLs, DB credentials, and JWT secrets. Do not commit `.env`.
- Install & Run:
  - Backend (from `server/`):
    - Install: `npm install`
    - Run dev: `npm start`
  - Frontend (from project root):
    - Install: `npm install`
    - Start: `npm start`
- Build & Test:
  - Frontend build: `npm run build`
  - Frontend tests: `npm test`
- Database:
  - Sync/seed helpers: [server/syncDatabase.js](../server/syncDatabase.js), [server/seedDatabase.js](../server/seedDatabase.js)

---

## Demo Recording Guide
- Pre‑flight Checklist:
  - ✅ Backend running and DB connected
  - ✅ Frontend starts without errors
  - ✅ `.env` values set (`CLIENT_URL`, `SERVER_URL`, DB creds, JWT secret)
  - ✅ Seed minimal test data if needed
- Segment Plan (8–10 minutes total):
  1. Intro (30s): Project purpose and audience.
  2. Architecture (60s): SPA + Express + MySQL; point to files.
  3. Auth (60s): Register/Login flow; show token use.
  4. Businesses (120s): Create Business → List → Detail; owner/admin checks.
  5. Campaigns (120s): Create Campaign; show card/list and details.
  6. Feed & Social (90s): Post, comment, react; engagement model.
  7. News/Video (60s): Brief overview of content sections.
  8. Wrap‑up (30s): Security, testing, next steps.
- On‑screen Navigation Cues:
  - Mention file links as you show features (e.g., routes in [src/App.js](../src/App.js), business API in [src/services/businessService.js](../src/services/businessService.js), backend controller in [server/controllers/businessController.js](../server/controllers/businessController.js)).
- Recording Tips:
  - Resolution 1080p, microphone check, quiet environment.
  - Use Windows `Win + Shift + S` for quick screen clips; paste into slides if needed.
  - Consider OBS or PowerPoint screen recording.

---

## FAQ: Common Issues & Fixes
- CORS errors:
  - Ensure `CLIENT_URL` and `SERVER_URL` match; CORS configured in backend.
- 401 Unauthorized:
  - Verify JWT token stored and sent (Auth headers); login required for protected routes.
- DB connection errors:
  - Check `.env` DB creds; confirm MySQL service running; test with [server/testConnection.js](../server/testConnection.js).
- Build or start failures:
  - Run `npm install` in both root and `server/`; delete `node_modules` if corrupted; re‑install.

---

## Glossary
- SPA: Single‑Page Application — navigates without full page reloads.
- JWT: JSON Web Token for stateless authentication.
- ORM: Object‑Relational Mapping (Sequelize for JS ↔ SQL).
- CRUD: Create, Read, Update, Delete operations.
- CORS: Cross‑Origin Resource Sharing; allows browser calls between domains.

---

## Appendix: File Map
- Frontend
  - Entry & routes: [src/App.js](../src/App.js)
  - Pages: [src/pages](../src/pages)
  - Components: [src/components](../src/components)
  - Services: [src/services](../src/services)
  - Contexts: [src/context](../src/context)
  - Styles: [src/styles](../src/styles)
- Backend
  - Server: [server/server.js](../server/server.js)
  - Controllers: [server/controllers](../server/controllers)
  - Routes: [server/routes](../server/routes)
  - Middleware: [server/middleware/auth.js](../server/middleware/auth.js)
  - Models & associations: [server/models](../server/models), [server/models/index.js](../server/models/index.js)
  - Database config: [server/config/database.js](../server/config/database.js)

---

### How to Use This Guide
- For each demo segment, skim the relevant concept section and open the listed files.
- Mention architecture and security early; show how frontend services call backend endpoints.
- Close with next steps (deployment, extended testing, and enhancements).
