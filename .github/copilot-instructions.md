# Copilot Instructions - SPA Campaign Application

## Project Overview
A React-based Single Page Application for campaign management with phased prototype development leading to a cloud-deployed production application. The project involves both frontend (React/JavaScript) and backend components with cloud-based IAAS deployment.

## Architecture & Structure

### Technology Stack
- **Frontend**: React (JavaScript/JSX), client-side SPA
- **Backend**: To be determined (coordinate with database developer)
- **Deployment**: Cloud-based IAAS platform (selection TBD)
- **Authentication**: Custom login/logout system required

### Project Phases
1. **Prototype 1**: Core features - login, home, logout, basic functional requirements
2. **Final Application**: Full feature set based on reviewed requirements

### Directory Structure
```
src/
  components/        # Reusable React components
    Auth/           # Login, logout, authentication UI
    Dashboard/      # Home/main page
    Common/         # Shared components (nav, layout, etc.)
  pages/            # Page-level components
  services/         # API calls, backend communication
  context/          # React Context for state management
  config/           # Configuration (API endpoints, etc.)
  utils/            # Helper functions, constants
  styles/           # Global styles, theme
```

## Development Conventions

### Component Structure & Props vs State
- Use functional components with React Hooks (not class components)
- **Props**: Immutable data passed from parent → child; use for configuration and callbacks
- **State**: Mutable data managed within component via `useState`; use for dynamic UI changes
- Keep components small and focused on single responsibility
- Extract reusable components to `/components/Common`
- Use descriptive names: `LoginForm.js`, `CampaignCard.js`, not `Form1.js`
- Pass callbacks as props to child components for state updates in parents

### State Management
- Use `useState` for local component state
- Lift state to common parent when multiple children need same state
- Use `useContext` + React Context API for global state (auth status, user info)
- Avoid prop drilling; pass data through Context instead
- Document Context usage in files that consume it
- Example: Store user data in `context/AuthContext.js`, pass callbacks for login/logout

### Form Handling (Controlled Components)
- Always use controlled components: input value = state, onChange updates state
- Wire up `onChange` handlers to update component state for all form inputs
- For multi-input forms: use single `handleChange` with `event.target.name`
- Validate input on submit, show validation errors near fields
- Example: `<input value={email} onChange={(e) => setEmail(e.target.value)} />`

### Event Handling & Synthetic Events
- React uses synthetic events, not native browser events
- Bind event handlers with arrow functions: `onClick={() => handleClick()}`
- Prevent default behavior: `event.preventDefault()` in form submissions
- Use event delegation for performance with lists
- Know component lifecycle phases: mounting → updating → unmounting
- Use `useEffect` hook for side effects (API calls, subscriptions)

### Lists & Keys
- Always use unique, stable `key` prop when rendering lists
- Never use array index as key (causes rendering bugs with dynamic lists)
- Example: `{campaigns.map(c => <CampaignCard key={c.id} {...c} />)}`
- Missing keys will cause console warnings and state bugs

### Composition Over Inheritance
- Build complex components by composing simpler components
- Pass components as children using `props.children`
- Use render props pattern for shared behavior
- Example: `<Layout><Header /><MainContent /><Footer /></Layout>`

### Authentication Flow
- All auth logic in dedicated service (`services/authService.js`)
- Store auth tokens securely (consider localStorage/sessionStorage trade-offs)
- Protect routes: implement ProtectedRoute component
- Always check auth state before rendering protected pages
- Use Context to share auth state across entire app

### API Communication
- Centralize API calls in `services/` directory (e.g., `services/campaignApi.js`)
- Use consistent error handling and loading states
- Include request/response logging for debugging
- Document backend API endpoints and expected payloads
- Handle API calls in `useEffect` hooks, not directly in render

### Naming Conventions
- Files: PascalCase for components (`LoginForm.js`), camelCase for utilities (`authService.js`)
- Functions: camelCase (`handleSubmit`, `fetchCampaigns`)
- Constants: UPPER_SNAKE_CASE (`MAX_RETRIES`, `API_BASE_URL`)
- Variables: camelCase (`isLoading`, `userData`)
- Event handlers: `handle` prefix (`handleClick`, `handleSubmit`, `handleChange`)

## Critical Developer Workflows

### Initial Setup
```bash
npm install             # Install dependencies
npm start               # Start dev server (typically port 3000), hot reload enabled
npm run build           # Create optimized production build in /build folder
npm test                # Run test suite in watch mode (when tests are added)
```

### Development Tools
- **React Developer Tools**: Browser extension to inspect component tree, props, state
- Use to debug prop passing, state updates, and component rendering
- Check for unnecessary re-renders in performance profiling

### Testing & Quality
- Document test approach once established (unit tests, integration tests)
- Include manual test checklist for prototype milestones
- Coordinate with tester for Prototype 1 and final app reviews
- Create test files alongside components: `LoginForm.test.js` next to `LoginForm.js`

