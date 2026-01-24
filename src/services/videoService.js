import { API_BASE_URL } from '../config/api';

const videoAPI = `${API_BASE_URL}/videos`;

export const videoService = {
  /**
   * Get all videos
   */
  getAllVideos: async (page = 1, limit = 10, category = '', sort = 'recent') => {
    const response = await fetch(`${videoAPI}?page=${page}&limit=${limit}&category=${category}&sort=${sort}`);
    if (!response.ok) throw new Error('Failed to fetch videos');
    return response.json();
  },

  /**
   * Get single video by ID
   */
  getVideoById: async (id) => {
    const response = await fetch(`${videoAPI}/${id}`);
    if (!response.ok) throw new Error('Failed to fetch video');
    return response.json();
  },

  /**
   * Get video by slug
   */
  getVideoBySlug: async (slug) => {
    const response = await fetch(`${videoAPI}/slug/${slug}`);
    if (!response.ok) throw new Error('Failed to fetch video');
    return response.json();
  },

  /**
   * Create video
   */
  createVideo: async (videoData) => {
    const token = localStorage.getItem('authToken');
    const response = await fetch(videoAPI, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(videoData),
    });
    if (!response.ok) throw new Error('Failed to create video');
    return response.json();
  },

  /**
   * Update video
   */
  updateVideo: async (id, videoData) => {
    const token = localStorage.getItem('authToken');
    const response = await fetch(`${videoAPI}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(videoData),
    });
    if (!response.ok) throw new Error('Failed to update video');
    return response.json();
  },

  /**
   * Publish video
   */
  publishVideo: async (id, published) => {
    const token = localStorage.getItem('authToken');
    const response = await fetch(`${videoAPI}/${id}/publish`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ published }),
    });
    if (!response.ok) throw new Error('Failed to publish video');
    return response.json();
  },

  /**
   * Feature video (admin only)
   */
  featureVideo: async (id, featured) => {
    const token = localStorage.getItem('authToken');
    const response = await fetch(`${videoAPI}/${id}/feature`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ featured }),
    });
    if (!response.ok) throw new Error('Failed to feature video');
    return response.json();
  },

  /**
   * Delete video
   */
  deleteVideo: async (id) => {
    const token = localStorage.getItem('authToken');
    const response = await fetch(`${videoAPI}/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    if (!response.ok) throw new Error('Failed to delete video');
    return response.json();
  },

  /**
   * Get featured videos
   */
  getFeaturedVideos: async (limit = 5) => {
    const response = await fetch(`${videoAPI}/featured?limit=${limit}`);
    if (!response.ok) throw new Error('Failed to fetch featured videos');
    return response.json();
  },

  /**
   * Get trending videos
   */
  getTrendingVideos: async (limit = 5) => {
    const response = await fetch(`${videoAPI}/trending?limit=${limit}`);
    if (!response.ok) throw new Error('Failed to fetch trending videos');
    return response.json();
  },

  /**
   * Toggle like on a video
   */
  toggleLike: async (id) => {
    const token = localStorage.getItem('authToken');
    if (!token) throw new Error('Authentication required');

    const response = await fetch(`${videoAPI}/${id}/like`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) throw new Error('Failed to update like');
    return response.json();
  },

  /**
   * Get like count (and user like state when authenticated)
   */
  getLikes: async (id, token) => {
    const response = await fetch(`${videoAPI}/${id}/likes`, {
      headers: token ? { 'Authorization': `Bearer ${token}` } : {},
    });
    if (!response.ok) throw new Error('Failed to fetch likes');
    return response.json();
  },
};

export default videoService;
