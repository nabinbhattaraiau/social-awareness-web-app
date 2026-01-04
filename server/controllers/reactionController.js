/**
 * Reaction Controller
 * Handles reaction/like operations (add, remove, get)
 */

import { Reaction, User, Campaign } from '../models/index.js';
import { Op } from 'sequelize';

/**
 * Get all reactions for a campaign with summary
 * GET /api/reactions/campaign/:campaignId
 */
export const getReactionsByCampaign = async (req, res) => {
  try {
    const { campaignId } = req.params;

    // Get all reactions
    const reactions = await Reaction.findAll({
      where: { campaignId },
      include: [
        {
          model: User,
          attributes: ['id', 'name', 'email'],
        },
      ],
    });

    // Count reactions by type
    const reactionCounts = {
      like: 0,
      love: 0,
      wow: 0,
      sad: 0,
      angry: 0,
      total: 0,
    };

    reactions.forEach((reaction) => {
      reactionCounts[reaction.reactionType]++;
      reactionCounts.total++;
    });

    res.json({
      success: true,
      data: {
        reactions,
        summary: reactionCounts,
        userReaction: null, // Will be set if user is authenticated
      },
    });
  } catch (error) {
    console.error('Error fetching reactions:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching reactions',
      error: error.message,
    });
  }
};

/**
 * Add or update a reaction
 * POST /api/reactions
 */
export const addReaction = async (req, res) => {
  try {
    const { campaignId, reactionType } = req.body;
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized: User ID required',
      });
    }

    if (!campaignId || !reactionType) {
      return res.status(400).json({
        success: false,
        message: 'Campaign ID and reaction type are required',
      });
    }

    // Check if campaign exists
    const campaign = await Campaign.findByPk(campaignId);
    if (!campaign) {
      return res.status(404).json({
        success: false,
        message: 'Campaign not found',
      });
    }

    // Check if user already reacted
    let reaction = await Reaction.findOne({
      where: { userId, campaignId },
    });

    if (reaction) {
      // Update existing reaction
      reaction.reactionType = reactionType;
      await reaction.save();
    } else {
      // Create new reaction
      reaction = await Reaction.create({
        userId,
        campaignId,
        reactionType,
      });
    }

    const reactionWithUser = await Reaction.findByPk(reaction.id, {
      include: [
        {
          model: User,
          attributes: ['id', 'name', 'email'],
        },
      ],
    });

    res.status(201).json({
      success: true,
      message: 'Reaction added successfully',
      data: reactionWithUser,
    });
  } catch (error) {
    console.error('Error adding reaction:', error);
    res.status(500).json({
      success: false,
      message: 'Error adding reaction',
      error: error.message,
    });
  }
};

/**
 * Remove a reaction
 * DELETE /api/reactions/:campaignId
 */
export const removeReaction = async (req, res) => {
  try {
    const { campaignId } = req.params;
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized: User ID required',
      });
    }

    const reaction = await Reaction.findOne({
      where: { userId, campaignId },
    });

    if (!reaction) {
      return res.status(404).json({
        success: false,
        message: 'Reaction not found',
      });
    }

    await reaction.destroy();

    res.json({
      success: true,
      message: 'Reaction removed successfully',
    });
  } catch (error) {
    console.error('Error removing reaction:', error);
    res.status(500).json({
      success: false,
      message: 'Error removing reaction',
      error: error.message,
    });
  }
};

/**
 * Get reaction summary for a campaign
 * GET /api/reactions/summary/:campaignId
 */
export const getReactionSummary = async (req, res) => {
  try {
    const { campaignId } = req.params;

    const reactions = await Reaction.findAll({
      where: { campaignId },
      attributes: ['reactionType'],
    });

    const summary = {
      like: 0,
      love: 0,
      wow: 0,
      sad: 0,
      angry: 0,
      total: 0,
    };

    reactions.forEach((reaction) => {
      summary[reaction.reactionType]++;
      summary.total++;
    });

    res.json({
      success: true,
      data: summary,
    });
  } catch (error) {
    console.error('Error fetching reaction summary:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching reaction summary',
      error: error.message,
    });
  }
};
