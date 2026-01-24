import { API_BASE_URL } from '../config/api';

const newsAPI = `${API_BASE_URL}/news`;

export const newsService = {
  /**
   * Get all news articles
   */
  getAllNews: async (page = 1, limit = 10, category = '') => {
    const response = await fetch(`${newsAPI}?page=${page}&limit=${limit}&category=${category}`);
    if (!response.ok) throw new Error('Failed to fetch news');
    return response.json();
  },

  /**
   * Get single news by ID
   */
  getNewsById: async (id) => {
    const response = await fetch(`${newsAPI}/${id}`);
    if (!response.ok) throw new Error('Failed to fetch news');
    return response.json();
  },

  /**
   * Get news by slug
   */
  getNewsBySlug: async (slug) => {
    const response = await fetch(`${newsAPI}/slug/${slug}`);
    if (!response.ok) throw new Error('Failed to fetch news');
    return response.json();
  },

  /**
   * Create news article
   */
  createNews: async (newsData) => {
    const token = localStorage.getItem('authToken');
    const response = await fetch(newsAPI, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(newsData),
    });
    if (!response.ok) throw new Error('Failed to create news');
    return response.json();
  },

  /**
   * Update news article
   */
  updateNews: async (id, newsData) => {
    const token = localStorage.getItem('authToken');
    const response = await fetch(`${newsAPI}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(newsData),
    });
    if (!response.ok) throw new Error('Failed to update news');
    return response.json();
  },

  /**
   * Publish news
   */
  publishNews: async (id, published) => {
    const token = localStorage.getItem('authToken');
    const response = await fetch(`${newsAPI}/${id}/publish`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ published }),
    });
    if (!response.ok) throw new Error('Failed to publish news');
    return response.json();
  },

  /**
   * Delete news
   */
  deleteNews: async (id) => {
    const token = localStorage.getItem('authToken');
    const response = await fetch(`${newsAPI}/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    if (!response.ok) throw new Error('Failed to delete news');
    return response.json();
  },

  /**
   * Get trending news
   */
  getTrendingNews: async (limit = 5) => {
    const response = await fetch(`${newsAPI}/trending?limit=${limit}`);
    if (!response.ok) throw new Error('Failed to fetch trending news');
    return response.json();
  },
};

export default newsService;
