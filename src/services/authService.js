/**
 * Authentication Service
 * Handles all API calls related to authentication
 * Centralizes API communication logic separate from React components
 */

import { API_BASE_URL, API_ENDPOINTS } from '../config/api';

/**
 * Login API call
 * Sends user credentials to backend and receives auth token
 * 
 * @param {string} email - User email address
 * @param {string} password - User password
 * @returns {Promise<Object>} - API response with token and user data
 * @throws {Error} - If API call fails
 */
export async function loginUser(email, password) {
  try {
    const endpoint = `${API_BASE_URL}${API_ENDPOINTS.AUTH.LOGIN}`;
    
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    console.log('Login response status:', response.status);

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Login failed');
    }

    const data = await response.json();
    console.log('Login successful:', data);

    return data; // Expected: { success, token, user }
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
}

/**
 * Register API call
 * Creates new user account
 * 
 * @param {string} name - User full name
 * @param {string} email - User email address
 * @param {string} password - User password
 * @returns {Promise<Object>} - API response with token and user data
 * @throws {Error} - If API call fails
 */
export async function registerUser(name, email, password) {
  try {
    const endpoint = `${API_BASE_URL}${API_ENDPOINTS.AUTH.REGISTER}`;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, password }),
    });

    console.log('Register response status:', response.status);

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Registration failed');
    }

    const data = await response.json();
    console.log('Registration successful:', data);

    return data;
  } catch (error) {
    console.error('Registration error:', error);
    throw error;
  }
}

/**
 * Logout API call
 * Notifies backend that user is logging out (optional)
 * 
 * @param {string} token - Current auth token
 * @returns {Promise<void>}
 */
export async function logoutUser(token) {
  try {
    const endpoint = `${API_BASE_URL}${API_ENDPOINTS.AUTH.LOGOUT}`;

    // Send logout request with auth token
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    console.log('Logout response status:', response.status);

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Logout failed');
    }

    return true;
  } catch (error) {
    console.error('Logout error:', error);
    // Don't throw - logout should work even if backend call fails
    return true;
  }
}

/**
 * Get user profile API call
 * Fetches current logged-in user's profile
 * 
 * @param {string} token - Current auth token
 * @returns {Promise<Object>} - User profile data
 * @throws {Error} - If API call fails
 */
export async function getUserProfile(token) {
  try {
    const endpoint = `${API_BASE_URL}${API_ENDPOINTS.AUTH.PROFILE}`;

    const response = await fetch(endpoint, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    console.log('Get profile response status:', response.status);

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to fetch profile');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Get profile error:', error);
    throw error;
  }
}
