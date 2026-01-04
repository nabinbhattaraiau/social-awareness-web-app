/**
 * Authentication Context
 * Provides global authentication state and methods to all components
 * This follows React Context API pattern for avoiding prop drilling
 */

import React, { createContext, useContext, useState, useCallback } from 'react';
import { loginUser, registerUser, getUserProfile } from '../services/authService';

// Create the context object
const AuthContext = createContext(null);

/**
 * AuthProvider Component
 * Wraps the app and provides authentication state to all child components
 * 
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components
 */
export function AuthProvider({ children }) {
  // State management
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [authToken, setAuthToken] = useState(localStorage.getItem('authToken') || null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Login function
   * Calls backend API to authenticate user and stores token
   * 
   * @param {string} email - User email
   * @param {string} password - User password
   * @returns {Promise<boolean>} - Success status
   */
  const login = useCallback(async (email, password) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await loginUser(email, password);
      
      if (response.success) {
        // Store token in localStorage
        localStorage.setItem('authToken', response.token);
        
        // Update state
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
   * Register function
   * Creates a new user account
   * 
   * @param {string} name - User full name
   * @param {string} email - User email
   * @param {string} password - User password
   * @returns {Promise<boolean>} - Success status
   */
  const register = useCallback(async (name, email, password) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await registerUser(name, email, password);
      
      if (response.success) {
        // Store token in localStorage
        localStorage.setItem('authToken', response.token);
        
        // Update state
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
   * Logout function
   * Clears auth token and user data
   */
  const logout = useCallback(() => {
    localStorage.removeItem('authToken');
    setAuthToken(null);
    setUser(null);
    setIsAuthenticated(false);
    setError(null);
  }, []);

  /**
   * Check authentication status on app load
   * TODO: Call backend to validate token when available
   */
  const checkAuth = useCallback(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      // TODO: Verify token with backend
      // For now, just restore from localStorage
      setAuthToken(token);
      setIsAuthenticated(true);
    }
  }, []);

  // Prepare context value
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

/**
 * useAuth Hook
 * Custom hook to access authentication context
 * Usage: const { isAuthenticated, user, login, logout } = useAuth();
 * 
 * @returns {Object} - Auth context value
 * @throws {Error} - If used outside AuthProvider
 */
export function useAuth() {
  const context = useContext(AuthContext);
  
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  
  return context;
}
