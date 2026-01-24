import { Reaction, User, Campaign } from '../models/index.js';
import { Op } from 'sequelize';

export const getReactionsByCampaign = async (req, res) => {
  try {
    const { campaignId } = req.params;

    const reactions = await Reaction.findAll({
      where: { campaignId },
      include: [
        {
          model: User,
          attributes: ['id', 'name', 'email'],
        },
      ],
    });

    const reactionCounts = {
      like: 0,
      love: 0,
      wow: 0,
      sad: 0,
      angry: 0,
      dislike: 0,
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
        userReaction: null,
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

    const campaign = await Campaign.findByPk(campaignId);
    if (!campaign) {
      return res.status(404).json({
        success: false,
        message: 'Campaign not found',
      });
    }

    let reaction = await Reaction.findOne({
      where: { userId, campaignId },
    });

    if (reaction) {
      reaction.reactionType = reactionType;
      await reaction.save();
    } else {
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
