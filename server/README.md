# SPA Campaign App - Backend Server

Backend API server for the SPA Campaign Management Application built with Express.js and MySQL.

## Quick Start

### 1. Install Dependencies
```bash
cd server
npm install
```

### 2. Setup MySQL Database
```sql
CREATE DATABASE spa_campaign_db;
```

### 3. Configure Environment
Copy `.env.example` to `.env` and update values:
```bash
cp .env.example .env
```

Edit `.env`:
```
DB_HOST=localhost
DB_PORT=3306
DB_NAME=spa_campaign_db
DB_USER=root
DB_PASSWORD=your_password
JWT_SECRET=your_secret_key
```

### 4. Start Development Server
```bash
npm run dev
```

Server will run on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (requires auth)

### Campaigns (require authentication)
- `GET /api/campaigns` - Get all campaigns
- `GET /api/campaigns/:id` - Get single campaign
- `POST /api/campaigns` - Create campaign
- `PUT /api/campaigns/:id` - Update campaign
- `DELETE /api/campaigns/:id` - Delete campaign

## Request Examples

### Register User
```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### Login
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Create Campaign
```bash
POST /api/campaigns
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Summer Campaign",
  "description": "Marketing campaign for summer",
  "status": "draft",
  "startDate": "2024-06-01",
  "endDate": "2024-08-31",
  "budget": 5000
}
```

## Environment Variables

- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)
- `DB_HOST` - MySQL host
- `DB_PORT` - MySQL port
- `DB_NAME` - Database name
- `DB_USER` - Database user
- `DB_PASSWORD` - Database password
- `JWT_SECRET` - JWT secret key
- `JWT_EXPIRE` - JWT expiration time
- `CLIENT_URL` - Frontend client URL for CORS

## Database Schema

### Users Table
- id (PK, auto-increment)
- name (string)
- email (unique, string)
- password (hashed)
- createdAt
- updatedAt

### Campaigns Table
- id (PK, auto-increment)
- userId (FK)
- name (string)
- description (text)
- status (enum: draft, active, completed, archived)
- startDate (date)
- endDate (date)
- budget (decimal)
- createdAt
- updatedAt

## Technologies

- **Framework**: Express.js 4.x
- **Database**: MySQL with Sequelize ORM
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Validation**: express-validator
- **CORS**: Enabled for frontend integration

## Development

### Start with nodemon (auto-reload)
```bash
npm run dev
```

### Production build
```bash
npm start
```

## Notes

- All passwords are hashed using bcryptjs before storage
- Authentication is required for all campaign endpoints
- Users can only access their own campaigns
- CORS is configured for frontend communication
