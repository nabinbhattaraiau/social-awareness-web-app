# Architecture & Data Flow Diagrams

## 1. Application Structure (What files do what)

```
┌─────────────────────────────────────────────────────────────┐
│                     APP STRUCTURE                            │
└─────────────────────────────────────────────────────────────┘

ENTRY POINT:
index.js (calls ReactDOM.render(<App />))
    ↓
    
ROOT COMPONENT:
App.js (sets up Router and AuthProvider)
    ├─ Router (from react-router-dom)
    │   └─ AuthProvider (provides global auth state)
    │       └─ AppRoutes (handles all routes)
    │           ├─ Route "/login" → LoginPage
    │           └─ Route "/home" → ProtectedRoute → HomePage
    │
    
PAGES:
├─ LoginPage.js (container for LoginForm)
│   └─ LoginForm.js (the actual form component)
│
└─ HomePage.js (dashboard after login)

GLOBAL STATE:
AuthContext.js 
├─ AuthProvider (provides context)
└─ useAuth hook (consumed by components)

SERVICES (API calls):
├─ authService.js (login, logout, register)
└─ campaignService.js (coming soon)

CONFIG:
config/api.js (API endpoints and base URL)

STYLES:
├─ App.css (global)
├─ LoginForm.css (login form styles)
└─ HomePage.css (home page styles)
```

---

## 2. Data Flow: User Logs In

```
USER INTERACTION:
┌──────────────────────────────────┐
│ User types email in form         │
└──────────────────────────────────┘
           ↓
┌──────────────────────────────────────────────────────────────┐
│ LoginForm.js - handleChange()    (Event Handler - Line 34)  │
│ ├─ e.target.value = "test@email.com"                       │
│ └─ setEmail("test@email.com")  ← Updates state             │
└──────────────────────────────────────────────────────────────┘
           ↓
┌──────────────────────────────────────────────────────────────┐
│ LoginForm.js - State Updated                                 │
│ ├─ State: email = "test@email.com"  ← React re-renders    │
│ └─ Input value={email} shows "test@email.com"              │
└──────────────────────────────────────────────────────────────┘
           ↓
┌──────────────────────────────────────────────────────────────┐
│ User Submits Form (clicks Login button)                      │
└──────────────────────────────────────────────────────────────┘
           ↓
┌──────────────────────────────────────────────────────────────┐
│ LoginForm.js - handleSubmit()  (Line 38)                    │
│ ├─ e.preventDefault()  ← Stop page reload                  │
│ ├─ validateForm()      ← Check email/password format      │
│ └─ onSubmit({ email, password })  ← Call parent's function │
└──────────────────────────────────────────────────────────────┘
           ↓
┌──────────────────────────────────────────────────────────────┐
│ LoginPage.js - handleLogin()  (Line 27)                     │
│ ├─ Calls: login(email, password)  ← From AuthContext      │
└──────────────────────────────────────────────────────────────┘
           ↓
┌──────────────────────────────────────────────────────────────┐
│ AuthContext.js - login()  (Line 32)                         │
│ ├─ setIsLoading(true)                                       │
│ ├─ (Call API - not implemented in prototype)               │
│ ├─ setAuthToken(mockToken)                                 │
│ ├─ setUser(mockUser)                                       │
│ └─ setIsAuthenticated(true)  ← USER IS NOW LOGGED IN      │
└──────────────────────────────────────────────────────────────┘
           ↓
┌──────────────────────────────────────────────────────────────┐
│ LoginPage.js - Login Success                                 │
│ ├─ navigate('/home')  ← Redirect to home page              │
└──────────────────────────────────────────────────────────────┘
           ↓
┌──────────────────────────────────────────────────────────────┐
│ React Router - Route Change                                  │
│ ├─ New URL: /home                                           │
│ └─ App.js detects route change                             │
└──────────────────────────────────────────────────────────────┘
           ↓
┌──────────────────────────────────────────────────────────────┐
│ ProtectedRoute.js - Checks Auth (Line 19)                  │
│ ├─ useAuth() → isAuthenticated = true  ← We already logged in│
│ └─ Renders HomePage (not redirect to login)                │
└──────────────────────────────────────────────────────────────┘
           ↓
┌──────────────────────────────────────────────────────────────┐
│ HomePage.js - Renders                                        │
│ ├─ useAuth() → user = { id: 1, email: "test@email.com" }  │
│ ├─ Shows: "Welcome to Campaign Management"                  │
│ ├─ Shows: "Logged in as: test"                             │
│ └─ Shows: Logout button                                    │
└──────────────────────────────────────────────────────────────┘
           ↓
┌──────────────────────────────────────────────────────────────┐
│ USER CAN NOW:                                                │
│ ✓ See their user info on home page                         │
│ ✓ Click Logout button to logout                            │
└──────────────────────────────────────────────────────────────┘
```

