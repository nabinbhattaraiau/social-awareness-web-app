# Complete Setup Guide - MySQL Backend + React Frontend

## Project Structure

```
spa-campaign-app/
├── src/                          # React Frontend
│   ├── components/
│   ├── pages/
│   ├── services/                 # API services
│   ├── context/                  # React Context
│   ├── config/                   # Configuration
│   └── ...
├── server/                       # Node.js Express Backend
│   ├── config/                   # Database config
│   ├── models/                   # Sequelize models
│   ├── controllers/              # Route controllers
│   ├── routes/                   # API routes
│   ├── middleware/               # Auth middleware
│   ├── server.js                 # Main server file
│   ├── package.json
│   ├── .env.example
│   └── README.md
├── .env                          # Frontend env (API URL)
├── .env.example
└── package.json                  # Frontend package.json
```

---

## Step 1: Setup MySQL Database

### On Windows with MySQL Community Server

**Option A: Using MySQL Command Line**
```bash
mysql -u root -p
```

Then create the database:
```sql
CREATE DATABASE spa_campaign_db;
```

**Option B: Using MySQL Workbench**
1. Open MySQL Workbench
2. Click "+" to create new connection
3. Click "Create Database"
4. Enter name: `spa_campaign_db`
5. Click "Apply"

---

## Step 2: Setup Backend Server

### 1. Navigate to server directory
```bash
cd server
```

### 2. Install dependencies
```bash
npm install
```

### 3. Create .env file
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

### 4. Update .env with your MySQL credentials
```
PORT=5000
NODE_ENV=development

# MySQL Configuration
DB_HOST=localhost
DB_PORT=3306
DB_NAME=spa_campaign_db
DB_USER=root
DB_PASSWORD=your_mysql_password

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_change_in_production
JWT_EXPIRE=7d

# CORS Configuration
CLIENT_URL=http://localhost:3000
```

### 5. Start backend server
**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

You should see:
```
✓ Database connection established successfully
✓ Database models synchronized
✓ Server running on port 5000
```

---

## Step 3: Setup Frontend

### 1. Navigate to project root
```bash
cd ..  # Go back to spa-campaign-app root
```

### 2. Frontend dependencies already installed
If needed:
```bash
npm install
```

### 3. Frontend .env already configured
Check `.env` file has:
```
REACT_APP_API_URL=http://localhost:5000/api
```

### 4. Start frontend dev server
```bash
npm start
```

App opens at `http://localhost:3000`

---

## Testing the Application

### 1. Register New User
- Click "Register here" on login page
- Enter: Name, Email, Password (6+ chars), Confirm Password
- Backend creates user in MySQL database
- Receives JWT token and auto-logs in

### 2. View Campaigns
- Successfully registered users see homepage with campaigns
- Campaigns are stored per user in database

### 3. Create Campaign
- Click "Create Campaign" button
- Enter campaign details
- Saved to `campaigns` table with user association

### 4. View Campaign Details
- Click "View" on any campaign card
- Shows full campaign information

### 5. Edit Campaign
- Click "Edit" button
- Update campaign details
- Changes saved to database

### 6. Delete Campaign
- Click delete (trash icon, when implemented)
- Campaign removed from database

### 7. Logout
- Click "Logout" button
- Clears JWT token from localStorage
- Redirects to login

---

## API Endpoints Reference

### Authentication (Public Routes)
```
POST /api/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

POST /api/auth/login
{
  "email": "john@example.com",
  "password": "password123"
}

GET /api/auth/profile
(requires Bearer token)
```

### Campaigns (Protected Routes - require JWT token)
```
GET /api/campaigns
(get all user's campaigns)

GET /api/campaigns/:id
(get single campaign)

POST /api/campaigns
{
  "name": "Campaign Name",
  "description": "Description",
  "status": "draft|active|completed|archived",
  "startDate": "2024-06-01",
  "endDate": "2024-08-31",
  "budget": 5000
}

PUT /api/campaigns/:id
(update campaign - same fields as POST)

DELETE /api/campaigns/:id
(delete campaign)
```

---

## Database Schema

### Users Table
```sql
CREATE TABLE Users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Campaigns Table
```sql
CREATE TABLE Campaigns (
  id INT PRIMARY KEY AUTO_INCREMENT,
  userId INT NOT NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  status ENUM('draft', 'active', 'completed', 'archived') DEFAULT 'draft',
  startDate DATE,
  endDate DATE,
  budget DECIMAL(10,2),
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES Users(id) ON DELETE CASCADE
);
```

---

## Troubleshooting

### "Cannot connect to database"
- Check MySQL is running
- Verify credentials in .env
- Verify database exists: `SHOW DATABASES;`

### "Email already exists"
- User already registered with that email
- Try different email or delete user from database

### "Invalid token"
- Token expired (max 7 days)
- Need to login again
- Check Authorization header format: `Bearer <token>`

### CORS Errors
- Check `CLIENT_URL` in server .env
- Should match frontend URL (http://localhost:3000)

### Frontend API calls failing
- Verify backend is running on port 5000
- Check REACT_APP_API_URL in .env
- Check browser console for detailed error

---

## Production Deployment (Azure - Future)

When ready to deploy to Azure:

1. **Backend Hosting**: Azure App Service
   - Connect MySQL (Azure Database for MySQL)
   - Update DB credentials in Azure
   - Deploy via Git or Azure DevOps

2. **Frontend Hosting**: Azure Static Web Apps
   - Build React app: `npm run build`
   - Deploy build folder
   - Update API_URL to production backend

3. **Security**:
   - Update JWT_SECRET to strong random value
   - Enable HTTPS
   - Set proper CORS origins
   - Use environment-specific secrets

---

## Running Both Servers Together

### Terminal 1 - Backend
```bash
cd server
npm run dev
```

### Terminal 2 - Frontend  
```bash
npm start
```

Both should be running and communicating successfully!

---

## Key Files

**Frontend Authentication:**
- `src/context/AuthContext.js` - Auth state management
- `src/services/authService.js` - API calls to /api/auth
- `src/pages/LoginPage.js` - Login UI
- `src/pages/RegistrationPage.js` - Registration UI

**Frontend Campaigns:**
- `src/services/campaignService.js` - Campaign API calls
- `src/components/Dashboard/CampaignList.js` - Display campaigns
- `src/pages/HomePage.js` - Main dashboard

**Backend Authentication:**
- `server/controllers/authController.js` - Register/login logic
- `server/routes/authRoutes.js` - Auth endpoints
- `server/models/User.js` - User database schema

**Backend Campaigns:**
- `server/controllers/campaignController.js` - CRUD operations
- `server/routes/campaignRoutes.js` - Campaign endpoints
- `server/models/Campaign.js` - Campaign database schema

---

## Next Steps

After setup is complete, you can:

1. ✅ Register new users
2. ✅ Login/logout
3. ✅ View user campaigns
4. ✅ Create new campaigns
5. ✅ Edit campaigns
6. ✅ Delete campaigns
7. 🔄 Add campaign filtering/search
8. 🔄 Add campaign categories
9. 🔄 Add user profile page
10. 🔄 Deploy to Azure
