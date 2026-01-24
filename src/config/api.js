const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REGISTER: '/auth/register',
    PROFILE: '/auth/profile',
    REFRESH: '/auth/refresh',
  },
  CAMPAIGNS: {
    LIST: '/campaigns',
    CREATE: '/campaigns',
    GET: (id) => `/campaigns/${id}`,
    UPDATE: (id) => `/campaigns/${id}`,
    DELETE: (id) => `/campaigns/${id}`,
    APPROVE: (id) => `/campaigns/${id}/approve`,
  },
  BUSINESSES: {
    LIST: '/businesses',
    CREATE: '/businesses',
    GET: (id) => `/businesses/${id}`,
    UPDATE: (id) => `/businesses/${id}`,
  },
};

export { API_BASE_URL };

export const buildApiUrl = (endpoint) => `${API_BASE_URL}${endpoint}`;
