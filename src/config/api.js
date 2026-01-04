/**
 * API Configuration
 * Centralized configuration for all API endpoints and settings
 * Environment variables should be set in .env file
 */

// Get the base URL from environment, default to localhost for development
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// API Endpoints
export const API_ENDPOINTS = {
  // Authentication endpoints
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REGISTER: '/auth/register',
    PROFILE: '/auth/profile',
    REFRESH: '/auth/refresh',
  },
  // Campaign endpoints (to be implemented with backend)
  CAMPAIGNS: {
    LIST: '/campaigns',
    CREATE: '/campaigns',
    GET: (id) => `/campaigns/${id}`,
    UPDATE: (id) => `/campaigns/${id}`,
    DELETE: (id) => `/campaigns/${id}`,
    APPROVE: (id) => `/campaigns/${id}/approve`,
  },
};

export { API_BASE_URL };

/**
 * Helper function to build full API URL
 * @param {string} endpoint - The endpoint path (e.g., '/auth/login')
 * @returns {string} - Full API URL
 */
export const buildApiUrl = (endpoint) => `${API_BASE_URL}${endpoint}`;
