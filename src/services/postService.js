/**
 * Posts Service - API calls for social feed operations
 * 
 * Handles all post-related API interactions
 */

import { API_BASE_URL } from '../config/api.js';

/**
 * Fetch paginated feed posts from followed users
 * @param {string} token - Auth token
 * @param {number} limit - Number of posts per page
 * @param {number} offset - Pagination offset
 * @returns {Promise} Response with posts array and total count
 */
export const fetchPosts = async (token, limit = 10, offset = 0) => {
  try {
    const response = await fetch(`${API_BASE_URL}/posts?limit=${limit}&offset=${offset}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    return await response.json();
  } catch (err) {
    console.error('Fetch posts error:', err);
    throw err;
  }
};

/**
 * Create a new post
 * @param {Object} postData - { content, imageUrl, hashtags, mentions }
 * @param {string} token - Auth token
 * @returns {Promise} Response with created post
 */
export const createPost = async (postData, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/posts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(postData),
    });

    return await response.json();
  } catch (err) {
    console.error('Create post error:', err);
    throw err;
  }
};

/**
 * Get a single post by ID
 * @param {number} postId - Post ID
 * @param {string} token - Auth token
 * @returns {Promise} Response with post and all interactions
 */
export const getPostById = async (postId, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/posts/${postId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    return await response.json();
  } catch (err) {
    console.error('Fetch post error:', err);
    throw err;
  }
};

/**
 * Delete a post
 * @param {number} postId - Post ID
 * @param {string} token - Auth token
 * @returns {Promise} Response confirming deletion
 */
export const deletePost = async (postId, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/posts/${postId}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    return await response.json();
  } catch (err) {
    console.error('Delete post error:', err);
    throw err;
  }
};
