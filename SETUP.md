# Project Setup for Contributors

## Frontend Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment:**
   Copy `.env.example` to `.env` (already done—uses `http://localhost:5000/api`):
   ```bash
   cp .env.example .env
   ```

3. **Start dev server:**
   ```bash
   npm start
   ```
   Runs on `http://localhost:3000`

## Backend Setup

1. **Install dependencies:**
   ```bash
   cd server
   npm install
   ```

2. **Set up environment:**
   Copy `.env.example` to `.env` and configure:
   ```bash
   cp .env.example .env
   ```
   Update `DB_PASSWORD`, `JWT_SECRET`, and `CLIENT_URL` as needed.

3. **Start server:**
   ```bash
   npm run start
   # or
   node server.js
   ```
   Runs on `http://localhost:5000`

## Key Features Implemented

### Campaigns
- Create, read, update, delete campaigns
- Admin approval workflow
- Reactions and comments
- Campaign detail view with engagement

### Businesses (NEW)
- List featured small businesses
- Create business profile with category, offer, contact, location
- Business detail page
- Owner/admin edit, admin delete

### Social Features
- Posts and feed with reactions/comments
- User follow/unfollow
- News articles and videos
- Role-based admin dashboard

## Architecture

- **Frontend:** React (functional components, hooks, Context API)
- **Backend:** Express.js + Sequelize ORM
- **Database:** MySQL
- **Auth:** JWT tokens

## API Endpoints Summary

**Auth:** `POST /api/auth/login`, `POST /api/auth/register`, `GET /api/auth/profile`

**Campaigns:** `GET/POST /api/campaigns`, `GET/PUT/DELETE /api/campaigns/:id`

**Businesses:** `GET/POST /api/businesses`, `GET/PUT /api/businesses/:id`, `DELETE /api/businesses/:id` (admin)

**Social:** Posts, reactions, comments, follows, news, videos (see routes/)

## Testing

Smoke test checklist:
1. Register/login → redirects to feed
2. Go to "Campaigns" tab → create campaign → verify in list
3. Go to "Businesses" tab → create business → verify detail page shows data
4. Click "Back to list" → verify business appears
5. Admin panel → approve/delete campaigns

## Common Issues

- **Port already in use:** Change `PORT` in `server/.env` or kill existing process
- **Database connection failed:** Verify MySQL is running and credentials in `server/.env`
- **CORS errors:** Ensure `CLIENT_URL` in `server/.env` matches frontend URL
- **Image upload:** Frontend converts to data URL; backend stores as string

---

**Last updated:** Jan 24, 2026
