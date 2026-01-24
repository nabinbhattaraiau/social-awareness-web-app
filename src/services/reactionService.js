import { API_BASE_URL } from '../config/api.js';

export const fetchReactionsByCampaign = async (campaignId) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/reactions/campaign/${campaignId}`
    );
    if (!response.ok) {
      throw new Error('Failed to fetch reactions');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching reactions:', error);
    throw error;
  }
};

export const fetchReactionSummary = async (campaignId) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/reactions/summary/${campaignId}`
    );
    if (!response.ok) {
      throw new Error('Failed to fetch reaction summary');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching reaction summary:', error);
    throw error;
  }
};

export const addReaction = async (campaignId, reactionType, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/reactions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        campaignId,
        reactionType,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to add reaction');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error adding reaction:', error);
    throw error;
  }
};

export const removeReaction = async (campaignId, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/reactions/${campaignId}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Failed to remove reaction');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error removing reaction:', error);
    throw error;
  }
};
