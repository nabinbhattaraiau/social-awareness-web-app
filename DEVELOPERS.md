# SPA Campaign Application - Developer Guide

## Project Overview

This is a **React Single Page Application (SPA)** for campaign management with a phased development approach:

- **Prototype 1**: Login, Home/Dashboard, Logout (in progress)
- **Final App**: Full feature set based on reviewed requirements

## Quick Start

### 1. Installation
```bash
npm install
```

### 2. Start Development Server
```bash
npm start
```

The app will open at `http://localhost:3000`

### 3. Login (Demo Mode)
- **Email**: Any email address (e.g., test@example.com)
- **Password**: Any password with at least 6 characters
- The app uses mock authentication in prototype phase

## Project Structure

```
src/
├── components/        # Reusable React components
│   ├── Auth/         # Authentication-related components
│   │   └── LoginForm.js
│   └── Common/       # Shared components
│       └── ProtectedRoute.js
├── pages/            # Page-level components
│   ├── LoginPage.js
│   └── HomePage.js
├── context/          # React Context (global state)
│   └── AuthContext.js
├── services/         # API communication
│   └── authService.js
├── config/           # Configuration
│   └── api.js
├── styles/           # Global styles
│   ├── LoginForm.css
│   └── HomePage.css
├── App.js            # Root component with routing
└── index.js          # Application entry point
```

## Key Concepts (Learning Focus)

### 1. **Controlled Components**
- Form inputs have values bound to React state
- See: `LoginForm.js` - demonstrates email/password inputs tied to state
- Pattern: `value={email} onChange={handleChange}`

### 2. **State Management**
- **Local State**: `useState` within components (LoginForm)
- **Global State**: `useContext` with Context API (AuthContext)
- Prevents "prop drilling" - passing data through many component levels

### 3. **Event Handling**
- Arrow functions for binding: `onClick={() => handleLogout()}`
- preventDefault() to stop default behavior: `e.preventDefault()`
- Synthetic events (React wrapper around native browser events)

### 4. **Routing**
- React Router handles navigation between pages
- Routes: `/login` (public) and `/home` (protected)
- ProtectedRoute component redirects unauthorized users to login

### 5. **Props vs State**
- **Props**: Immutable data passed parent → child
  - LoginForm receives `onSubmit`, `isLoading`, `error` as props
- **State**: Mutable data managed within component
  - LoginPage uses state for tracking login errors

### 6. **API Integration**
- All API calls centralized in `services/authService.js`
- Config in `src/config/api.js` defines endpoints
- Components use AuthContext to call login/logout

## Development Workflow

### Build for Production
```bash
npm run build
```
Creates optimized build in `/build` folder

### Run Tests
```bash
npm test
```
Starts test runner (when tests are added)

### Environment Variables
Create `.env` file (copy from `.env.example`):
```
REACT_APP_API_URL=http://localhost:5000/api
```

## Prototype 1 Requirements (Completed)

✅ **Login Page**
- Controlled form with email/password inputs
- Form validation (email format, password length)
- Demo mode authentication (no backend required)

✅ **Home/Dashboard**
- Shows logged-in user info
- Navigation bar with logout button
- Conditional rendering based on auth state

✅ **Core Navigation**
- React Router setup with protected routes
- Automatic redirect to login for unauthenticated users

## Next Steps (Prototype 1 Enhancement)

Before moving to Final App, consider:

1. **Backend Integration**
   - Replace mock auth in AuthContext with real API calls
   - Coordinate with database developer on endpoints

2. **Error Handling**
   - Add error boundaries for component crashes
   - Better error messages from API

3. **Styling & Responsive Design**
   - Add CSS framework (Bootstrap, Tailwind) if needed
   - Test on mobile devices

4. **Security**
   - HTTPS only in production
   - Secure token storage strategy
   - CORS configuration

5. **Testing**
   - Unit tests with Jest (configured by create-react-app)
   - Integration tests for auth flow

## Useful Chrome Extensions

- **React Developer Tools**: Inspect component tree, props, state
  - Available on Chrome Web Store
  - Essential for debugging React applications

## Code Style Guide

- **Components**: PascalCase (LoginForm.js)
- **Utils/Services**: camelCase (authService.js)
- **Functions**: camelCase (handleSubmit, fetchCampaigns)
- **Constants**: UPPER_SNAKE_CASE (API_BASE_URL)
- **Comments**: Explain WHY, not WHAT (code shows what)

## Common Issues & Solutions

### Issue: "useAuth must be used within AuthProvider"
- **Solution**: Ensure components using useAuth are inside `<AuthProvider>` wrapper
- See: App.js - AuthProvider wraps AppRoutes

### Issue: React Router not working
- **Solution**: Ensure `<BrowserRouter>` wraps entire app
- See: App.js - Router wraps AuthProvider

### Issue: Environment variables not loading
- **Solution**: 
  1. Restart dev server after editing .env
  2. Variables must start with REACT_APP_
  3. Access via `process.env.REACT_APP_*`

## Architecture Decisions

**Why Context API instead of Redux?**
- Simpler setup for Prototype 1
- Built-in React feature (no external dependencies)
- Sufficient for authentication state

**Why separate services layer?**
- Centralize API communication
- Easier to test and mock
- Clear separation of concerns

**Why ProtectedRoute component?**
- Reusable way to protect multiple routes
- Handles loading and auth check in one place
- Cleaner than inline conditional logic

## Contact & Questions

- Backend Integration: Coordinate with database developer
- Design/UX: Follow modern card-based patterns (see CardPatterns.css)
- Architecture: Document decisions in code comments

## Useful Links

- [React Documentation](https://react.dev)
- [React Router Documentation](https://reactrouter.com)
- [Create React App Docs](https://create-react-app.dev)
