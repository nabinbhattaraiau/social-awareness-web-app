import { validationResult } from 'express-validator';
import { Campaign, User } from '../models/index.js';

export const getCampaigns = async (req, res) => {
  try {
    let where = {};
    if (req.user.role !== 'admin') {
      where.userId = req.user.id;
    }

    const campaigns = await Campaign.findAll({
      where,
      include: [
        {
          model: User,
          attributes: ['id', 'name', 'email'],
        },
      ],
      order: [['createdAt', 'DESC']],
    });

    res.json({
      success: true,
      data: campaigns,
      count: campaigns.length,
    });
  } catch (error) {
    console.error('Get campaigns error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch campaigns',
      error: error.message,
    });
  }
};

export const getCampaignById = async (req, res) => {
  try {
    const { id } = req.params;

    const campaign = await Campaign.findByPk(id, {
      include: [
        {
          model: User,
          attributes: ['id', 'name', 'email'],
        },
      ],
    });

    if (!campaign) {
      return res.status(404).json({
        success: false,
        message: 'Campaign not found',
      });
    }

    if (req.user.role !== 'admin' && campaign.userId !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Unauthorized to access this campaign' });
    }

    res.json({
      success: true,
      data: campaign,
    });
  } catch (error) {
    console.error('Get campaign error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch campaign',
      error: error.message,
    });
  }
};

export const createCampaign = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    const { name, description, status, startDate, endDate, budget } = req.body;
    const isApproved = req.user.role === 'admin';

    const campaign = await Campaign.create({ userId: req.user.id, name, description, status, startDate, endDate, budget, isApproved });

    const populatedCampaign = await Campaign.findByPk(campaign.id, {
      include: [
        {
          model: User,
          attributes: ['id', 'name', 'email'],
        },
      ],
    });

    res.status(201).json({
      success: true,
      message: 'Campaign created successfully',
      data: populatedCampaign,
    });
  } catch (error) {
    console.error('Create campaign error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create campaign',
      error: error.message,
    });
  }
};

export const updateCampaign = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    const { id } = req.params;
    const { name, description, status, startDate, endDate, budget } = req.body;

    const campaign = await Campaign.findByPk(id);

    if (!campaign) {
      return res.status(404).json({
        success: false,
        message: 'Campaign not found',
      });
    }

    if (req.user.role !== 'admin' && campaign.userId !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Unauthorized to update this campaign' });
    }

    const updateValues = {
      name: name || campaign.name,
      description: description !== undefined ? description : campaign.description,
      status: status || campaign.status,
      startDate: startDate || campaign.startDate,
      endDate: endDate || campaign.endDate,
      budget: budget || campaign.budget,
    };
    if (req.user.role !== 'admin') updateValues.isApproved = false;

    await campaign.update(updateValues);

    const updatedCampaign = await Campaign.findByPk(id, {
      include: [
        {
          model: User,
          attributes: ['id', 'name', 'email'],
        },
      ],
    });

    res.json({
      success: true,
      message: 'Campaign updated successfully',
      data: updatedCampaign,
    });
  } catch (error) {
    console.error('Update campaign error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update campaign',
      error: error.message,
    });
  }
};

export const deleteCampaign = async (req, res) => {
  try {
    const { id } = req.params;

    // Only admins can delete campaigns
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized: Only admins can delete campaigns',
      });
    }

    const campaign = await Campaign.findByPk(id);

    if (!campaign) {
      return res.status(404).json({
        success: false,
        message: 'Campaign not found',
      });
    }

    await campaign.destroy();

    res.json({
      success: true,
      message: 'Campaign deleted successfully',
    });
  } catch (error) {
    console.error('Delete campaign error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete campaign',
      error: error.message,
    });
  }
};
