# Social Awareness Campaign Platform

A full-stack web application for creating, managing, and engaging with social awareness campaigns. Built with React, Node.js/Express, and MySQL.

## 🎯 Project Overview

This platform enables users to:
- **Create and manage campaigns** for social causes
- **Engage with content** through reactions and comments
- **Track campaign impact** with real-time statistics
- **Administer platform** with role-based access control

**Target Users**: Social activists, nonprofit organizations, community organizers, and engaged citizens.

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MySQL (v8 or higher)
- npm or yarn

### Backend Setup

1. **Navigate to server directory:**
```bash
cd server
```

2. **Install dependencies:**
```bash
npm install
```

3. **Configure environment variables:**
```bash
cp .env.example .env
```
Edit `.env` with your MySQL credentials:
```env
DB_NAME=spa_campaign_db
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_HOST=localhost
JWT_SECRET=your_secure_secret_key
```

4. **Create database:**
```sql
CREATE DATABASE spa_campaign_db;
```

5. **Start backend server:**
```bash
npm run dev
```
✓ Backend runs on `http://localhost:5000`

### Frontend Setup

1. **Navigate to root directory:**
```bash
cd ..
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start development server:**
```bash
npm start
```
✓ Frontend runs on `http://localhost:3000`

---

## 📋 Features

### User Authentication
- Secure registration and login
- JWT-based authentication
- Protected routes and authorization
- Password hashing with bcrypt

### Campaign Management
- Create campaigns with title, description, and category
- Edit and delete own campaigns
- View all campaigns with filtering
- Campaign statistics (likes, comments)

### Engagement Features
- **Reactions**: Like, support, or celebrate campaigns
- **Comments**: Threaded discussion on campaigns
- Real-time engagement tracking

### Admin Dashboard
- User management (view, promote, deactivate)
- Campaign moderation
- Platform statistics overview
- Role-based access control

---

## 🏗️ Architecture

### Tech Stack

**Frontend:**
- React 19.2 (functional components with Hooks)
- React Router for navigation
- Context API for state management
- Bootstrap 5 for styling
- Axios for API calls

**Backend:**
- Node.js with Express.js
- MySQL database
- Sequelize ORM
- JWT for authentication
- bcrypt for password security

### Project Structure

```
spa-campaign-app/
├── src/                    # Frontend React application
│   ├── components/         # Reusable React components
│   │   ├── Auth/          # Login, Registration forms
│   │   ├── Dashboard/     # Campaign, Comment, Reaction components
│   │   └── Common/        # Protected routes, shared components
│   ├── pages/             # Page-level components
│   ├── context/           # Global state (Auth, Theme)
│   ├── services/          # API communication layer
│   ├── config/            # Configuration files
│   └── styles/            # Component-specific CSS
│
├── server/                # Backend Node.js application
│   ├── controllers/       # Request handlers
│   ├── models/            # Sequelize database models
│   ├── routes/            # API endpoint definitions
│   ├── middleware/        # Auth, validation middleware
│   └── config/            # Database configuration
│
└── public/                # Static assets
```

---

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get current user profile

### Campaigns
- `GET /api/campaigns` - Get all campaigns
- `GET /api/campaigns/:id` - Get campaign by ID
- `POST /api/campaigns` - Create new campaign (authenticated)
- `PUT /api/campaigns/:id` - Update campaign (owner only)
- `DELETE /api/campaigns/:id` - Delete campaign (owner/admin)

### Comments
- `GET /api/comments/campaign/:campaignId` - Get campaign comments
- `POST /api/comments` - Add comment (authenticated)
- `DELETE /api/comments/:id` - Delete comment (owner/admin)

### Reactions
- `POST /api/reactions` - Add/update reaction (authenticated)
- `DELETE /api/reactions/:campaignId` - Remove reaction

### Admin
- `GET /api/admin/users` - Get all users (admin only)
- `PATCH /api/admin/users/:id/role` - Update user role (admin only)
- `PATCH /api/admin/users/:id/status` - Activate/deactivate user (admin only)

---

## 🧪 Testing

Run test suite:
```bash
npm test
```

Run tests with coverage:
```bash
npm test -- --coverage
```

---

## 📦 Build for Production

Create optimized production build:
```bash
npm run build
```

The build artifacts will be stored in the `build/` directory.

---

## 📚 Documentation

- **[DEVELOPERS.md](DEVELOPERS.md)** - Developer guide, coding conventions, setup instructions
- **[ARCHITECTURE.md](ARCHITECTURE.md)** - System architecture, data flow diagrams, component structure
- **[BACKEND_SETUP.md](BACKEND_SETUP.md)** - Detailed backend configuration and API documentation

---

## 🔒 Security Features

- JWT token-based authentication
- Password hashing with bcrypt (10 salt rounds)
- Protected API routes with middleware
- Input validation and sanitization
- Role-based authorization (user, admin)
- Secure HTTP headers

---

## 👥 User Roles

- **User** (default): Create campaigns, comment, react
- **Admin**: All user permissions + user management, campaign moderation

---

## 🛠️ Development

### Key Technologies & Concepts

- **Controlled Components**: Form inputs bound to React state
- **Context API**: Global state management (authentication, theme)
- **Protected Routes**: Authorization checks before page render
- **Sequelize ORM**: Database models and relationships
- **JWT Middleware**: Token verification for protected endpoints

### Code Conventions

- Functional components with React Hooks (no class components)
- PascalCase for components (`LoginForm.js`)
- camelCase for functions and services (`authService.js`)
- Centralized API calls in `/services` directory
- Environment variables for configuration

---

## 🐛 Troubleshooting

### Backend won't start
- Verify MySQL is running
- Check `.env` database credentials
- Ensure database `spa_campaign_db` exists

### Frontend can't connect to backend
- Confirm backend is running on port 5000
- Check `src/config/api.js` has correct API URL
- Verify CORS is configured in server

### Authentication issues
- Clear browser localStorage and try again
- Check JWT_SECRET is set in backend `.env`
- Verify token expiration settings

---

## 📝 License

This project is for educational purposes.

---

## 👨‍💻 Author

**Nabin Bhattarai**  
GitHub: [@nabinbhattaraiau](https://github.com/nabinbhattaraiau)

---

## 🙏 Acknowledgments

Built with React (Create React App), Express.js, and MySQL as part of a full-stack web development project focused on creating impactful social awareness tools.
