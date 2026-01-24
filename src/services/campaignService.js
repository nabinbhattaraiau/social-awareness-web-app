import { API_BASE_URL, API_ENDPOINTS } from '../config/api';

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

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to fetch campaigns');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Get campaigns error:', error);
    throw error;
  }
}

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

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to fetch campaign');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Get campaign error:', error);
    throw error;
  }
}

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

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to create campaign');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Create campaign error:', error);
    throw error;
  }
}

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

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to update campaign');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Update campaign error:', error);
    throw error;
  }
}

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

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to delete campaign');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Delete campaign error:', error);
    throw error;
  }
}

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

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to approve campaign');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Approve campaign error:', error);
    throw error;
  }
}

