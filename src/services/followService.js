/**
 * Follow Service - API calls for social graph operations
 * 
 * Handles following, unfollowing, and follower/following lists
 */

import { API_BASE_URL } from '../config/api.js';

/**
 * Follow a user
 * @param {number} userId - User ID to follow
 * @param {string} token - Auth token
 * @returns {Promise} Response confirming follow
 */
export const followUser = async (userId, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/follows/${userId}/follow`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    return await response.json();
  } catch (err) {
    console.error('Follow user error:', err);
    throw err;
  }
};

/**
 * Unfollow a user
 * @param {number} userId - User ID to unfollow
 * @param {string} token - Auth token
 * @returns {Promise} Response confirming unfollow
 */
export const unfollowUser = async (userId, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/follows/${userId}/unfollow`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    return await response.json();
  } catch (err) {
    console.error('Unfollow user error:', err);
    throw err;
  }
};

/**
 * Get followers of a user
 * @param {number} userId - User ID
 * @param {number} limit - Results per page
 * @param {number} offset - Pagination offset
 * @param {string} token - Auth token
 * @returns {Promise} Response with followers array
 */
export const getFollowers = async (userId, token, limit = 20, offset = 0) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/follows/${userId}/followers?limit=${limit}&offset=${offset}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      }
    );

    return await response.json();
  } catch (err) {
    console.error('Fetch followers error:', err);
    throw err;
  }
};

/**
 * Get users that a user is following
 * @param {number} userId - User ID
 * @param {number} limit - Results per page
 * @param {number} offset - Pagination offset
 * @param {string} token - Auth token
 * @returns {Promise} Response with following array
 */
export const getFollowing = async (userId, token, limit = 20, offset = 0) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/follows/${userId}/following?limit=${limit}&offset=${offset}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      }
    );

    return await response.json();
  } catch (err) {
    console.error('Fetch following error:', err);
    throw err;
  }
};

/**
 * Get follower and following counts for a user
 * @param {number} userId - User ID
 * @param {string} token - Auth token
 * @returns {Promise} Response with follower/following counts
 */
export const getUserStats = async (userId, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/follows/${userId}/stats`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    return await response.json();
  } catch (err) {
    console.error('Fetch user stats error:', err);
    throw err;
  }
};

/**
 * Check if current user follows a target user
 * @param {number} userId - Target user ID
 * @param {string} token - Auth token
 * @returns {Promise} Response with isFollowing boolean
 */
export const checkFollowStatus = async (userId, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/follows/${userId}/check`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    return await response.json();
  } catch (err) {
    console.error('Check follow status error:', err);
    throw err;
  }
};
