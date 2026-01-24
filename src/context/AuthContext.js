/**
 * AuthContext - Global authentication state management using React Context API
 * 
 * This context provides authentication state and methods to all components
 * in the application without prop drilling. It manages:
 * - User authentication status
 * - User profile data
 * - Auth tokens (stored in localStorage for persistence)
 * - Login/logout/register operations
 * 
 * Usage: Import and use the useAuth() hook in any component
 * Example: const { user, login, logout, isAuthenticated } = useAuth();
 */
import React, { createContext, useContext, useState, useCallback } from 'react';
import { loginUser, registerUser, getUserProfile } from '../services/authService';

// Create context with null as default value
const AuthContext = createContext(null);

/**
 * AuthProvider - Context provider component that wraps the app
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children - Child components that will have access to auth context
 */
export function AuthProvider({ children }) {
  // Authentication state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null); // User profile data (id, name, email, role)
  const [authToken, setAuthToken] = useState(localStorage.getItem('authToken') || null);
  const [isLoading, setIsLoading] = useState(true); // Loading state for async operations
  const [error, setError] = useState(null); // Error messages from auth operations

  /**
   * login - Authenticates user with email and password
   * 
   * On success:
   * - Stores JWT token in localStorage for persistence across sessions
   * - Updates auth state (user, token, isAuthenticated)
   * - Returns true to indicate success
   * 
   * On failure:
   * - Sets error message
   * - Returns false
   * 
   * @param {string} email - User's email address
   * @param {string} password - User's password
   * @returns {Promise<boolean>} True if login successful, false otherwise
   */
  const login = useCallback(async (email, password) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await loginUser(email, password);
      
      if (response.success) {
        // Store token in localStorage for persistence
        localStorage.setItem('authToken', response.token);
        setAuthToken(response.token);
        setUser(response.user);
        setIsAuthenticated(true);
        return true;
      } else {
        throw new Error(response.message || 'Login failed');
      }
    } catch (err) {
      setError(err.message || 'Login failed');
      setIsAuthenticated(false);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * register - Creates a new user account
   * 
   * Automatically logs in the user after successful registration
   * 
   * @param {string} name - User's full name
   * @param {string} email - User's email address
   * @param {string} password - User's password
   * @returns {Promise<boolean>} True if registration successful, false otherwise
   */
  const register = useCallback(async (name, email, password) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await registerUser(name, email, password);
      
      if (response.success) {
        // Auto-login after registration
        localStorage.setItem('authToken', response.token);
        setAuthToken(response.token);
        setUser(response.user);
        setIsAuthenticated(true);
        return true;
      } else {
        throw new Error(response.message || 'Registration failed');
      }
    } catch (err) {
      setError(err.message || 'Registration failed');
      setIsAuthenticated(false);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * logout - Clears authentication state and removes stored token
   * 
   * This function:
   * - Removes token from localStorage
   * - Resets all auth state to initial values
   * - Should trigger redirect to login page (handled by ProtectedRoute)
   */
  const logout = useCallback(() => {
    localStorage.removeItem('authToken');
    setAuthToken(null);
    setUser(null);
    setIsAuthenticated(false);
    setError(null);
  }, []);

  /**
   * checkAuth - Verifies authentication status on app load
   * 
   * This function runs when the app first loads to check if there's
   * a valid auth token in localStorage. If found, it verifies the token
   * with the backend and restores the user's session.
   * 
   * This enables persistent login - users stay logged in across browser sessions.
   */
  const checkAuth = useCallback(async () => {
    const token = localStorage.getItem('authToken');
    if (token) {
      try {
        setIsLoading(true);
        // Verify token is still valid by fetching user profile
        const response = await getUserProfile(token);
        if (response.success) {
          setAuthToken(token);
          setUser(response.user);
          setIsAuthenticated(true);
        } else {
          // Token invalid or expired - clear storage
          localStorage.removeItem('authToken');
          setAuthToken(null);
          setUser(null);
          setIsAuthenticated(false);
        }
      } catch (err) {
        console.error('Token verification failed:', err);
        // Clear invalid token
        localStorage.removeItem('authToken');
        setAuthToken(null);
        setUser(null);
        setIsAuthenticated(false);
      } finally {
        setIsLoading(false);
      }
    } else {
      // No token found - user not logged in
      setIsLoading(false);
    }
  }, []);

  const value = {
    isAuthenticated,
    user,
    authToken,
    isLoading,
    error,
    login,
    register,
    logout,
    checkAuth,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  
  return context;
}
