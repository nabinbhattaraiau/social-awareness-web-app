/**
 * Campaign Service
 * Handles all API calls related to campaigns
 * Centralizes campaign API communication
 */

import { API_BASE_URL, API_ENDPOINTS } from '../config/api';

/**
 * Get all campaigns for current user
 * 
 * @param {string} token - Auth token
 * @returns {Promise<Array>} - Array of campaigns
 * @throws {Error} - If API call fails
 */
export async function getCampaigns(token) {
  try {
    const endpoint = `${API_BASE_URL}${API_ENDPOINTS.CAMPAIGNS.LIST}`;

    const response = await fetch(endpoint, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    console.log('Get campaigns response status:', response.status);

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to fetch campaigns');
    }

    const data = await response.json();
    return data; // Expected: { success, data, count }
  } catch (error) {
    console.error('Get campaigns error:', error);
    throw error;
  }
}

/**
 * Get single campaign by ID
 * 
 * @param {string} id - Campaign ID
 * @param {string} token - Auth token
 * @returns {Promise<Object>} - Campaign data
 * @throws {Error} - If API call fails
 */
export async function getCampaignById(id, token) {
  try {
    const endpoint = `${API_BASE_URL}${API_ENDPOINTS.CAMPAIGNS.GET(id)}`;

    const response = await fetch(endpoint, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    console.log('Get campaign response status:', response.status);

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to fetch campaign');
    }

    const data = await response.json();
    return data; // Expected: { success, data }
  } catch (error) {
    console.error('Get campaign error:', error);
    throw error;
  }
}

/**
 * Create new campaign
 * 
 * @param {Object} campaignData - Campaign data
 * @param {string} token - Auth token
 * @returns {Promise<Object>} - Created campaign
 * @throws {Error} - If API call fails
 */
export async function createCampaign(campaignData, token) {
  try {
    const endpoint = `${API_BASE_URL}${API_ENDPOINTS.CAMPAIGNS.CREATE}`;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(campaignData),
    });

    console.log('Create campaign response status:', response.status);

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to create campaign');
    }

    const data = await response.json();
    console.log('Campaign created successfully:', data);
    return data; // Expected: { success, message, data }
  } catch (error) {
    console.error('Create campaign error:', error);
    throw error;
  }
}

/**
 * Update campaign
 * 
 * @param {string} id - Campaign ID
 * @param {Object} campaignData - Updated campaign data
 * @param {string} token - Auth token
 * @returns {Promise<Object>} - Updated campaign
 * @throws {Error} - If API call fails
 */
export async function updateCampaign(id, campaignData, token) {
  try {
    const endpoint = `${API_BASE_URL}${API_ENDPOINTS.CAMPAIGNS.UPDATE(id)}`;

    const response = await fetch(endpoint, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(campaignData),
    });

    console.log('Update campaign response status:', response.status);

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to update campaign');
    }

    const data = await response.json();
    console.log('Campaign updated successfully:', data);
    return data; // Expected: { success, message, data }
  } catch (error) {
    console.error('Update campaign error:', error);
    throw error;
  }
}

/**
 * Delete campaign
 * 
 * @param {string} id - Campaign ID
 * @param {string} token - Auth token
 * @returns {Promise<Object>} - Success response
 * @throws {Error} - If API call fails
 */
export async function deleteCampaign(id, token) {
  try {
    const endpoint = `${API_BASE_URL}${API_ENDPOINTS.CAMPAIGNS.DELETE(id)}`;

    const response = await fetch(endpoint, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    console.log('Delete campaign response status:', response.status);

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to delete campaign');
    }

    const data = await response.json();
    console.log('Campaign deleted successfully:', data);
    return data; // Expected: { success, message }
  } catch (error) {
    console.error('Delete campaign error:', error);
    throw error;
  }
}

/**
 * Approve campaign (admin only)
 *
 * @param {string} id - Campaign ID
 * @param {string} token - Auth token
 * @returns {Promise<Object>} - Approval response
 * @throws {Error} - If API call fails
 */
export async function approveCampaign(id, token) {
  try {
    const endpoint = `${API_BASE_URL}${API_ENDPOINTS.CAMPAIGNS.APPROVE(id)}`;

    const response = await fetch(endpoint, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    console.log('Approve campaign response status:', response.status);

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to approve campaign');
    }

    const data = await response.json();
    console.log('Campaign approved successfully:', data);
    return data; // Expected: { success, message }
  } catch (error) {
    console.error('Approve campaign error:', error);
    throw error;
  }
}