---

## 3. Component Tree (What contains what)

```
App
├─ Router
│   └─ AuthProvider
│       └─ AppRoutes
│           ├─ Route: /login
│           │   └─ LoginPage
│           │       └─ LoginForm
│           │
│           ├─ Route: /home (Protected)
│           │   └─ ProtectedRoute
│           │       └─ HomePage
│           │           └─ User Info Display
│           │
│           └─ Route: / (Redirect to /login)
```

---

## 4. State Flow (How data flows down)

```
GLOBAL STATE (AuthContext)
│
├─ isAuthenticated: boolean
├─ user: { id, email, name }
├─ authToken: string
├─ isLoading: boolean
├─ error: string
├─ login(): function
├─ logout(): function
└─ checkAuth(): function

│↓ (Provided to all components via Context)

COMPONENT STATE (Local to each component)
│
├─ LoginForm
│   ├─ email: string (state)
│   ├─ password: string (state)
│   └─ validationErrors: object (state)
│
├─ LoginPage
│   └─ apiError: string (state)
│
└─ HomePage
    └─ (No local state - uses context)
```

---

## 5. Props vs State vs Context

```
┌──────────────────────────────────────────────────────────────┐
│                    PROPS (Parent → Child)                    │
├──────────────────────────────────────────────────────────────┤
│ Example: LoginPage → LoginForm                               │
│                                                              │
│ LoginPage (Parent):                                          │
│ <LoginForm                                                   │
│   onSubmit={handleLogin}     ← Prop 1 (function)           │
│   isLoading={isLoading}      ← Prop 2 (boolean)            │
│   error={apiError}           ← Prop 3 (string)             │
│ />                                                           │
│                                                              │
│ LoginForm (Child):                                           │
│ function LoginForm({ onSubmit, isLoading, error }) {        │
│   // Can use these props                                    │
│   // They're read-only (immutable)                          │
│ }                                                            │
└──────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│                STATE (Within Component)                      │
├──────────────────────────────────────────────────────────────┤
│ Example: LoginForm manages form input state                  │
│                                                              │
│ function LoginForm() {                                       │
│   const [email, setEmail] = useState('');   ← State         │
│   const [password, setPassword] = useState('');              │
│                                                              │
│   return (                                                   │
│     <input                                                   │
│       value={email}          ← Value from state             │
│       onChange={(e) => setEmail(e.target.value)}  ← Update │
│     />                                                       │
│   );                                                         │
│ }                                                            │
│                                                              │
│ State is MUTABLE - can change as user interacts             │
└──────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│           CONTEXT (Global State - No Prop Drilling)          │
├──────────────────────────────────────────────────────────────┤
│ Example: Auth state available everywhere                     │
│                                                              │
│ App.js (Root):                                               │
│ <AuthProvider>              ← Provides context               │
│   <LoginPage />             ← Can use auth state            │
│   <HomePage />              ← Can use auth state            │
│ </AuthProvider>                                              │
│                                                              │
│ LoginPage or HomePage:                                       │
│ const { isAuthenticated, user, login, logout } = useAuth();  │
│                                                              │
│ No need to pass through 5 parent components!                │
└──────────────────────────────────────────────────────────────┘
```

---

## 6. React Developer Tools - What You'll See

