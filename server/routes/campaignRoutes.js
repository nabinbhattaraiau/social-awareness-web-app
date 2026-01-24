/**
 * Campaign Routes
 * GET /api/campaigns - Get all campaigns
 * GET /api/campaigns/:id - Get single campaign
 * POST /api/campaigns - Create campaign
 * PUT /api/campaigns/:id - Update campaign
 * DELETE /api/campaigns/:id - Delete campaign
 */

import express from 'express';
import { body } from 'express-validator';
import {
  getCampaigns,
  getCampaignById,
  createCampaign,
  updateCampaign,
  deleteCampaign,
} from '../controllers/campaignController.js';
import { authMiddleware } from '../middleware/auth.js';
import { isAdmin } from '../middleware/auth.js';
import { Campaign } from '../models/index.js';

const router = express.Router();

// All routes require authentication
router.use(authMiddleware);

/**
 * Get all campaigns
 */
router.get('/', getCampaigns);

/**
 * Get single campaign by ID
 */
router.get('/:id', getCampaignById);

/**
 * Create new campaign
 */
router.post(
  '/',
  [
    body('name')
      .trim()
      .notEmpty()
      .withMessage('Campaign name is required')
      .isLength({ min: 2 })
      .withMessage('Campaign name must be at least 2 characters'),
    body('description').optional().trim(),
    body('status')
      .optional()
      .isIn(['draft', 'active', 'completed', 'archived'])
      .withMessage('Invalid status value'),
    body('startDate').optional().isISO8601().withMessage('Invalid start date'),
    body('endDate').optional().isISO8601().withMessage('Invalid end date'),
    body('budget').optional().isDecimal().withMessage('Budget must be a valid number'),
  ],
  createCampaign
);

/**
 * Update campaign
 */
router.put(
  '/:id',
  [
    body('name')
      .optional()
      .trim()
      .isLength({ min: 2 })
      .withMessage('Campaign name must be at least 2 characters'),
    body('description').optional().trim(),
    body('status')
      .optional()
      .isIn(['draft', 'active', 'completed', 'archived'])
      .withMessage('Invalid status value'),
    body('startDate').optional().isISO8601().withMessage('Invalid start date'),
    body('endDate').optional().isISO8601().withMessage('Invalid end date'),
    body('budget').optional().isDecimal().withMessage('Budget must be a valid number'),
  ],
  updateCampaign
);

/**
 * Delete campaign (admin only)
 */
router.delete('/:id', isAdmin, deleteCampaign);

/**
 * Approve campaign (admin only)
 */
router.put('/:id/approve', isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const campaign = await Campaign.findByPk(id);
    if (!campaign) return res.status(404).json({ success: false, message: 'Campaign not found' });
    await campaign.update({ isApproved: true, status: 'active' });
    res.json({ success: true, message: 'Campaign approved' });
  } catch (err) {
    console.error('Approve campaign error:', err);
    res.status(500).json({ success: false, message: 'Failed to approve campaign', error: err.message });
  }
});

export default router;
