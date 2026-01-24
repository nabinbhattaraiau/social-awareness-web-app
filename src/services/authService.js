import { API_BASE_URL, API_ENDPOINTS } from '../config/api';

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

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Login failed');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
}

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

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Registration failed');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Registration error:', error);
    throw error;
  }
}

export async function logoutUser(token) {
  try {
    const endpoint = `${API_BASE_URL}${API_ENDPOINTS.AUTH.LOGOUT}`;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Logout failed');
    }

    return true;
  } catch (error) {
    console.error('Logout error:', error);
    return true;
  }
}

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