```
When you open React DevTools and click on <LoginForm>:

RIGHT SIDE PANEL:
┌─────────────────────────────┐
│ LoginForm                   │
├─────────────────────────────┤
│ props:                      │
│   ├─ onSubmit: ƒ()         │ ← Function
│   ├─ isLoading: false      │ ← Boolean
│   └─ error: null           │ ← String or null
│                             │
│ hooks:                      │
│   ├─ State: ""            │ ← email state
│   ├─ State: ""            │ ← password state
│   └─ State: {}            │ ← validationErrors state
├─────────────────────────────┤
│ source: LoginForm.js:18     │ ← File location
└─────────────────────────────┘

WHAT THIS TELLS YOU:
✓ What props the component received
✓ What state the component manages
✓ Where to find the component in code
✓ Current values of everything
```

---

## 7. File Dependency Chart

```
index.js
  ↓
App.js
  ├─ LoginPage.js
  │   └─ LoginForm.js
  │       ├─ useAuth() ← AuthContext.js
  │       └─ LoginForm.css
  │
  ├─ HomePage.js
  │   ├─ useAuth() ← AuthContext.js
  │   └─ HomePage.css
  │
  ├─ ProtectedRoute.js
  │   └─ useAuth() ← AuthContext.js
  │
  └─ Router
      └─ AuthProvider ← AuthContext.js

AuthContext.js (Global State)
  ├─ createContext()
  ├─ AuthProvider component
  └─ useAuth() hook

config/api.js (Configuration)
  └─ Used by authService.js

services/authService.js (API Calls)
  ├─ loginUser()
  ├─ logoutUser()
  └─ registerUser()
```

---

## 8. Key Interactions (Events That Trigger Actions)

```
1. USER TYPES IN FORM
   Input onChange → handleChange() → setEmail() → State Updates → Re-render

2. USER SUBMITS FORM
   Form onSubmit → handleSubmit() → preventDefault() → onSubmit() → Parent

3. USER CLICKS LOGOUT
   Button onClick → handleLogout() → logout() → Context Updates → Navigate

4. PAGE LOADS
   App.js useEffect() → checkAuth() → Check for saved token → Set state

5. ROUTE CHANGES
   navigate('/home') → React Router detects → Matches route → Renders component

6. PROTECTED ROUTE ACCESSED
   ProtectedRoute check → isAuthenticated? → Yes: Render | No: Redirect
```

---

## 9. Event Handling Detail

```
React Synthetic Events (Not native browser events):

onClick, onChange, onSubmit, onFocus, onBlur, onMouseEnter, onMouseLeave, etc.

Pattern Used in This App:
┌──────────────────────────────────────────────────────────────┐
│ <input                                                        │
│   value={email}              ← Controlled component          │
│   onChange={(e) => {         ← React synthetic event         │
│     const value = e.target.value;   ← Get value            │
│     setEmail(value);         ← Update state                 │
│   }}                                                         │
│ />                                                           │
└──────────────────────────────────────────────────────────────┘

Event Handler Binding Pattern:
- Arrow functions: onClick={() => handleLogout()}  ✓ BEST
- Bind in constructor: onClick={handleLogout.bind(this)}  (Class components)
- Direct reference: onClick={handleLogout}  (No args) ✓ Also good
```

---

## 10. Learning Journey Path

```
START HERE:
1. Run app: npm start
2. Login with test@example.com / password123
3. See Home page
4. Logout

THEN LEARN:
1. Open React DevTools (F12 → Components)
2. Watch state change as you interact
3. Read the files in this order:
   
   Simple → Complex:
   1. src/App.js (routing setup)
   2. src/components/Auth/LoginForm.js (form with state)
   3. src/pages/LoginPage.js (props from parent)
   4. src/context/AuthContext.js (global state)
   5. src/pages/HomePage.js (using context)

THEN PRACTICE:
1. Add a new input field to LoginForm
2. Add validation for new field
3. Display new field value on HomePage
4. Create a new page (CampaignList)
5. Add route to new page
6. Protect new page with ProtectedRoute

THEN BUILD:
1. Connect to real backend
2. Add more features
3. Deploy to cloud
```

---

## Understanding This Will Make You Productive!

When you understand:
- ✅ Props (parent → child data)
- ✅ State (component data)
- ✅ Context (global data)
- ✅ Events (user interactions)
- ✅ Forms (controlled components)
- ✅ Routing (page navigation)

You can build almost any React app!

The pattern is always:
1. User does something → Event fires
2. Event handler updates state
3. State changes → Component re-renders
4. UI updates → User sees change

That's React! 🚀