### Prototype 1 Requirements (Functional Baseline)
- **Login**: Authenticate users with credentials (controlled form, API call, token storage)
- **Home/Dashboard**: Display user info or campaign overview (conditional rendering based on auth state)
- **Logout**: Clear auth state and redirect to login (clear token, update Context, navigate)
- **Core Navigation**: Basic routing between pages (React Router setup)
- **Responsive UI**: Test on multiple screen sizes

### Documentation Requirements
- Inline code comments for complex logic
- JSDoc comments for functions and components
- Update `docs/` or `DEVELOPERS.md` with API integration details
- Document backend integration points and data models
- Record any architectural decisions (e.g., why Context over Redux)

## Key Patterns & Examples

### Props & State Pattern
```javascript
// Parent component - manages state, passes via props
function CampaignList() {
  const [campaigns, setCampaigns] = useState([]);
  
  const addCampaign = (newCampaign) => setCampaigns([...campaigns, newCampaign]);
  
  return (
    <>
      <CampaignForm onAdd={addCampaign} />
      <CampaignItems campaigns={campaigns} />
    </>
  );
}

// Child component - receives props, no state ownership
function CampaignItems({ campaigns }) {
  return campaigns.map(c => <CampaignCard key={c.id} name={c.name} />);
}
```

### Controlled Form Component
```javascript
function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'email') setEmail(value);
    if (name === 'password') setPassword(value);
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    // Submit to API
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input name="email" value={email} onChange={handleChange} />
      <input name="password" type="password" value={password} onChange={handleChange} />
      <button type="submit">Login</button>
    </form>
  );
}
```

### Conditional Rendering
```javascript
function Dashboard({ isLoading, campaigns }) {
  // Option 1: Ternary operator
  return isLoading ? <LoadingSpinner /> : <CampaignList campaigns={campaigns} />;
  
  // Option 2: Logical &&
  return (
    <>
      {campaigns.length > 0 && <CampaignList campaigns={campaigns} />}
      {campaigns.length === 0 && <EmptyState />}
    </>
  );
}
```

### Protected Route Pattern
Create `components/ProtectedRoute.js` to wrap authenticated pages:
```javascript
function ProtectedRoute({ component: Component }) {
  const { isAuthenticated, isLoading } = useAuth();
  
  if (isLoading) return <LoadingSpinner />;
  return isAuthenticated ? <Component /> : <Navigate to="/login" />;
}
```

### Context API for Auth
Maintain centralized auth state in `context/AuthContext.js`:
- Store: user info, auth token, isAuthenticated flag
- Methods: login(), logout(), checkAuth()
- Consumed by: ProtectedRoute, navbar, auth-dependent components
```javascript
const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(null);
  
  const login = (credentials) => {
    // API call, set auth state
  };
  
  return <AuthContext.Provider value={{ auth, login }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
```

### Service Layer Pattern
API services in `services/` handle all backend communication:
```javascript
// services/campaignApi.js
export const fetchCampaigns = async () => { 
  const response = await fetch(`${API_BASE_URL}/campaigns`);
  return response.json();
};

export const createCampaign = async (data) => { 
  const response = await fetch(`${API_BASE_URL}/campaigns`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return response.json();
};
```

### useEffect Hook for Data Fetching
```javascript
function CampaignList() {
  const [campaigns, setCampaigns] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchCampaigns();
        setCampaigns(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, []); // Empty dependency array = run once on mount
  
  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;
  return <CampaignItems campaigns={campaigns} />;
}
```

### List Rendering with Keys
```javascript
function CampaignList({ campaigns }) {
  return (
    <ul>
      {campaigns.map(campaign => (
        <li key={campaign.id}>
          <CampaignCard campaign={campaign} />
        </li>
      ))}
    </ul>
  );
}
```

### Composition Pattern
```javascript
function Layout({ children, showSidebar = false }) {
  return (
    <div className="layout">
      {showSidebar && <Sidebar />}
      <main>{children}</main>
    </div>
  );
}

// Usage
<Layout showSidebar={true}>
  <Header />
  <CampaignList />
  <Footer />
</Layout>
```

## Before Starting Development

### Pre-Development Checklist
- [x] Complete React training courses: Props & State, Events, Forms, Advanced Features
- [ ] Establish backend API contract with database developer (endpoints, request/response schemas)
- [ ] Define selected cloud platform for deployment (AWS/Azure/GCP)
- [ ] Set up project repository with `.env.example` and `.gitignore`
- [ ] Create initial `DEVELOPERS.md` documenting backend integration approach
- [x] Run `npm test` and verify test setup works (if using create-react-app)
- [ ] Install React Developer Tools browser extension for debugging

### Key Files to Create Early
- `src/config/api.js` - Centralized API endpoint configuration
- `src/context/AuthContext.js` - Authentication state management
- `src/services/authService.js` - Login/logout logic
- `src/components/ProtectedRoute.js` - Route protection wrapper
- `.env` and `.env.example` - Environment variable templates

## When Uncertain
- Check existing `services/` for API patterns before creating new endpoints
- Verify auth flow through `context/AuthContext.js` for any auth-related features
- Reference prototype requirements for scope of current phase
- Document any architectural decisions in code comments or `DEVELOPERS.md`
