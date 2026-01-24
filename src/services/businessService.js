import { API_BASE_URL, API_ENDPOINTS } from '../config/api';

const jsonHeaders = (token) => ({
  'Content-Type': 'application/json',
  Authorization: `Bearer ${token}`,
});

export async function listBusinesses(token) {
  const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.BUSINESSES.LIST}`, {
    method: 'GET',
    headers: jsonHeaders(token),
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to fetch businesses');
  }
  return response.json();
}

export async function getBusinessById(id, token) {
  const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.BUSINESSES.GET(id)}`, {
    method: 'GET',
    headers: jsonHeaders(token),
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to fetch business');
  }
  return response.json();
}

export async function createBusiness(payload, token) {
  const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.BUSINESSES.CREATE}`, {
    method: 'POST',
    headers: jsonHeaders(token),
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to create business');
  }
  return response.json();
}

export async function updateBusiness(id, payload, token) {
  const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.BUSINESSES.UPDATE(id)}`, {
    method: 'PUT',
    headers: jsonHeaders(token),
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to update business');
  }
  return response.json();
}
